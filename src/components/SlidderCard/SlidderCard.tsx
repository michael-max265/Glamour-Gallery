import React from "react";
import "./SlidderCard.css";
import img1 from "./image/600x600 (4).webp";
import img2 from "./image/600x600 (10).webp";
import img3 from "./image/zcstock-images-34.webp";
import img4 from "./image/zcstock-images-41.webp";
import img5 from "./image/zcstock-images-45.webp";
import img6 from "./image/zcstock-images-50.webp";

const Datas = [
  {
    id: 1,
    name: "John Morgan",
    img: img1,
    review:
      "Lorem ipsum dolor sit, amet consectetur adipisicing elit. Delectus, maxime.",
  },
  {
    id: 2,
    name: "Ellie Anderson",
    img: img2,
    review:
      "Lorem ipsum dolor sit, amet consectetur adipisicing elit. Delectus, maxime.",
  },
  {
    id: 3,
    name: "Nia Adebayo",
    img: img3,
    review:
      "Lorem ipsum dolor sit, amet consectetur adipisicing elit. Delectus, maxime.",
  },
  {
    id: 4,
    name: "Rigo Louie",
    img: img4,
    review:
      "Lorem ipsum dolor sit, amet consectetur adipisicing elit. Delectus, maxime.",
  },
  {
    id: 5,
    name: "Mia Williams",
    img: img5,
    review:
      "Lorem ipsum dolor sit, amet consectetur adipisicing elit. Delectus, maxime.",
  },
  {
    id: 6,
    name: "Jannise Beari",
    img: img6,
    review:
      "Lorem ipsum dolor sit, amet consectetur adipisicing elit. Delectus, maxime.",
  },
];
const SlidderCard = () => {
  return (
    <div className="slide-container">
      <div className="innerSlide-cont">
        {Datas.map((d) => (
          <div className="card-container">
            <div className="innerCard-cont">
              <img src={d.img} alt={d.name} className="card-img" />
            </div>
            <div className="innerCard-contP">
              <p className="innerCard-contP1">{d.name}</p>
              <p>{d.review}</p>
              <button className="innerCard-contBtn">Read More</button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default SlidderCard;
