import React, { useState } from "react";
import "./Footer.css";

const Footer = () => {
  const [activeMenu, setActiveMenu] = useState(null);

  const toggleMenu = (menu) => {
    setActiveMenu(activeMenu === menu ? null : menu);
  };

  return (
    <footer className="footer">
      <div className="footer-container">
        
        {/* Newsletter Section: 100% width, white text */}
        <div className="footCont1">
          <h1>Sign Up For Newsletter</h1>
          <p>Subscribe to the weekly newsletter for all the latest updates</p>
          <div className="footerEmail">
            <form onSubmit={(e) => e.preventDefault()}>
              <input type="email" placeholder="Email" />
              <button type="submit">Subscribe</button>
            </form>
          </div>
        </div>

        <div className="footCont2">
          <div className="glamours-gallery">
            
            {/* Desktop Left / Mobile Bottom */}
            <div className="glamoursleft">
              <div className="glamoursleft-top">
                <h1>Glamour Galleries</h1>
                <p>
                  Glamour Galleries is your go-to destination for stylish and
                  versatile fashion. From trendy designs to timeless classics...
                </p>
              </div>
              <div className="glamoursleft-below">
                <p>For Return Queries <span>:+917321477321</span></p>
                <p>For Order Queries <span>:+917321477321</span></p>
                <p>Write To Us <span>support@fashionshop.com</span></p>
              </div>
            </div>

            {/* Desktop Right / Mobile Top */}
            <div className="glamoursright">
              <div className="glamoursright-col">
                <h2 onClick={() => toggleMenu('shop')}>
                  Shop By 
                  <span className={`drop-icon ${activeMenu === 'shop' ? 'flip' : ''}`}>▼</span>
                </h2>
                <ul className={activeMenu === 'shop' ? 'open' : ''}>
                  <li>Mens Wears</li>
                  <li>Woman Wears</li>
                  <li>Kids</li>
                  <li>New Arrivals</li>
                </ul>
              </div>

              <div className="glamoursright-col">
                <h2 onClick={() => toggleMenu('links')}>
                  Quick Links 
                  <span className={`drop-icon ${activeMenu === 'links' ? 'flip' : ''}`}>▼</span>
                </h2>
                <ul className={activeMenu === 'links' ? 'open' : ''}>
                  <li>About Us</li>
                  <li>Privacy Policy</li>
                  <li>Return Policy</li>
                  <li>T&C's</li>
                </ul>
              </div>

              {/* Social Section: Text visible on mobile */}
              <div className="glamoursright-col">
                <h2 onClick={() => toggleMenu('social')}>
                  Follow Us On
                  <span className={`drop-icon ${activeMenu === 'social' ? 'flip' : ''}`}>▼</span>
                </h2>
                <ul className={activeMenu === 'social' ? 'open' : ''}>
                  <li>Facebook</li>
                  <li>Twitter</li>
                  <li>Telegram</li>
                  <li>LinkedIn</li>
                </ul>
              </div>
            </div>

          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;