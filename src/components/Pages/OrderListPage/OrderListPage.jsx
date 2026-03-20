import { useContext, useEffect, useState } from "react";
import { getAllOrdersByUserId } from "../../../services/apiOrder";
import AuthContext from "../../context/AuthProvider";
import { useNavigate } from "react-router-dom";
import classes from "./OrderListPage.module.css";

function OrderListPage() {
  const { auth } = useContext(AuthContext);
  const navigate = useNavigate();
  const [closeOrders, setCloseOrders] = useState([]);
  const [tempOrder, setTempOrder] = useState(null);
  useEffect(() => {
    const fetchOrders = async () => {
      try {
        const ordersRes = await getAllOrdersByUserId(auth.userId, auth.token);
        const allOrders = ordersRes.data;

        const close = [];
        let temp = null;

        for (let i = 0; i < allOrders.length; i++) {
          if (allOrders[i].status === "CLOSE") {
            close.push(allOrders[i]);
          } else {
            temp = allOrders[i];
          }
        }

        setCloseOrders(close);
        setTempOrder(temp);
      } catch (error) {
        console.error(error);
      }
    };

    if (auth) {
      fetchOrders();
    }
  }, [auth]);

  useEffect(() => {
    if (!auth) {
      navigate("/login");
    }
  }, [auth]);

  return (
    <div>
      <div className={classes.tempOrder}>
        <h2>TEMP Order</h2>

        {!tempOrder ? (
          <p>No temp order</p>
        ) : (
          <div key={tempOrder.id} className={classes.section}>
            <p>Order ID: {tempOrder.id}</p>
            <p>Total: {tempOrder.totalPrice}$</p>
            <p>Status: {tempOrder.status}</p>
            <button onClick={() => navigate("/orderProcess")}>
              Open Temp Order
            </button>
          </div>
        )}
      </div>
      <h2>CLOSE Orders</h2>

      {closeOrders.length === 0 ? (
        <p>No closed orders</p>
      ) : (
        closeOrders.map((order) => (
          <div key={order.id} className={classes.section}>
            <p>Order ID: {order.id}</p>
            <p>Total: {order.totalPrice}$</p>
            <button onClick={() => navigate(`/orderDetails/${order.id}`)}>
              View Details
            </button>
          </div>
        ))
      )}
    </div>
  );
}

export default OrderListPage;
