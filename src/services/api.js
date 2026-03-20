import axios from "axios";

const API = axios.create({
  baseURL: "http://localhost:5000/api",
});

export const explainTopic = (data) => API.post("/explain", data);