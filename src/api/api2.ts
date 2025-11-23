import axios from "axios";

const BASE_URL = "http://localhost:3001";

export const apiLocal = axios.create({
  baseURL: BASE_URL,
  timeout: 10000,
});
