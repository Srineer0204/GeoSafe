import axios from "axios";

const api = axios.create({
    baseURL: "http:localhost:500/api",
    withCredentials: true
});

api.interceptors.response.use(
    (response) => {
        return response;
    },
    (error) => {
        const originalRequest = error.config;

        if(
            error.response?.status === 401 &&
            !originalRequest.url.includes("/users/login") &&
            !originalRequest.url.includes("/users/refresh")
        ) {
            console.log("Unauthorized request");
        }

        return Promise.reject(error);
    }
);

export default api;