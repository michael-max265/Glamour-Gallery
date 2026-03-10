import React, { useState } from "react";
import "./header.css";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faEnvelope,
  faPhone,
  faSearch,
  faClose,
  faUser,
  faCartArrowDown,
  faChevronDown,
  faChevronUp,
  faBars,
} from "@fortawesome/free-solid-svg-icons";

const Header = () => {
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [isAccountOpen, setIsAccountOpen] = useState(false);
  const [womenOpen, setWomenOpen] = useState(false);
  const [kidOpen, setKidOpen] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <div className="header-container">
      {/* --- Top Layer --- */}
      <div className="top-layer">
        <div className="top-layer-contact">
          <div className="top-layer-contact-email">
            <FontAwesomeIcon icon={faEnvelope} className="icon-pad" />
            <p><a href="mailto:info@companyname.com">info@companyname.com</a></p>
          </div>
          <div className="top-layer-contact-number">
            <FontAwesomeIcon icon={faPhone} className="icon-pad" />
            <p><a href="tel:0123456789">0123456789</a></p>
          </div>
        </div>

        <h2 className="logo">GLAMOUR GALLERIA</h2>

        <div className="action-icons">
          {/* Search Logic */}
          <div className="search-section">
            {isSearchOpen ? (
              <div className="search-active">
                <FontAwesomeIcon icon={faSearch} className="search-inner-icon" />
                <input type="text" placeholder="Search" autoFocus />
                <FontAwesomeIcon icon={faClose} onClick={() => setIsSearchOpen(false)} className="pointer" />
              </div>
            ) : (
              <FontAwesomeIcon icon={faSearch} onClick={() => setIsSearchOpen(true)} className="icon-main pointer" />
            )}
          </div>

          <div className="cart-user-group">
            {/* Account Wrapper - CLICK LOGIC ONLY */}
            <div className="user-menu-wrapper">
              <FontAwesomeIcon 
                icon={faUser} 
                className="icon-main pointer" 
                onClick={() => setIsAccountOpen(!isAccountOpen)} 
              />
              {isAccountOpen && (
                <div className="account-dropdown">
                  <button className="signin-btn">Sign In</button>
                  <button className="signup-btn">Sign Up</button>
                </div>
              )}
            </div>
            
            <FontAwesomeIcon icon={faCartArrowDown} className="icon-main pointer" />
            
            {/* Hamburger Icon */}
            <FontAwesomeIcon 
              icon={isMenuOpen ? faClose : faBars} 
              className="hamburger-toggle" 
              onClick={() => setIsMenuOpen(!isMenuOpen)} 
            />
          </div>
        </div>
      </div>

      {/* --- Down Layer (Navigation) --- */}
      <nav className={`down-layer ${isMenuOpen ? "mobile-active" : ""}`}>
        <ul>
          <li><a href="/">Home</a></li>
          <li className="dropdown-container" 
              onMouseEnter={() => setWomenOpen(true)} 
              onMouseLeave={() => setWomenOpen(false)}>
            <div className="nav-item">
              <a href="#women">Women</a>
              <FontAwesomeIcon icon={womenOpen ? faChevronUp : faChevronDown} className="chevron" />
            </div>
            {womenOpen && (
              <ul className="dropdown-menu">
                <li><a href="/dress">Dress</a></li>
                <li><a href="/tops">Tops</a></li>
              </ul>
            )}
          </li>
          <li className="dropdown-container" 
              onMouseEnter={() => setKidOpen(true)} 
              onMouseLeave={() => setKidOpen(false)}>
            <div className="nav-item">
              <a href="#kid">Kid</a>
              <FontAwesomeIcon icon={kidOpen ? faChevronUp : faChevronDown} className="chevron" />
            </div>
            {kidOpen && (
              <ul className="dropdown-menu">
                <li><a href="/outfits">Outfits</a></li>
                <li><a href="/torso">Torso</a></li>
              </ul>
            )}
          </li>
        </ul>
      </nav>
    </div>
  );
};

export default Header;