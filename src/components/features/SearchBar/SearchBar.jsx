import { useEffect, useRef, useState } from "react";
import Item from "../Item/Item";
import { searchItems, getAllItems } from "../../../services/apiItem";
function SearchBar() {
  const userRef = useRef();
  const [items, setItems] = useState([]);
  const [searchQuery, setSearchQuery] = useState("");
  const [showItems, setshowItems] = useState(false);
  const [isitemFocused, setIsitemFocused] = useState(false);
  function onSearchChangeHandler(event) {
    setSearchQuery(event.target.value);
    setshowItems(true);
  }
  useEffect(() => {
    userRef.current.focus();
  }, []);
  function handleSubmit(event) {
    event.preventDefault();
  }
  useEffect(() => {
    if (searchQuery !== "") {
      searchItems({ name: searchQuery }).then((res) => {
        setItems(res.data);
      });
    } else {
      getAllItems().then((res) => {
        setItems(res.data);
      });
    }
  }, [searchQuery]);
  return (
    <div>
      <form onSubmit={handleSubmit}>
        <input
          type="text"
          placeholder="search..."
          ref={userRef}
          onFocus={() => setIsitemFocused(true)}
          onBlur={() => setIsitemFocused(false)}
          onChange={onSearchChangeHandler}
        />
      </form>
      {isitemFocused &&
        showItems &&
        (items.length === 0 ? "No items found" : <Item items={items} />)}
    </div>
  );
}
export default SearchBar;
