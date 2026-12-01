import React, {
  createContext,
  useContext,
  useEffect,
  useRef,
  useState,
} from "react";

const AuthStateContext = createContext(null);
const apiUrl = (
  import.meta.env.VITE_API_URL || "http://localhost:5000"
).replace(/\/+$/, "");

async function authRequest(path, options) {
  const response = await fetch(`${apiUrl}/api/auth${path}`, {
    ...options,
    credentials: "include",
  });

  if (response.status === 204) return null;

  const data = await response.json().catch(() => null);

  if (!response.ok) {
    throw Object.assign(
      new Error(data?.message || "The authentication request failed."),
      { status: response.status },
    );
  }

  return data;
}

async function restoreSession() {
  const navigation = window.performance.getEntriesByType("navigation")[0];

  let profile;
  try {
    profile = await authRequest("/me");
  } catch (error) {
    if (error.status === 401) return null;
    throw error;
  }

  if (navigation?.type !== "reload") {
    return profile;
  }

  await authRequest("/logout", { method: "POST" });

  if (/^\/(?:admin|user)(?:\/|$)/i.test(window.location.pathname)) {
    window.location.replace("/login");
  }

  return null;
}

const AuthContext = ({ children }) => {
  const [account, setAccount] = useState(null);
  const [loading, setLoading] = useState(true);
  const [sessionError, setSessionError] = useState("");
  const initialRequest = useRef(null);

  useEffect(() => {
    let active = true;

    initialRequest.current ??= restoreSession();

    initialRequest.current
      .then((profile) => {
        if (active) setAccount(profile);
      })
      .catch((error) => {
        if (active && error.status !== 401) {
          setSessionError("Could not check your session. Reload to try again.");
        }
      })
      .finally(() => {
        if (active) setLoading(false);
      });

    return () => {
      active = false;
    };
  }, []);

  async function login(role, credentials) {
    const profile = await authRequest(`/${role}/login`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(credentials),
    });

    setAccount(profile);
    setSessionError("");
    return profile;
  }

  async function logout() {
    await authRequest("/logout", { method: "POST" });
    setAccount(null);
  }

  return (
    <AuthStateContext.Provider
      value={{ account, loading, sessionError, login, logout }}
    >
      {children}
    </AuthStateContext.Provider>
  );
};

export function useAuth() {
  const context = useContext(AuthStateContext);

  if (!context) {
    throw new Error("useAuth must be used inside AuthProvider.");
  }

  return context;
}

export { AuthContext as AuthProvider };
export default AuthContext;