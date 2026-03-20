import SearchBar from "../../features/SearchBar/SearchBar";
import photo from "../../image/footballshirts.avif";
import classes from "./Home.module.css";
import Item from "../../features/Item/Item";
import { useEffect, useState } from "react";
import { getAllItems } from "../../../services/apiItem";

function Home() {
  const [items, setItems] = useState([]);

  useEffect(() => {
    getAllItems()
      .then((res) => {
        setItems(res.data);
      })
      .catch((error) => console.error(error));
  }, []);

  return (
    <div>
      <SearchBar />

      <h1>Champions League Shirt Store</h1>

      <img src={photo} alt="footballshirts photo" className={classes.photo} />

      <h3>Our Available Products</h3>
      <div className={classes.container}>
        {items.length === 0 ? (
          <p>No items found</p>
        ) : (
          <Item items={items} isFavoritePage={false} />
        )}
      </div>
    </div>
  );
}

export default Home;
