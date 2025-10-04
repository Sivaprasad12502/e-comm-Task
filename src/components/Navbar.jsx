import React, { useContext, useEffect, useState } from "react";
import "./navbar.css";
import { NavLink, useLocation } from "react-router-dom";
import { FaShoppingCart, FaSearch, FaTimes } from "react-icons/fa";
import { Context } from "../context/Context";

export const Navbar = () => {
  const {
    favorites,
    products,
    setProducts,
    allproducts,
    setAllProducts,
    searchproducts,
    setSearchProducts,
  } = useContext(Context);

  const [showSearch, setShowSearch] = useState(false);
  useEffect(() => {
    if (searchproducts == "") {
      setProducts(allproducts);
    } else {
      setProducts(
        products.filter((item) =>
          item.name.toLowerCase().includes(searchproducts.toLowerCase())
        )
      );
    }
  }, [searchproducts]);
  return (
    <div className="navbar">
      <div>
        <img
          src="https://www.pngall.com/wp-content/uploads/8/Ecommerce-Retail-Business-Transparent.png"
          alt=""
          style={{ width: "100%", height: "100%" }}
        />
      </div>
      <div className={`search-container ${showSearch ? "active" : ""}`}>
        <div onClick={() => setShowSearch(!showSearch)}>
          {showSearch ? <FaTimes /> : <FaSearch />}
        </div>
        <input
          type="search"
          onChange={(e) => setSearchProducts(e.target.value)}
          placeholder="Search products..."
        />
      </div>
      <ul className={`navbar-ul ${showSearch ? "active" : ""}`}>
        <NavLink to={"/"} className={"nav-link"}>
          <li>Home</li>
        </NavLink>
        <NavLink to={"/mycollections"} className={"nav-link"}>
          <li
            style={{
              position: "relative",
            }}
          >
            My collections <FaShoppingCart />
            <span
              style={{
                position: "absolute",
                backgroundColor: "red",
                borderRadius: "50%",
                top: "-5px",
                width: "10px",
                right: "-7px",
                display: "flex",
                justifyContent: "center",
                fontSize: "7px",
              }}
            >
              {favorites.length}
            </span>
          </li>
        </NavLink>
        <NavLink to={"/orders"} className={"nav-link"}>
          <li>Orders</li>
        </NavLink>
      </ul>
    </div>
  );
};
