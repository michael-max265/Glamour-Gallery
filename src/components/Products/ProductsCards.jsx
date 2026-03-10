import React from "react";
import "./products.css";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faEye } from "@fortawesome/free-solid-svg-icons";

const ProductsCards = ({
  name,
  currentPrice,
  originalPrice,
  imageUrl,
  isSale,
}) => {
  return (
    <div className="productsCards">
      <div className="relative">
        {isSale && <div className="sale-badge">Sale</div>}
        <div className="img-container">
          <img
            src={imageUrl}
            alt={name}
            className="zoom-img"
            style={{ width: "250px", height: "300px", borderRadius: "15px" }}
          />
        </div>
      </div>
      <div className="relative2">
        <h3 className="relativeH3">{name}</h3>
        <div className="price">
          <h4>{currentPrice}</h4>
          <span>{originalPrice}</span>
        </div>
        <p className="relativeP">More Size available</p>
      </div>
      <div className="btn">
        <button className="relativeBtn">
          <FontAwesomeIcon icon={faEye} style={{ padding: "10px" }} />
          Quick View
        </button>
      </div>
    </div>
  );
};

export default ProductsCards;
