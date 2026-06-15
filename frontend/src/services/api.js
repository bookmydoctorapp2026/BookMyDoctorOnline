import axios from "axios";

const API = axios.create({
  baseURL: "/api/",
});

const publicAPI = axios.create({
  baseURL: "/api/",
});

API.interceptors.request.use((config) => {
  const token = sessionStorage.getItem("accessToken");

  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }

  return config;
});

API.interceptors.response.use(
  (response) => response,
  async (error) => {
    const refreshToken = sessionStorage.getItem("refreshToken");

    if (error.response && error.response.status === 401 && refreshToken) {
      try {
        const res = await axios.post("/api/token/refresh/", {
          refresh: refreshToken,
        });

        sessionStorage.setItem("accessToken", res.data.access);

        error.config.headers.Authorization = `Bearer ${res.data.access}`;

        return API(error.config);
      } catch (refreshError) {
        // If refresh fails, clear tokens and redirect to login
        sessionStorage.removeItem("accessToken");
        sessionStorage.removeItem("refreshToken");
        sessionStorage.removeItem("user");
        window.location.href = "/login";
        return Promise.reject(refreshError);
      }
    }

    return Promise.reject(error);
  },
);

export { publicAPI };
export default API;
