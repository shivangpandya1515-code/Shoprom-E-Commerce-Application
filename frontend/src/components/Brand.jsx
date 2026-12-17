import React, { useState } from "react";
import "./ui/Brand.css";

function Brand() {
  const [showAll, setShowAll] = useState(false);
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");

  const brands = [
    { id: 1, name: "level", style: "level" },
    { id: 2, name: "GEOX", style: "geox" },
    { id: 3, name: "SAVA", style: "sava" },
    { id: 4, name: "Boxfresh", style: "boxfresh" },
    { id: 5, name: "AHINSA SHOES", style: "ahinsa" },
    { id: 6, name: "CONVERSE➤", style: "converse" },
    { id: 7, name: "LACOSTE 🐊", style: "lacoste" },
    { id: 8, name: "JIMMY CHOO", style: "jimmy" },
    { id: 9, name: "PLEASER", style: "pleaser" },
    { id: 10, name: "ellie", style: "ellie" },
    { id: 11, name: "Clarks", style: "clarks" },
    { id: 12, name: "new balance.", style: "newbalance" },

    // Additional brands
    { id: 13, name: "NIKE", style: "nike" },
    { id: 14, name: "ADIDAS", style: "adidas" },
    { id: 15, name: "PUMA", style: "puma" },
    { id: 16, name: "Reebok", style: "reebok" }
  ];

  const visibleBrands = showAll ? brands : brands.slice(0, 12);

  const handleSubscribe = (e) => {
    e.preventDefault();

    if (email.trim() !== "") {
      setMessage("Thank you for subscribing!");
      setEmail("");
    }
  };

  return (
    <div className="brand-wrapper">
      {/* Shop By Brand Section */}
      <section className="brand-section">
        <div className="container-fluid">
          {/* Heading */}
          <div className="brand-heading">
            <h2>SHOP BY BRAND</h2>
          </div>

          {/* Brand Grid */}
          <div className="brand-grid">
            {visibleBrands.map((brand) => (
              <div className="brand-item" key={brand.id}>
                <span className={`brand-logo ${brand.style}`}>
                  {brand.name}
                </span>
              </div>
            ))}
          </div>

          {/* See All Button */}
          <div className="brand-button-wrapper">
            <button
              type="button"
              className="brand-button"
              onClick={() => setShowAll(!showAll)}
            >
              {showAll ? "SHOW LESS" : "SEE ALL BRANDS"}
            </button>
          </div>
        </div>
      </section>

      {/* Newsletter Section */}
      <div className="brand-newsletter">
        <div className="newsletter-title">
          <h3>Subscribe to our emails for coupons, deals and more</h3>
        </div>

        <form className="newsletter-form" onSubmit={handleSubscribe}>
          <input
            type="email"
            placeholder="Enter your email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />
          <button type="submit">SUBSCRIBE</button>
        </form>

        {message && <p className="newsletter-message">{message}</p>}
      </div>
    </div>
  );
}

export default Brand;