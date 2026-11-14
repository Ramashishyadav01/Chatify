
import axios from "axios";

const getBaseURL = () => {
  if (import.meta.env.DEV) {
    const host = window.location.hostname || "localhost";
    return `http://${host}:3000/api`;
  }

  return `${import.meta.env.VITE_API_URL}/api`;
};

export const axiosInstance = axios.create({
  baseURL: getBaseURL(),
  withCredentials: true,
});
