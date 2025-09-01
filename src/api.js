import axios from "axios";

const api = axios.create({ baseURL: "http://localhost:9002/api" });

api.interceptors.request.use((config) => {
  config.headers["X-User-Role"] = localStorage.getItem("role");
  config.headers["X-Username"] = localStorage.getItem("username");
  return config;
});

export default api;

// import axios from "axios";

// const api = axios.create({
//   baseURL: "http://localhost:9002/api",
// });

// api.interceptors.request.use((config) => {
//   config.headers["X-User-Role"] = localStorage.getItem("role");
//   config.headers["X-Username"] = localStorage.getItem("username");
//   return config;
// });

// export default api;

// import axios from "axios";

// const api = axios.create({
//   baseURL: "http://localhost:9002/api",
//   withCredentials: true, // if you use cookies and want to send them
// });

// api.interceptors.request.use((config) => {
//   const role = localStorage.getItem("role");
//   const username = localStorage.getItem("username");

//   if (role) config.headers["X-User-Role"] = role;
//   if (username) config.headers["X-Username"] = username;

//   return config;
// });

// export default api;
