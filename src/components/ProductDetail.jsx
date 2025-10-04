import React, { useContext, useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import { Context } from "../context/Context";
import "./ProductDetail.css";
import { FaArrowLeft } from "react-icons/fa";

const ProductDetail = () => {
  const navigate = useNavigate();
  const { id } = useParams();
  const [loading, setLoading] = useState(true);
  const [mainImage, setMainImage] = useState("");
  const [selectedproducts, setSelectedProducts] = useState([]);
  const { setMyorder, setitemOrdered } = useContext(Context);
  const [suggestProducts, setSuggestsProducts] = useState([]);
  const fetchProduct = async () => {
    const response = await fetch("/data/data.json");
    const data = await response.json();
    if (data) {
      const foundProduct = data.find((item) => item.id === parseInt(id));
      setSelectedProducts(foundProduct);
      setMainImage(foundProduct.image);
      setLoading(false);
      const otherProducts = data.filter((item) => item.id !== parseInt(id));
      const shuffled = otherProducts.sort(() => 0.5 - Math.random());
      const randomSuggestions = shuffled.slice(0, 8);
      setSuggestsProducts(randomSuggestions);
    }
  };

  useEffect(() => {
    fetchProduct();
  }, [id]);
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [id]);
  if (loading) {
    return <div>Loading....</div>;
  }
  console.log(suggestProducts);
  return (
    <div className="shopping-container">
      {
        <div className="shop-item">
          <FaArrowLeft onClick={() => navigate("/")} />
          <div className="shop-contents">
            <div className="images-container">
              <img
                src={mainImage}
                alt={selectedproducts.name}
                className="main-image"
              />
              <div className="img-container">
                <img
                  src={selectedproducts.image}
                  alt={selectedproducts.name}
                  onClick={() => setMainImage(selectedproducts.image)}
                />
                <img
                  src={selectedproducts.image3}
                  alt={selectedproducts.name}
                  onClick={() => setMainImage(selectedproducts.image3)}
                />
                <img
                  src={selectedproducts.image2}
                  alt={selectedproducts.name}
                  onClick={() => setMainImage(selectedproducts.image2)}
                />
              </div>
            </div>
            <div>
              <p className="product-name">{selectedproducts.name}</p>
              <p className="product-price">{selectedproducts.price}</p>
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
                  Rating {selectedproducts.rating}
                </span>
              </div>
              <p style={{ maxWidth: "500px" }}>
                {selectedproducts.description}
              </p>
              {Object.entries(selectedproducts.specs).map(([key, value]) => (
                <div key={key}>
                  <strong>{key}:</strong> {value.toString()}
                </div>
              ))}
              <Link to={"/userdetails"}>
                <button
                  onClick={() => {
                    setMyorder((prv) => [...prv, selectedproducts]);
                    setitemOrdered(selectedproducts);
                  }}
                >
                  Buy Now
                </button>
              </Link>
            </div>
          </div>
          <div className="Offer-container">
            <div className="offer-head">
              <img
                src="https://tse3.mm.bing.net/th/id/OIP.8_wve9nVWLaUMNbGhWwznAHaHa?pid=Api&P=0&h=180"
                alt=""
                style={{ width: "30px", height: "30px" }}
              />
              <span>Offers</span>
            </div>
            <div className="offer-container">
              <div className="offer-card">
                <span>No Cost EMI</span>
                <p>
                  Upto ₹3,334.07 EMI interest savings on select Credit Cards
                </p>
              </div>
              <div className="offer-card">
                <span> Partner Offers </span>
                <p>
                  Get GST invoice and save up to 18% on business purchases.{" "}
                </p>
              </div>
            </div>
          </div>
          <div className="order-features">
            <div className="order-feature">
              <img
                src="https://m.media-amazon.com/images/G/31/A2I-Convert/mobile/IconFarm/icon-returns._CB562506492_.png"
                alt="return"
              />
              <span> 10 days Service Centre Replacement </span>
            </div>
            <div className="order-feature">
              <img
                src="https://m.media-amazon.com/images/G/31/A2I-Convert/mobile/IconFarm/trust_icon_free_shipping_81px._CB562549966_.png"
                alt="return"
              />
              <span> Free Delivery </span>
            </div>
            <div className="order-feature">
              <img
                src="https://m.media-amazon.com/images/G/31/A2I-Convert/mobile/IconFarm/icon-warranty._CB485935626_.png"
                alt="return"
              />
              <span> 1 Year Warranty </span>
            </div>
            <div className="order-feature">
              <img
                src="https://m.media-amazon.com/images/G/31/A2I-Convert/mobile/IconFarm/icon-cod._CB562506657_.png"
                alt="return"
              />
              <span> Cash/Pay on Delivery </span>
            </div>
            <div className="order-feature">
              <img
                src="https://m.media-amazon.com/images/G/31/A2I-Convert/mobile/IconFarm/icon-top-brand._CB562506657_.png"
                alt="return"
              />
              <span> Top Brand </span>
            </div>
          </div>
          <div className="related-products-section">
            <h2>Items You May Like</h2>
            <div className="related-products-grid">
              {suggestProducts.map((product) => (
                <div key={product.id} className="related-product-card">
                  <Link to={`/products/${product.id}`}>
                    <img src={product.image} alt={product.name} />
                    <p style={{ fontWeight: "bold", color: "black" }}>
                      {product.price}
                    </p>
                    <p style={{ color: "black" }}>{product.name}</p>
                  </Link>
                </div>
              ))}
            </div>
          </div>
        </div>
      }
    </div>
  );
};

export default ProductDetail;
