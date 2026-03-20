function Order({ order }) {
  if (!order) return <p>No orders found</p>;
  return (
    <div>
      {
        <div key={order.id}>
          <div>
            <br />
            {order.status === "CLOSE" && <h4>Order Date: {order.date}</h4>}
            <br />
            <h4>Shipping Address:</h4>
            <p>
              country: {order.shipping_address.country} <br />
              city: {order.shipping_address.city}
            </p>
          </div>
          <br />
          <h4>Total: {order.totalPrice}$</h4>
        </div>
      }
    </div>
  );
}

export default Order;
