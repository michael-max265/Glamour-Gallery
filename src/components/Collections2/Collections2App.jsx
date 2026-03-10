import React from "react";
import "./collections2.css";
import { categories2 } from "./Categories2";
import img15 from "./image/zcstock-images-14.webp";
import img18 from "./image/zcstock-images-17.webp";

const Collections2App = () => {
  return (
    <div className="col2">
      <h1>Make a fashion statement every season</h1>
      <h3>Shop for the occasion you need</h3>
      <div className="col2container">
        {/* Left Featured Image */}
        <div className="category3Img">
          <div className="img-container">
            <img src={img15} alt="Wedding" className="zoom-img" />
            <h4 className="card-title">Wedding</h4>
          </div>
        </div>

        {/* Middle Grid */}
        <div className="col2col">
          {categories2.map((categories) => (
            <div key={categories.id} className="category2Img">
              <div className="img-container">
                <img src={categories.image} alt={categories.title} className="zoom-img" />
                <h4 className="card-title">{categories.title}</h4>
              </div>
            </div>
          ))}
        </div>

        {/* Right Featured Image */}
        <div className="category3Img">
          <div className="img-container">
            <img src={img18} alt="Diwali" className="zoom-img" />
            <h4 className="card-title">Diwali</h4>
          </div>
        </div>
      </div>
    </div>
  );
};
export default Collections2App;
