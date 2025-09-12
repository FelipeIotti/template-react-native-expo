import axios from "axios";

export const api = axios.create({
  baseURL: process.env.EXPO_PUBLIC_BASE_URL,
  timeout: 30 * 1000,
});

api.interceptors.request.use(async (config) => {
  if (!config.headers["Content-Type"]) {
    config.headers["Content-Type"] = "application/json";
  }
  config.headers.Accept = "application/json";
  config.headers["Language"] = "pt_BR";
  //console.log("config headers", config.headers);
  console.log(`[BODY]: ` + JSON.stringify(config.data));
  console.log(
    `[${config.method?.toUpperCase()}]: ` + config.baseURL + config.url
  );
  return config;
});
