import { axiosInstance as axios } from "./axiosInstance";

const GET_FAVORITE_ITEM_BY_ID = (id) => `/api/favoriteItem/get/${id}`;

const GET_ALL_FAVORITE_ITEMS_BY_USER_ID = (userId) =>
  `/api/favoriteItem/getAllByUserId/${userId}`;

const GET_ALL_FAVORITE_ITEMS_BY_ITEM_ID = (itemId) =>
  `/api/favoriteItem/getAllByItemId/${itemId}`;

const GET_ALL_FAVORITE_ITEMS = () => "/api/favoriteItem/getAll";

const CREATE_FAVORITE_ITEM = () => "/api/favoriteItem/create";

const UPDATE_FAVORITE_ITEM = () => "/api/favoriteItem/update";

const DELETE_FAVORITE_ITEM = (id) => `/api/favoriteItem/delete/${id}`;

const getFavoriteItemById = (id, token) => {
  return axios.get(GET_FAVORITE_ITEM_BY_ID(id), {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });
};

const getAllFavoriteItemsByUserId = (userId, token) => {
  return axios.get(GET_ALL_FAVORITE_ITEMS_BY_USER_ID(userId), {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });
};

const getAllFavoriteItemsByItemId = (itemId, token) => {
  return axios.get(GET_ALL_FAVORITE_ITEMS_BY_ITEM_ID(itemId), {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });
};

const getAllFavoriteItems = (token) => {
  return axios.get(GET_ALL_FAVORITE_ITEMS(), {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });
};

const createFavoriteItem = (body, token) => {
  return axios.post(CREATE_FAVORITE_ITEM(), body, {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });
};

const updateFavoriteItem = (body, token) => {
  return axios.put(UPDATE_FAVORITE_ITEM(), body, {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });
};

const deleteFavoriteItem = (id, token) => {
  return axios.delete(DELETE_FAVORITE_ITEM(id), {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });
};

export {
  getAllFavoriteItems,
  getAllFavoriteItemsByUserId,
  getAllFavoriteItemsByItemId,
  getFavoriteItemById,
  createFavoriteItem,
  updateFavoriteItem,
  deleteFavoriteItem,
};
