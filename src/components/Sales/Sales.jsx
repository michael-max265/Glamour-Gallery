import React from "react";
import "./sales.css";

const Sales = () => {
  return (
    <div className="sales">
      <div className="firstSales">
        <div className="bg-image"></div>
        <div className="content-layer">
          <h4 style={{color: "#e30202", fontSize: "18px",fontWeight: "bold"}}>Get 25% off on all your favourite picks.</h4>
          <h1 style={{fontWeight: "bold"}}>SUMMER SALE</h1>
          <p style={{fontSize: "20px"}}>
            CouponCode:<span style={{fontWeight: "bold"}}>SUMMER25</span>
          </p>
          <button className="btn-danger">Shop now</button>
        </div>
      </div>
      <div className="secondSales">
        <div className="bg-image"></div>
        <div className="content-layer">
          <h4 style={{color: "yellow", fontSize: "18px",fontWeight: "bold"}}>Get up to 50% on our top picks.</h4>
          <h1 style={{fontWeight: "bold"}}>FLASH SALE ALERT</h1>
          <p style={{fontSize: "25px"}}>Limited time offer.</p>
          <button className="btn-secondary">Shop now</button>
        </div>
      </div>
    </div>
  );
};

export default Sales;
