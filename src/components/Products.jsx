import React, { useContext, useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { Context } from "../context/Context";
import "./product.css";
import { BsHeart, BsHeartFill } from "react-icons/bs";
import {
  FaArrowLeft,
  FaArrowRight,
  FaSearch,
  FaStar,
  FaChevronLeft,
  FaChevronRight,
} from "react-icons/fa";
import RatingStar from "./RatingStar";

const Products = () => {
  const { products, setProducts, allproducts, setAllProducts } =
    useContext(Context);
  const { favorites, setFavorites } = useContext(Context);

  const [changeImage, setChangeImage] = useState("");
  const [sortPrice, setSortPrice] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  const fetchProducts = async () => {
    const response = await fetch("data/data.json");
    const data = await response.json();
    if (data) {
      setAllProducts(data);
      setProducts(data);
      setChangeImage(data.map(() => 0));
    }
  };

  const addTofavorites = (item) => {
    setFavorites((prve) => {
      const exists = prve.find((fav) => fav.id == item.id);
      if (exists) {
        return prve;
      } else {
        return [...prve, item];
      }
    });
  };
  const removeFavorites = (id) => {
    setFavorites(favorites.filter((item) => id !== item.id));
  };
  const handleImageChange = (index, direction) => {
    setChangeImage((prevState) => {
      return prevState.map((imgIndex, i) => {
        if (i === index) {
          const newIndex = direction === "right" ? imgIndex + 1 : imgIndex - 1;
          return (newIndex + 3) % 3;
        }
        return imgIndex;
      });
    });
  };
  useEffect(() => {
    fetchProducts();
  }, []);
  const itemsPerPage = 4;
  const indexOfLast = currentPage * itemsPerPage;
  const indesOfFirst = indexOfLast - itemsPerPage;
  const currentItems = products.slice(indesOfFirst, indexOfLast);
  const totalPages = Math.ceil(products.length / itemsPerPage);
  const handlePageChange = (page) => {
    if (page > 0 && page <= totalPages) {
      setCurrentPage(page);
    }
     window.scrollTo({
      top: 200,
      behavior: "smooth",
    });
  };
  const getPaginationButtons = () => {
    const buttons = [];
    let startPage = Math.max(1, currentPage - 2);
    let endPage = Math.min(totalPages, currentPage + 2);

    if (currentPage - 2 < 1) {
      endPage = Math.min(totalPages, endPage + (2 - (currentPage - 1)));
    }

    if (currentPage + 2 > totalPages) {
      startPage = Math.max(1, startPage - (currentPage + 2 - totalPages));
    }

    for (let page = startPage; page <= endPage; page++) {
      buttons.push(page);
    }

    return buttons;
  };

  useEffect(() => {
    const filtered = allproducts.filter((product) => {
      const price = Number(product.price.replace(/[$,]/g, ""));
      const matchesPrice = sortPrice === "" || price >= Number(sortPrice);

      return matchesPrice;
    });

    setProducts(filtered);
  }, [sortPrice]);

  return (
    <div className="products-wrapper">
      <div className="filter-price">
        <input
          type="range"
          onChange={(e) => setSortPrice(e.target.value)}
          min={50}
          max={1000}
        />
        <span>products above ${sortPrice}</span>
      </div>
      <div className="product-container">
        {currentItems.map((item, index) => {
          const images = [item.image, item.image2, item.image3];
          const currentImageIndex = changeImage[index];
          const currentImage = images[currentImageIndex];
          return (
            <div key={item.id} className="item-container">
              {}

              {favorites.find((po) => po.id == item.id) ? (
                <BsHeartFill
                  style={{ fill: "red" }}
                  onClick={() => removeFavorites(item.id)}
                />
              ) : (
                <BsHeart onClick={() => addTofavorites(item)} />
              )}
              <div className="img-btn-container">
                <FaArrowLeft onClick={() => handleImageChange(index, "left")} />
                <Link to={`/products/${item.id}`}>
                  <img src={currentImage} />
                </Link>
                <FaArrowRight
                  onClick={() => handleImageChange(index, "right")}
                />
              </div>

              <Link to={`/products/${item.id}`}>
                <p style={{ color: "black" }}>{item.name}</p>
                <p style={{ color: "black" }}> Price:{item.price}</p>
                <div
                  style={{
                    background: "green",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    width: "70px",
                    padding: "5px",
                    borderRadius: "5px",
                  }}
                >
                  <span
                    style={{
                      fontStyle: "bold",
                      color: "white",
                      fontSize: "12px",
                      marginRight: "3px",
                    }}
                  >
                    <RatingStar rating={Number(item.rating)}/>
                  </span>
                  
                </div>
                <button
                  className="by-btn"
                  style={{ backgroundColor: "#e9db5a", marginTop: "10px" }}
                >
                  shop now
                </button>
              </Link>
            </div>
          );
        })}
      </div>
      <div className="pagination-container">
       
        <button
          className="page-btn"
          onClick={() => handlePageChange(currentPage - 1)}
          disabled={currentPage === 1}
        >
          <FaChevronLeft /> Previous
        </button>
        
        {getPaginationButtons().map((page) => (
          <button
            className={`page-btns ${page == currentPage ? "active" : ""}`}
            key={page}
            onClick={() => handlePageChange(page)}
          >
            {page}
          </button>
        ))}
       
        <button
          className="page-btn"
          onClick={() => handlePageChange(currentPage + 1)}
          disabled={currentPage === totalPages}
        >
          Next <FaChevronRight />
        </button>
      </div>
    </div>
  );
};

export default Products;
