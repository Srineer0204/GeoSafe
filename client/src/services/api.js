import axios from "axios";

const api = axios.create({
    baseURL: "http://localhost:5000/api",
    withCredentials: true
});

api.interceptors.response.use(
    (response) => {
        return response;
    },
    async (error) => {
        const originalRequest = error.config;

        if(
            error.response?.status === 401 &&
            !originalRequest.url.includes("/users/login") &&
            !originalRequest.url.includes("/users/refresh") &&
            !originalRequest._retry
        ) {
            originalRequest._retry = true;
            try {
                await api.post("/users/refresh");
                return api(originalRequest);
            } catch(refreshError) {
                return Promise.reject(refreshError);
            }
        }

        return Promise.reject(error);
    }
);

export default api;