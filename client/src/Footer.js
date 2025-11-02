import React from 'react';
import './Footer.css';

const Footer = () => {
  return (
    <footer className="flipkart-footer">
      <div className="footer-top">
        <div className="footer-section">
          <h4>ABOUT</h4>
          <a href="#">Contact Us</a>
          <a href="#">About Us</a>
          <a href="#">Careers</a>
          <a href="#">Flipkart Stories</a>
          <a href="#">Press</a>
        </div>
        <div className="footer-section">
          <h4>HELP</h4>
          <a href="#">Payments</a>
          <a href="#">Shipping</a>
          <a href="#">Cancellation & Returns</a>
          <a href="#">FAQ</a>
        </div>
        <div className="footer-section">
          <h4>POLICY</h4>
          <a href="#">Return Policy</a>
          <a href="#">Terms Of Use</a>
          <a href="#">Security</a>
          <a href="#">Privacy</a>
          <a href="#">Sitemap</a>
        </div>
        <div className="footer-section">
          <h4>SOCIAL</h4>
          <a href="#">Facebook</a>
          <a href="#">Twitter</a>
          <a href="#">YouTube</a>
        </div>
        <div className="footer-address">
          <h4>Mail Us:</h4>
          <p>
            Flipkart Internet Private Limited,<br />
            Buildings Alyssa, Begonia & Clove Embassy Tech Village,<br />
            Outer Ring Road, Devarabeesanahalli Village,<br />
            Bengaluru, 560103, Karnataka, India
          </p>
        </div>
        <div className="footer-address">
          <h4>Registered Office Address:</h4>
          <p>
            Flipkart Internet Private Limited,<br />
            Buildings Alyssa, Begonia & Clove Embassy Tech Village,<br />
            Outer Ring Road, Devarabeesanahalli Village,<br />
            Bengaluru, 560103, Karnataka, India<br />
            CIN : U51109KA2012PTC066107<br />
            Telephone: 044-45614700
          </p>
        </div>
      </div>
      <div className="footer-bottom">
        <p>© 2007-2025 Flipkart.com</p>
      </div>
    </footer>
  );
};

export default Footer;
