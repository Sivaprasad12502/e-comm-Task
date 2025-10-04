import React, { useContext } from "react";
import { Context } from "../context/Context";
import "./order.css";

const Orders = () => {
  const { myOrder, setMyorder, searchproducts } = useContext(Context);
  const cancelOrder = (id) => {
    setMyorder(myOrder.filter((item, index) => index != id));
  };
  const filteredOrder =
    searchproducts != ""
      ? myOrder.filter((item) =>
          item.name.toLowerCase().includes(searchproducts.toLowerCase())
        )
      : myOrder;
  const orderTotal = (myOrder) => {
    let total = 0;
    for (let item of myOrder) {
      const price = Number(item.price.replace(/[$,]/g, ""));
      total = total + price;
    }
    return total;
  };
  orderTotal(myOrder);
  return (
    <div className="order-page">
       <div className="collection-heading">
        <h1>---My Orders---</h1>
      </div>
      {myOrder.length === 0 ? (
        <div className="order-message">Nothing is ordered yet</div>
      ) : (
        <>
          <div className="order-list">
            {filteredOrder.length === 0 ? (
              <div className="order-message">Nothing matches</div>
            ) : (
              filteredOrder.map((item, index) => (
                <div key={index} className="order-card">
                  <img
                    src={item.image}
                    alt={item.name}
                    className="order-image"
                  />
                  <div className="order-info">
                    <p className="order-title">{item.name}</p>
                    <p className="order-price">{item.price}</p>
                    <button
                      onClick={() => cancelOrder(index)}
                      className="order-cancel-button"
                    >
                      Cancel Order
                    </button>
                  </div>
                </div>
              ))
            )}
          </div>
          <div className="order-total-box">
            Total: ${orderTotal(myOrder).toFixed(2)}
          </div>
        </>
      )}
    </div>
  );
};

export default Orders;
