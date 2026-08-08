import axios from "axios";

export const axiosInstance = axios.create({
  // Relative in both environments: Vite proxies /api in dev, Express serves it
  // in production. Keeps every request same-origin, so the jwt cookie is sent.
  baseURL: "/api",
  withCredentials: true,
});
