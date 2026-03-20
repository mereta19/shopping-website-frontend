import { axiosInstance as axios } from "./axiosInstance";

const GET_USER_BY_ID = (id) => `/api/user/get/${id}`;

const GET_ALL_USERS = () => "/api/user/getAll";

const CREATE_NEW_USER = () => "/api/user/create";

const UPDATE_USER = () => "/api/user/update";

const DELETE_USER = (id) => `/api/user/delete/${id}`;

const getUserById = (id, token) =>
  axios.get(GET_USER_BY_ID(id), {
    headers: { Authorization: `Bearer ${token}` },
  });

const getAllUsers = (token) =>
  axios.get(GET_ALL_USERS(), {
    headers: { Authorization: `Bearer ${token}` },
  });
const createNewUser = (userBody) => {
  return axios.post(CREATE_NEW_USER(), userBody);
};

const updateUser = (userBody, token) =>
  axios.put(UPDATE_USER(), userBody, {
    headers: { Authorization: `Bearer ${token}` },
  });

const deleteUser = (id, token) =>
  axios.delete(DELETE_USER(id), {
    headers: { Authorization: `Bearer ${token}` },
  });

export { getUserById, getAllUsers, createNewUser, updateUser, deleteUser };
