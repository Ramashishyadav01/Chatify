import axios from "axios";

const getBaseURL = () => {
  if (import.meta.env.MODE !== "development") return "/api";
  const host = typeof window !== "undefined" && window.location.hostname ? window.location.hostname : "localhost";
  return `http://${host}:3000/api`;
};

export const axiosInstance = axios.create({
  baseURL: getBaseURL(),
  withCredentials: true,
});
