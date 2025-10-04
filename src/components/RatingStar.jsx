import React from "react";
import { FaStar, FaStarHalfAlt, FaRegStar } from "react-icons/fa";

const RatingStar = ({ rating }) => {
  const stars = [];
  const totalStar = 5;
  for (let i = 1; i <= totalStar; i++) {
    if (rating >= i) {
      stars.push(<FaStar key={i} color="#FFD700" />);
    } else if (rating >= i - 0.5) {
      stars.push(<FaStarHalfAlt key={i} color="#FFD700" />);
    } else {
      stars.push(<FaRegStar key={i} color="#FFD700" />);
    }
  }
  return <div style={{ display: "flex", gap: "2px" }}>{stars}</div>;
};

export default RatingStar;
