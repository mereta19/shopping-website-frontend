import { axiosInstance as axios } from "./axiosInstance";
const GET_ORDER_ITEM_BY_ID = (id) => `/api/orderItem/get/${id}`;

const GET_ORDER_ITEM_BY_ORDER_ID = (orderId) =>
  `/api/orderItem/getAllOrderItemsByOrderId/${orderId}`;

const GET_ALL_ORDER_ITEMS = () => "/api/orderItem/getAll";

const CREATE_ORDER_ITEM = () => "/api/orderItem/create";

const UPDATE_ORDER_ITEM = () => "/api/orderItem/update";

const DELETE_ORDER_ITEM = (id) => `/api/orderItem/delete/${id}`;

const getOrderItemById = (id, token) => {
  return axios.get(GET_ORDER_ITEM_BY_ID(id), {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });
};

const getAllOrderItemsByOrderId = (orderId, token) => {
  return axios.get(GET_ORDER_ITEM_BY_ORDER_ID(orderId), {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });
};

const getAllOrderItems = (token) => {
  return axios.get(GET_ALL_ORDER_ITEMS(), {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });
};

const createOrderItem = (userBody, token) => {
  return axios.post(CREATE_ORDER_ITEM(), userBody, {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });
};

const updateOrderItem = (userBody, token) => {
  return axios.put(UPDATE_ORDER_ITEM(), userBody, {
    headers: { Authorization: `Bearer ${token}` },
  });
};

const deleteOrderItem = (id, token) => {
  return axios.delete(DELETE_ORDER_ITEM(id), {
    headers: { Authorization: `Bearer ${token}` },
  });
};

export {
  getOrderItemById,
  getAllOrderItemsByOrderId,
  getAllOrderItems,
  createOrderItem,
  updateOrderItem,
  deleteOrderItem,
};
