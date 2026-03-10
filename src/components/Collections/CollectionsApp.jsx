import React from "react";
import "./latest.css";
import { categories } from "./Categories";

const CollectionsApp = () => {
  return (
    <div className="latest-div">
      <h1>SHOP THE LATEST</h1>
      <div className="latest-men">
        <ul>
          <li>
            <a href="">Men</a>
          </li>
          <li>
            <a href="">Women</a>
          </li>
          <li>
            <a href="">Kids</a>
          </li>
        </ul>
        <div className="catDiv">
          {categories.map((category) => (
            <div
              key={category.id}
              className="categoryImg"
              style={{
                width: "180px",
                height: " 200px",
                overflow: "hidden",
                borderRadius: "20px",
                position: "relative",
                margin: "0 auto",
              }}
            >
              <h4 className="category-label" style={{position: "absolute", zIndex: "20 !important", color: "white"}}>{category.title}</h4>
              <img
                src={category.image}
                alt={category.title}
                className="zoom-img"
                style={{
                  width: "100%",
                  height: "100%",
                  objectFit: "cover",
                  transition: "transform 0.5s ease-in-out",
                  zIndex: "1"
                }}
              />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default CollectionsApp;
