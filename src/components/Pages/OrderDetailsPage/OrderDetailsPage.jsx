import { useContext, useEffect, useState } from "react";
import { getOrderById } from "../../../services/apiOrder";
import AuthContext from "../../context/AuthProvider";
import { getAllOrderItemsByOrderId } from "../../../services/apiOrderItem";
import { getAllItems } from "../../../services/apiItem";
import Item from "../../features/Item/Item";
import { useNavigate, useParams } from "react-router-dom";
import Order from "../../features/Order/Order.jsx";
import classes from "./OrderDetailsPage.module.css";

function OrderDetailsPage() {
  const { auth } = useContext(AuthContext);
  const navigate = useNavigate();

  const [closeOrder, setCloseOrder] = useState(null);
  const [closeOrderItems, setCloseOrderItems] = useState([]);
  const [items, setItems] = useState([]);
  const isCloseOrderDetails = true;

  const { id } = useParams();

  useEffect(() => {
    const fetchCloseOrder = async () => {
      try {
        const orderRes = await getOrderById(id, auth.token);
        setCloseOrder(orderRes.data);

        const orderItemsRes = await getAllOrderItemsByOrderId(id, auth.token);
        setCloseOrderItems(orderItemsRes.data);

        const itemsRes = await getAllItems();
        setItems(itemsRes.data);
      } catch (error) {
        console.error(error);
      }
    };

    if (auth && id) {
      fetchCloseOrder();
    }
  }, [auth, id]);

  const orderItems = closeOrderItems
    .map((orderItem) => {
      const item = items.find((item) => item.id === orderItem.item_id);

      if (!item) return null;
      return {
        ...item,
        quantity: orderItem.quantity,
        total: orderItem.quantity * item.price,
      };
    })
    .filter((item) => item !== null);

  useEffect(() => {
    if (!auth) {
      navigate("/login");
    }
  }, [auth]);

  return (
    <div className={classes.close_order}>
      {!closeOrder ? (
        <p>Order not found</p>
      ) : (
        <>
          <h2>Close Order Details</h2>
          <Order order={closeOrder} />

          {orderItems.length === 0 ? (
            <p>No items in this order</p>
          ) : (
            <Item
              items={orderItems}
              isCloseOrderDetails={isCloseOrderDetails}
            />
          )}
        </>
      )}
    </div>
  );
}

export default OrderDetailsPage;
