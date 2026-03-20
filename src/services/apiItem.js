import { axiosInstance as axios } from "./axiosInstance";

const GET_ITEM_BY_ID = (id) => `/api/item/get/${id}`;

const GET_ALL_ITEMS = () => "/api/item/getAll";

const CREATE_ITEM = () => "/api/item/create";

const SEARCH_ITEMS = () => "/api/item/search";

const UPDATE_ITEM = () => "/api/item/update";

const DELETE_ITEM = (id) => `/api/item/delete/${id}`;

const getItemById = (id, token) => {
  return axios.get(GET_ITEM_BY_ID(id), {
    headers: { Authorization: `Bearer ${token}` },
  });
};
const getAllItems = () => {
  return axios.get(GET_ALL_ITEMS());
};

const searchItems = (params) => {
  return axios.get(SEARCH_ITEMS(), {
    params,
  });
};

const createItem = (itemBody, token) =>
  axios.post(CREATE_ITEM(), itemBody, {
    headers: { Authorization: `Bearer ${token}` },
  });

const updateItem = (itemBody, token) =>
  axios.put(UPDATE_ITEM(), itemBody, {
    headers: { Authorization: `Bearer ${token}` },
  });

const deleteItem = (id, token) =>
  axios.delete(DELETE_ITEM(id), {
    headers: { Authorization: `Bearer ${token}` },
  });

export {
  getItemById,
  getAllItems,
  searchItems,
  createItem,
  updateItem,
  deleteItem,
};
