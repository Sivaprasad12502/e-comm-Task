import React, { useEffect, useState } from "react";
import "./changingBanner.css";

export const ChangingBanner = () => {
  const banners=[
    {
      id:1,
      image:'https://static.vecteezy.com/system/resources/previews/004/299/835/original/online-shopping-on-phone-buy-sell-business-digital-web-banner-application-money-advertising-payment-ecommerce-illustration-search-free-vector.jpg',
    },
    {
      id:2,
      image:'https://static.vecteezy.com/system/resources/thumbnails/008/601/839/small_2x/online-shopping-background-design-free-vector.jpg'
    },
    {
      id:3,
      image:"https://static.vecteezy.com/system/resources/previews/004/707/493/non_2x/online-shopping-on-phone-buy-sell-business-digital-web-banner-application-money-advertising-payment-ecommerce-illustration-search-vector.jpg"
    }
  ]
  const [currentIndex,setCurrentIndex]=useState(0)
  useEffect(()=>{
    const interval=setInterval(() => {
     setCurrentIndex((prevIndex)=>(prevIndex+1)%banners.length);
      
    }, 2000);
    return()=>clearInterval(interval)

  },[])
  const currentBanner=banners[currentIndex]
  return (
    <div>
      <div className="changeimge-container">
       <img src={currentBanner.image} alt="" />
      </div>
    </div>
  );
};
