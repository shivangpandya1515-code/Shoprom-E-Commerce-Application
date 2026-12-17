import React from "react";
import "./ui/Footer.css";
import { FaChevronUp } from "react-icons/fa";

function Footer() {
  const categories = [
    "Clothing and Accessories",
    "Computers and Printers",
    "Food and Gift Baskets",
    "Furniture",
    "Gift Cards and Tickets",
    "Goods for Children",
    "Health and Beauty",
    "Home and Decor"
  ];

  const information = [
    "About Us",
    "Catalog",
    "Contact Us",
    "Collections",
    "Password",
    "Privacy Policy",
    "Blog"
  ];

  const account = [
    "My Account",
    "Log in",
    "My Addresses",
    "My Orders",
    "Password",
    "Contact Us",
    "Latest News"
  ];

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth"
    });
  };

  return (
    <footer className="footer-section">
      {/* Footer Links */}
      <div className="footer-content">
        {/* About Company */}
        <div className="footer-column">
          <h4>ABOUT OUR COMPANY</h4>
          <p>
            What can be more convenient than having
            all the assortment of any-type-of-products
            in one place? When you don't have to dash
            to different shops looking for a specific
            brand, whether it is a bathroom cleaner or
            an activity tracker. All-in-one-shop, this is a
            way to save your time and money.
          </p>
        </div>

        {/* Categories */}
        <div className="footer-column">
          <h4>CATEGORIES</h4>
          <ul>
            {categories.map((item, index) => (
              <li key={index}>
                <a href="#categories">{item}</a>
              </li>
            ))}
          </ul>
        </div>

        {/* Information */}
        <div className="footer-column">
          <h4>INFORMATION</h4>
          <ul>
            {information.map((item, index) => (
              <li key={index}>
                <a href="#information">{item}</a>
              </li>
            ))}
          </ul>
        </div>

        {/* My Account */}
        <div className="footer-column">
          <h4>MY ACCOUNT</h4>
          <ul>
            {account.map((item, index) => (
              <li key={index}>
                <a href="#account">{item}</a>
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* Copyright */}
      <div className="footer-copyright">
        <p>©Shoprom. Powered by Shopify</p>
      </div>

      {/* Back To Top */}
      <button
        className="footer-back-top"
        onClick={scrollToTop}
        aria-label="Back to top"
      >
        <FaChevronUp />
      </button>
    </footer>
  );
}

export default Footer;