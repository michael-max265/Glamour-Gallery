import React from "react";
import "./shipping.css";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faVanShuttle, faTentArrowTurnLeft, faPhoneVolume } from "@fortawesome/free-solid-svg-icons";

const Shipping = () => {
  return (
    <div className="shipContainer">
      <div className="shipping">
        <div className="genShip">
          <FontAwesomeIcon
            icon={faVanShuttle}
            style={{ padding: "10px", fontSize: "25px", cursor: "pointer" }}
          />
          <p>Worldwide Shipping</p>
        </div>
        <div className="genShip">
          <FontAwesomeIcon
            icon={faPhoneVolume}
            style={{ padding: "10px", fontSize: "25px", cursor: "pointer" }}
          />
          <p>24/7 Steller Support</p>
        </div>
        <div className="genShip">
          <FontAwesomeIcon
            icon={faTentArrowTurnLeft}
            style={{ padding: "10px", fontSize: "25px", cursor: "pointer" }}
          />
          <p>30 Days Return Policy</p>
        </div>
        <div className="genShip">
          <FontAwesomeIcon
            icon={faVanShuttle}
            style={{ padding: "10px", fontSize: "25px", cursor: "pointer" }}
          />
          <p>Free Shipping with TN</p>
        </div>
      </div>
    </div>
  );
};

export default Shipping;
