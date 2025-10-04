import React, { useContext, useEffect } from "react";
import { Context } from "../context/Context";
import "./mycollection.css";
import { Link } from "react-router-dom";

const MyCollections = () => {
  const {
    favorites,
    setFavorites,
    setMyorder,
    setitemOrdered,
    searchproducts,
    setSearchProducts,
  } = useContext(Context);
  const favoritesCopy = favorites;
  console.log(favorites);
  const removeItem = (id) => {
    setFavorites(
      favorites.filter((item) => {
        return item.id !== id;
      })
    );
  };
  const filteredFavorites =
    searchproducts.trim() !== ""
      ? favorites.filter((item) =>
          item.name.toLowerCase().includes(searchproducts.toLowerCase())
        )
      : favorites;
  return (
    <div className="collection-wrapper">
      <div className="collection-heading">
        <h1>---My Collections---</h1>
      </div>
      {favorites.length === 0 ? (
        <div className="message-div">Nothing is added in collection</div>
      ) : (
        <div className="collection-container">
          {filteredFavorites.length == 0 ? (
            <div className="message-div">Nothing matches 🥲</div>
          ) : (
            filteredFavorites?.map((item) => (
              <div key={item.id} className="item-container">
                <Link to={`/products/${item.id}`}>
                  <img src={item.image} alt={item.name} />
                </Link>
                <p>{item.name}</p>
                <p>{item.price}</p>
                <button onClick={() => removeItem(item.id)}>
                  Remove From collections
                </button>
                <Link to={"/userdetails"}>
                  <button
                    onClick={() => {
                      setMyorder((prev) => [...prev, item]);
                      setitemOrdered(item);
                    }}
                  >
                    Buy Now
                  </button>
                </Link>
              </div>
            ))
          )}
        </div>
      )}
    </div>
  );
};

export default MyCollections;
