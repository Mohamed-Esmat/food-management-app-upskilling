// Create the axios client instance
// import axios from "axios";

// const axiosClient = axios.create({
//     baseURL: "https://upskilling-egypt.com:3006/api/v1",
//     headers: {
//         "Content-Type": "application/json",
//     },
// });
// export default axiosClient;
// You can add interceptors here if needed
// For example, to add an authorization token to every request
// axiosClient.interceptors.request.use((config) => {
//     const token = localStorage.getItem("token");
//     if (token) {
//         config.headers.Authorization = `Bearer ${token}`;
//     }
//     return config;
// });

// axiosClient.interceptors.response.use(
//     (response) => response,
//     (error) => {
//         // Handle errors globally
//         return Promise.reject(error);
//     }
// );

import axios from "axios";

const axiosClient = axios.create({
  baseURL: "https://upskilling-egypt.com:3006/api/v1",
  timeout: 5000,
  //   withCredentials: false,
  headers: {
    "Content-Type": "application/json",
  },
});

axiosClient.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem("token");

    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

export default axiosClient;
