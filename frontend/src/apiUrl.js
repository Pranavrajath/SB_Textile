export const apiUrl = (
  import.meta.env.VITE_API_URL || `http://${window.location.hostname}:5000`
).replace(/\/+$/, "");

