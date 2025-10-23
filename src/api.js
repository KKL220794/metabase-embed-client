import axios from "axios";
const API = axios.create({
  baseURL: process.env.REACT_APP_BACKEND_URL,
});

export const getDashboardEmbed = async (dashboardId = 12) => {
  const res = await API.get(`/api/embed/dashboard/${dashboardId}`);
  return res.data;
};