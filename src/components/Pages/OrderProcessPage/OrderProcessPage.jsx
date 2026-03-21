import { useContext, useEffect, useState } from "react";
import { getOrderByUserId, updateOrder } from "../../../services/apiOrder";
import AuthContext from "../../context/AuthProvider";
import { Link, useNavigate } from "react-router-dom";
import classes from "./OrderProcessPage.module.css";
import {
  deleteOrderItem,
  getAllOrderItemsByOrderId,
} from "../../../services/apiOrderItem";
import Order from "../../features/Order/Order";
import { getAllItems } from "../../../services/apiItem";
import Item from "../../features/Item/Item";

function OrderProcessPage() {
  const { auth } = useContext(AuthContext);
  const navigate = useNavigate();

  const [order, setOrder] = useState(null);
  const [orderItem, setOrderItem] = useState([]);
  const [items, setItems] = useState([]);
  const isOrderProcessPage = true;

  useEffect(() => {
    getAllItems()
      .then((res) => {
        setItems(res.data);
      })
      .catch((error) => console.error(error));
  }, []);

  const fetchOrderItems = async () => {
    try {
      const orderRes = await getOrderByUserId(auth.userId, auth.token);

      if (!orderRes.data || !orderRes.data.id) {
        setOrder(null);
        setOrderItem([]);
        return;
      }

      setOrder(orderRes.data);

      const orderItemsRes = await getAllOrderItemsByOrderId(
        orderRes.data.id,
        auth.token,
      );

      setOrderItem(orderItemsRes.data);
    } catch (error) {
      console.error(error);
    }
  };

  useEffect(() => {
    if (auth) {
      fetchOrderItems();
    }
  }, [auth]);

  const handlePayOrder = async () => {
    try {
      const updatedOrder = {
        ...order,
        status: "CLOSE",
      };

      await updateOrder(updatedOrder, auth.token);
      setOrder(updatedOrder);
      navigate("/orderList");
    } catch (error) {
      console.error(error);
    }
  };

  useEffect(() => {
    if (!auth) {
      navigate("/login");
    }
  }, [auth]);

  const orderedItems = orderItem
    .map((oi) => {
      const item = items.find((item) => item.id === oi.item_id);
      if (!item) return null;
      return {
        ...item,
        orderItemId: oi.id,
        quantity: oi.quantity,
        total: oi.quantity * item.price,
      };
    })
    .filter((item) => item !== null);

  useEffect(() => {
    orderedItems.forEach((item) => {
      if (item.stock < 0) {
        alert(item.name + " is out of stock");
      }
    });
  }, [orderedItems]);

  const handleRemoveOrderItem = async (item) => {
    try {
      await deleteOrderItem(item.orderItemId, auth.token);

      setOrderItem((prevorderItem) =>
        prevorderItem.filter((oi) => oi.id !== item.orderItemId),
      );

      try {
        const updatedOrderRes = await getOrderByUserId(auth.userId, auth.token);
        setOrder(updatedOrderRes.data);
      } catch {
        setOrder(null);
      }

      alert(item.name + " removed from cart !");
    } catch (error) {
      const message = error.response.data || "Something went wrong";
      alert(message);
      console.error(error);
    }
  };

  return (
    <div>
      {!auth ? (
        <div className={classes.container}>
          <h2>You are not logged in yet</h2>
          <p>please login to show your cart </p>
          <Link to="/login">Login</Link>
        </div>
      ) : !order ? (
        <div className={classes.container}>
          <h2>No pending order</h2>
          <p>You do not have a temp order right now</p>
        </div>
      ) : (
        <>
          <h2>Order summary</h2>
          <div className={classes.items}>
            {orderedItems.length === 0 ? (
              <p>No items in cart</p>
            ) : (
              <Item
                items={orderedItems}
                isOrderProcessPage={isOrderProcessPage}
                onRemoveFromCart={handleRemoveOrderItem}
                onItemAdded={fetchOrderItems}
              />
            )}
          </div>
          <div>
            <Order order={order} />
            {order && orderedItems.length > 0 && (
              <button className={classes.payButton} onClick={handlePayOrder}>
                Pay
              </button>
            )}
          </div>
        </>
      )}
    </div>
  );
}

export default OrderProcessPage;
