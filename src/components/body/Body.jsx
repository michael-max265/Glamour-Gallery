import React, { useState } from "react";
import { images } from "./BodyData";
import "./body.css";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faGreaterThan, faLessThan } from "@fortawesome/free-solid-svg-icons";

const Body = () => {
  const [currImg, setCurrImg] = useState(0);

  return (
    <div className="carousel">
      <div
        className="carouselInner"
        style={{
          backgroundImage: `url(${images[currImg].img})`,
        }}
      >
        <div
          className="carouselLeft"
          onClick={() =>
            setCurrImg(currImg === 0 ? images.length - 1 : currImg - 1)
          }
        >
          <FontAwesomeIcon icon={faLessThan} />
        </div>
        <div className="carouselMiddle" key={currImg}>
          <h1 className="title">{images[currImg].title}</h1>
          <p className="description">{images[currImg].description}</p>
          <div className="button-container">
            {currImg === 0 ? (
              <button className="explore">Explore Now</button>
            ) : (
              <button className="shop">Shop Now</button>
            )}
          </div>
        </div>
        <div
          className="carouselRight"
          onClick={() =>
            setCurrImg(currImg === images.length - 1 ? 0 : currImg + 1)
          }
        >
          <FontAwesomeIcon icon={faGreaterThan} />
        </div>
      </div>
    </div>
  );
};

export default Body;
