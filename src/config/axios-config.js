import Axios from "axios";
import mockAdapter from "../mocks/adapter";

Axios.defaults.baseURL =
  process.env.NODE_ENV !== "production"
    ? process.env.REACT_APP_DEV_URL
    : process.env.REACT_APP_SERVER_URL;

export const useMocks = process.env.REACT_APP_USE_MOCKS !== "false";

// Must be set before AuthAxios is created so both instances pick it up.
if (useMocks) Axios.defaults.adapter = mockAdapter;

const AuthAxios = Axios.create();

AuthAxios.interceptors.request.use(async (config) => {
  config.headers = {
    Authorization: `Bearer ${window.localStorage.getItem("token")}`,
  };
  return config;
});

export const axios = Axios;
export const authAxios = AuthAxios;
