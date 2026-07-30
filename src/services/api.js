import axios from "axios";

const api = axios.create({
 baseURL: " https://recruitapp-backend-api.onrender.com"
});

export default api;
