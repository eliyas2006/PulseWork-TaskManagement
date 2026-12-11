
const apiBaseUrl = (
  import.meta.env.VITE_API_URL ||
  (import.meta.env.DEV ? "http://localhost:3000" : "")
).replace(/\/+$/, "");

const socketUrl =
  import.meta.env.VITE_SOCKET_URL || undefined;

if (!apiBaseUrl) {
  throw new Error("VITE_API_URL is missing. Configure the production API URL.");
}

export { apiBaseUrl, socketUrl };
