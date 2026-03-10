import React, { useState } from "react";
import "./Slidder.css";
import { Slides } from "./Slides";

const Slidder = () => {
  const [slideState, setSlideState] = useState(0);

  return (
    <div className="slidder">
      <div
        className="slidderInner"
        style={{ backgroundImage: `url(${Slides[slideState]})` }}
      >
        <h1>{slideState}</h1>
      </div> 
    </div>
  );
};

export default Slidder;

