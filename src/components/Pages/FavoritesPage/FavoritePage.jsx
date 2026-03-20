import React, { useContext, useEffect, useState } from "react";
import {
  getAllFavoriteItemsByUserId,
  deleteFavoriteItem,
} from "../../../services/apiFavoriteItem";
import AuthContext from "../../context/AuthProvider";
import { useNavigate } from "react-router-dom";
import classes from "./FavoritePage.module.css";
import { getAllItems } from "../../../services/apiItem";
import Item from "../../features/Item/Item";

function FavoritePage() {
  const { auth } = useContext(AuthContext);
  const navigate = useNavigate();
  const [favorites, setFavorites] = useState([]);
  const [items, setItems] = useState([]);

  useEffect(() => {
    getAllItems()
      .then((res) => {
        setItems(res.data);
      })
      .catch((error) => console.error(error));
  }, []);

  useEffect(() => {
    const addFavorites = async () => {
      try {
        const response = await getAllFavoriteItemsByUserId(
          auth.userId,
          auth.token,
        );
        setFavorites(response.data);
      } catch (error) {
        console.error(error);
      }
    };

    if (auth) {
      addFavorites();
    }
  }, [auth]);

  const handleRemoveFavorite = async (item) => {
    try {
      await deleteFavoriteItem(item.favoriteId, auth.token);

      setFavorites((prevFavorites) =>
        prevFavorites.filter((favorite) => favorite.id !== item.favoriteId),
      );

      alert(item.name + " removed from favorites !");
    } catch (error) {
      const message = error.response.data || "Something went wrong";
      alert(message);
      console.error(error);
    }
  };

  const favoriteItems = items
    .map((item) => {
      for (let i = 0; i < favorites.length; i++) {
        if (favorites[i].item_id === item.id) {
          return {
            ...item,
            favoriteId: favorites[i].id,
          };
        }
      }
      return null;
    })
    .filter((item) => item !== null);

  useEffect(() => {
    if (!auth) {
      navigate("/login");
    }
  }, [auth]);

  return (
    <div className={classes.container}>
      {auth && (
        <>
          <h1>My Favorite Items</h1>

          {favoriteItems.length === 0 ? (
            <p>No favorite items yet</p>
          ) : (
            <Item
              items={favoriteItems}
              isFavoritePage={true}
              onRemoveFavorite={handleRemoveFavorite}
            />
          )}
        </>
      )}
    </div>
  );
}

export default FavoritePage;
