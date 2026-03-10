import React from "react";
import "./products.css";
import ProductsCards from "./ProductsCards";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faChevronRight,
  faChevronLeft,
} from "@fortawesome/free-solid-svg-icons";
import img11 from "./image/picture1.webp";
import img12 from "./image/picture2.webp";
import img13 from "./image/picture3.webp";
import img14 from "./image/picture4.webp";

const Products = () => {
  return (
    <div className="products">
      <div className="productsTxt">
        <h1>All Products</h1>
        <div className="directArrows">
          <div className="directArrowsFont">
            <FontAwesomeIcon
              icon={faChevronLeft}
              style={{ padding: "10px", cursor: "pointer" }}
            />
            <FontAwesomeIcon
              icon={faChevronRight}
              style={{ padding: "10px", cursor: "pointer" }}
            />
          </div>

          <p className="productsVw">VIEW ALL</p>
        </div>
      </div>
      <div className="cards">
        <ProductsCards
          name="Baggy T-Shirts"
          currentPrice={`Rs.999.00`}
          originalPrice={`Rs.1,299.00`}
          imageUrl={img11}
          isSale={true}
        />
        <ProductsCards
          name="Bridal Saree"
          currentPrice={`Rs.2,999.00`}
          originalPrice={`Rs.3,400.00`}
          imageUrl={img12}
          isSale={true}
        />
        <ProductsCards
          name="Casual t-Shirts"
          currentPrice={`Rs.999.00`}
          originalPrice={`Rs.1,299.00`}
          imageUrl={img13}
          isSale={true}
        />
        <ProductsCards
          name="Chic Top"
          currentPrice={`Rs.2,399.00`}
          originalPrice={`Rs.2,699.00`}
          imageUrl={img14}
          isSale={false}
        />
      </div>
    </div>
  );
};

export default Products;
