import { axiosInstance as axios } from "./axiosInstance";

const AUTHENTICATE = () => "/api/public/authenticate";
const LOGOUT = () => "/api/public/logout";

const authenticate = (userBody) => {
  return axios.post(AUTHENTICATE(), userBody);
};

const logout = (token) => {
  return axios.post(
    LOGOUT(),
    {},
    {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    },
  );
};

export { authenticate, logout };
