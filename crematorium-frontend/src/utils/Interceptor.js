import axios from "axios";
import { BASEURL } from "./api";

export const axiosClient = axios.create({
  baseURL: BASEURL,
  headers: { 
    "Content-Type": "application/json",
    // "Host" : "pmccrematorium.roadmitra.in"
  },
});

axiosClient.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem("authToken");
    const userRole = localStorage.getItem("userRole");
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => Promise.reject(error)
);

axiosClient.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response && error.response.status === 401) {
      console.log("Unauthorized, redirect to login");
      localStorage.removeItem("authToken");
      window.location.href = "/";
    }
    return Promise.reject(error);
  }
);

export default axiosClient;
 