const { createHash, randomBytes } = require("node:crypto");
const express = require("express");
const argon2 = require("argon2");
const { rateLimit } = require("express-rate-limit");
const User = require("../models/User");
const Admin = require("../models/Admin");
const RefreshSession = require("../models/RefreshSession");
const jwt = require("jsonwebtoken");

const router = express.Router();
const accountModels = { user: User, admin: Admin };
const jwtSecret = process.env.JWT_SECRET;

if (!/^[a-f0-9]{64}$/i.test(jwtSecret ?? "")) {
  throw new Error(
    "Set JWT_SECRET to a 64-character hex secret in server/.env.",
  );
}

const signingKey = Buffer.from(jwtSecret, "hex");
const cookieName = "sb_auth";
const tokenLifetimeSeconds = 15 * 60;
const refreshLifetimeMs = 7 * 24 * 60 * 60 * 1000;
const refreshCookieName = "sb_refresh";

const tokenClaims = {
  issuer: "sb-textile",
  audience: "sb-textile-api",
};

const cookieOptions = {
  httpOnly: true,
  sameSite: "lax",
  secure: process.env.NODE_ENV === "production",
  path: "/api",
};

const refreshCookieOptions = { ...cookieOptions, path: "/api/auth" };

function hashRefreshToken(token) {
  return createHash("sha256").update(token).digest("hex");
}

function readRefreshHash(req) {
  const token = req.cookies[refreshCookieName];
  return typeof token === "string" && /^[a-f0-9]{64}$/.test(token)
    ? hashRefreshToken(token)
    : null;
}

function setSessionCookies(res, session, refreshToken) {
  const remainingMs = session.expiresAt.getTime() - Date.now();
  const accessSeconds = Math.min(tokenLifetimeSeconds, Math.max(0, Math.floor(remainingMs / 1000)));
  const accessToken = jwt.sign({
    role: session.role,
    sid: session._id.toString(),
  }, signingKey, {
    ...tokenClaims,
    algorithm: "HS256",
    subject: session.accountId.toString(),
    expiresIn: accessSeconds,
  });

  res.cookie(cookieName, accessToken, { ...cookieOptions, maxAge: accessSeconds * 1000 });
  res.cookie(refreshCookieName, refreshToken, {
    ...refreshCookieOptions,
    maxAge: Math.max(0, remainingMs),
  });
}

const loginLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  limit: 10,
  message: { message: "Too many login attempts. Try again later." },
});

const signupLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  limit: 5,
  message: { message: "Too many signup attempts. Please try again later." },
});

function requireClientOrigin(req, res, next) {
  if (req.get("Origin") !== process.env.CLIENT_ORIGIN) {
    return res.status(403).json({ message: "Request origin is not allowed." });
  }

  next();
}

function publicProfile(account, role) {
  return {
    id: account._id.toString(),
    name: account.name,
    email: account.email,
    role,
  };
}

function login(role) {
  return async (req, res, next) => {
    const { email, password } = req.body ?? {};

    if (
      typeof email !== "string" ||
      typeof password !== "string" ||
      !email.trim() ||
      !password ||
      email.length > 254 ||
      password.length > 128
    ) {
      return res
        .status(400)
        .json({ message: "Enter your email and password." });
    }

    try {
      const account = await accountModels[role]
        .findOne({ email: email.trim().toLowerCase() })
        .select("+passwordHash");

      if (!account || !(await argon2.verify(account.passwordHash, password))) {
        return res.status(401).json({ message: "Invalid email or password." });
      }

      const previousHash = readRefreshHash(req);
      if (previousHash) await RefreshSession.deleteOne({ tokenHash: previousHash });

      const refreshToken = randomBytes(32).toString("hex");
      const session = await RefreshSession.create({
        tokenHash: hashRefreshToken(refreshToken),
        accountId: account._id,
        role,
        expiresAt: new Date(Date.now() + refreshLifetimeMs),
      });

      setSessionCookies(res, session, refreshToken);

      res.set("Cache-Control", "no-store");
      return res.json(publicProfile(account, role));
    } catch (error) {
      next(error);
    }
  };
}

async function requireAccount(req, res, next) {
  const token = req.cookies[cookieName];

  if (typeof token !== "string") {
    return res.status(401).json({ message: "Please log in." });
  }

  let claims;

  try {
    claims = jwt.verify(token, signingKey, {
      ...tokenClaims,
      algorithms: ["HS256"],
    });
  } catch {
    return res.status(401).json({ message: "Please log in again." });
  }

  if (
    typeof claims !== "object" ||
    (claims.role !== "admin" && claims.role !== "user") ||
    typeof claims.sub !== "string" ||
    !/^[a-f0-9]{24}$/i.test(claims.sub) ||
    typeof claims.sid !== "string" ||
    !/^[a-f0-9]{24}$/i.test(claims.sid) ||
    !Number.isInteger(claims.exp)
  ) {
    return res.status(401).json({ message: "Please log in again." });
  }

  try {
    const sessionExists = await RefreshSession.exists({
      _id: claims.sid,
      accountId: claims.sub,
      role: claims.role,
      expiresAt: { $gt: new Date() },
    });

    if (!sessionExists) {
      return res.status(401).json({ message: "Please log in again." });
    }

    const account = await accountModels[claims.role]
      .findById(claims.sub)
      .select("name email");

    if (!account) {
      return res.status(401).json({ message: "Please log in again." });
    }

    req.account = publicProfile(account, claims.role);
    return next();
  } catch (error) {
    return next(error);
  }
}

function requireAdmin(req, res, next) {
  if (req.account.role !== "admin") {
    return res.status(403).json({ message: "Admin access is required." });
  }

  next();
}

router.post("/admin/login", requireClientOrigin, loginLimiter, login("admin"));
router.post("/user/login", requireClientOrigin, loginLimiter, login("user"));

router.get("/me", requireAccount, (req, res) => {
  res.set("Cache-Control", "no-store");
  res.json(req.account);
});

router.post("/refresh", requireClientOrigin, async (req, res, next) => {
  res.set("Cache-Control", "no-store");
  const tokenHash = readRefreshHash(req);

  if (!tokenHash) {
    return res.status(401).json({ message: "Please log in again." });
  }

  try {
    const refreshToken = randomBytes(32).toString("hex");
    const session = await RefreshSession.findOneAndUpdate(
      { tokenHash, expiresAt: { $gt: new Date() } },
      { $set: { tokenHash: hashRefreshToken(refreshToken) } },
      { returnDocument: "after" },
    );

    if (!session) {
      return res.status(401).json({ message: "Please log in again." });
    }

    const account = await accountModels[session.role].exists({ _id: session.accountId });
    if (!account) {
      await RefreshSession.deleteOne({ _id: session._id });
      return res.status(401).json({ message: "Please log in again." });
    }

    setSessionCookies(res, session, refreshToken);
    return res.sendStatus(204);
  } catch (error) {
    return next(error);
  }
});

router.post("/logout", requireClientOrigin, async (req, res, next) => {
  try {
    const tokenHash = readRefreshHash(req);
    if (tokenHash) await RefreshSession.deleteOne({ tokenHash });

    res.clearCookie(cookieName, cookieOptions);
    res.clearCookie(refreshCookieName, refreshCookieOptions);
    res.set("Cache-Control", "no-store");
    return res.sendStatus(204);
  } catch (error) {
    return next(error);
  }
});

router.post(
  "/user/signup",
  requireClientOrigin,
  signupLimiter,
  async (req, res, next) => {
    res.set("Cache-Control", "no-store");

    const { name, email, password } = req.body ?? {};

    if (
      typeof name !== "string" ||
      typeof email !== "string" ||
      typeof password !== "string"
    ) {
      return res.status(400).json({
        message: "Enter your name, email, and password.",
      });
    }
    //

    const cleanName = name.trim();
    const cleanEmail = email.trim().toLowerCase();

    if (!cleanName || cleanName.length > 80) {
      return res.status(400).json({
        message: "Enter a name between 1 and 80 characters.",
      });
    }

    if (
      cleanEmail.length > 254 ||
      !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(cleanEmail)
    ) {
      return res.status(400).json({
        message: "Enter a valid email address.",
      });
    }

    if (password.length < 8 || password.length > 20) {
      return res.status(400).json({
        message: "Use a password between 8 and 20 characters.",
      });
    }

    try {
      const passwordHash = await argon2.hash(password, {
        type: argon2.argon2id,
        memoryCost: 19 * 1024,
        timeCost: 2,
        parallelism: 1,
      });

      await User.create({
        name: cleanName,
        email: cleanEmail,
        passwordHash,
      });

      return res.status(201).json({
        message: "Account created successfully. You can now log in.",
      });
    } catch (error) {
      if (error.code === 11000) {
        return res.status(409).json({
          message: "This email is already registered. Please log in.",
        });
      }

      return next(error);
    }
  },
);

module.exports = {
  authRouter: router,
  requireAccount,
  requireAdmin,
  requireClientOrigin,
};
