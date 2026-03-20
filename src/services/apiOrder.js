import { axiosInstance as axios } from "./axiosInstance";

const GET_ORDER_BY_ID = (id) => `/api/order/get/${id}`;

const GET_ORDER_BY_USER_ID = (userId) => `/api/order/getByUserId/${userId}`;

const GET_ALL_ORDERS_BY_USER_ID = (userId) =>
  `/api/order/getAllByUserId/${userId}`;

const GET_ALL_ORDERS = () => "/api/order/getAll";

const CREATE_ORDER = () => "/api/order/create";

const UPDATE_ORDER = () => "/api/order/update";

const DELETE_ORDER = (id) => `/api/order/delete/${id}`;

const getOrderById = (id, token) => {
  return axios.get(GET_ORDER_BY_ID(id), {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });
};

const getOrderByUserId = (userId, token) => {
  return axios.get(GET_ORDER_BY_USER_ID(userId), {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });
};

const getAllOrdersByUserId = (userId, token) => {
  return axios.get(GET_ALL_ORDERS_BY_USER_ID(userId), {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });
};

const getAllOrders = (token) => {
  return axios.get(GET_ALL_ORDERS(), {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });
};

const createOrder = (userBody, token) => {
  return axios.post(CREATE_ORDER(), userBody, {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });
};

const updateOrder = (userBody, token) => {
  return axios.put(UPDATE_ORDER(), userBody, {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });
};

const deleteOrder = (id, token) => {
  return axios.delete(DELETE_ORDER(id), {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });
};

export {
  getOrderById,
  getOrderByUserId,
  getAllOrdersByUserId,
  getAllOrders,
  createOrder,
  updateOrder,
  deleteOrder,
};
