import axios from "axios";

const api = axios.create({
  baseURL: "https://official-joke-api.appspot.com",
  timeout: 5000,
  headers: {
    "Content-Type": "application/json",
  },
});

export default api;