import { apiUrl } from "./apiUrl.js";

let pendingRefresh;
let sessionQueue = Promise.resolve();

export function runSessionChange(change) {
  if (navigator.locks) {
    return navigator.locks.request("sb-textile-session", change);
  }

  const result = sessionQueue.then(change);
  sessionQueue = result.catch(() => {});
  return result;
}

function refreshSession() {
  pendingRefresh ??= runSessionChange(() =>
    fetch(`${apiUrl}/api/auth/refresh`, {
      method: "POST",
      credentials: "include",
    }),
  ).finally(() => {
    pendingRefresh = undefined;
  });

  return pendingRefresh;
}

export async function sessionRequest(path, options) {
  const send = () =>
    fetch(`${apiUrl}${path}`, {
      ...options,
      credentials: "include",
    });

  const response = await send();
  if (response.status !== 401) return response;

  const refreshed = await refreshSession();
  if (!refreshed.ok) return refreshed;

  return send();
}
