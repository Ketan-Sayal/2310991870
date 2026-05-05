import axios from "axios";

const TOKEN = import.meta.env.VITE_LOG_TOKEN; // reuse same token

const API = axios.create({
  baseURL: "http://localhost:5000",
  headers: {
    Authorization: `Bearer ${TOKEN}`,
  },
});

export const getNotifications = (params) =>
  API.get("/notifications", { params });

export const markAsRead = (id) =>
  API.patch(`/notifications/${id}`);

export const createNotification = (data) =>
  API.post("/notifications", data);