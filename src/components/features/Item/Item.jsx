import { useContext, useEffect, useState } from "react";
import classes from "./Item.module.css";
import { createFavoriteItem } from "../../../services/apiFavoriteItem";
import { createOrderItem } from "../../../services/apiOrderItem";
import { createOrder, getOrderByUserId } from "../../../services/apiOrder";
import { getUserById } from "../../../services/apiUser";
import AuthContext from "../../context/AuthProvider";

function Item({
  items = [],
  isFavoritePage = false,
  onRemoveFavorite,
  isOrderProcessPage,
  onRemoveFromCart,
  isCloseOrderDetails,
  onItemAdded,
}) {
  const { auth } = useContext(AuthContext);
  const [order, setOrder] = useState(null);

  useEffect(() => {
    if (auth) {
      getOrderByUserId(auth.userId, auth.token)
        .then((res) => {
          setOrder(res.data);
        })
        .catch((err) => console.error(err));
    }
  }, [auth]);

  const addFavoriteItem = async (item) => {
    if (!auth) {
      alert("Please login first");
      return;
    }

    try {
      await createFavoriteItem(
        {
          user_id: auth.userId,
          item_id: item.id,
        },
        auth.token,
      );

      alert(item.name + " added to favorites :)");
    } catch (error) {
      const message = error.response?.data || "Something went wrong";
      alert(message);
      console.error(error);
    }
  };

  const addItemToOrder = async (item) => {
    if (auth) {
      if (item.stock <= 0) {
        alert("This item is out of stock");
        return;
      }
      try {
        let currentOrder = order;

        if (!currentOrder) {
          const userRes = await getUserById(auth.userId, auth.token);
          const user = userRes.data;
          await createOrder(
            {
              user_id: auth.userId,
              shipping_address: {
                country: user.address.country,
                city: user.address.city,
              },
              totalPrice: 0,
              status: "TEMP",
            },
            auth.token,
          );

          const orderRes = await getOrderByUserId(auth.userId, auth.token);
          currentOrder = orderRes.data;
          setOrder(currentOrder);
        }

        await createOrderItem(
          {
            order_id: currentOrder.id,
            item_id: item.id,
            quantity: 1,
          },
          auth.token,
        );

        if (onItemAdded) {
          onItemAdded();
        }

        alert(item.name + " added to cart :)");
      } catch (error) {
        console.error(error);
      }
    } else {
      alert("Please login first");
    }
  };

  return (
    <div className={classes.items_container}>
      {items.map((item) => (
        <div
          className={
            isOrderProcessPage ? classes.order_item_box : classes.item_box
          }
          key={item.id}
        >
          <h3>{item.name}</h3>
          <img
            className={isOrderProcessPage ? classes.order_image : classes.image}
            src={item.photo}
            alt={item.name}
          />
          <div className={classes.order_details}>
            <p>Price: {item.price}$</p>
            {item.stock === 0 ? (
              "0 items left in stock"
            ) : (
              <p>stock :{item.stock} </p>
            )}

            {(isOrderProcessPage || isCloseOrderDetails) && (
              <p>Quantity: {item.quantity}</p>
            )}
            {(isOrderProcessPage || isCloseOrderDetails) && (
              <p>Total: {item.total}$</p>
            )}
          </div>
          {!isCloseOrderDetails && (
            <div
              className={
                isOrderProcessPage ? classes.order_buttons : classes.button
              }
            >
              {isFavoritePage ? (
                <button onClick={() => onRemoveFavorite(item)}>
                  Remove from favorite
                </button>
              ) : (
                <button onClick={() => addFavoriteItem(item)}>
                  Add to favorite
                </button>
              )}
              {!isOrderProcessPage ? (
                <button onClick={() => addItemToOrder(item)}>
                  Add to cart
                </button>
              ) : (
                <button onClick={() => addItemToOrder(item)}>+Quantity</button>
              )}

              {isOrderProcessPage && !isFavoritePage && (
                <button onClick={() => onRemoveFromCart(item)}>
                  remove from cart
                </button>
              )}
            </div>
          )}
        </div>
      ))}
    </div>
  );
}

export default Item;
