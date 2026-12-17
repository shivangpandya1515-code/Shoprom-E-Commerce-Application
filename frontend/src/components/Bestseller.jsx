
import React, { useRef } from "react";
import "./ui/Bestseller.css";

import {
  FaChevronLeft,
  FaChevronRight,
  FaStar
} from "react-icons/fa";

function Bestseller() {

  const slider = useRef(null);

  const products = [
    {
      id: 1,
      name: "Premium Skincare Gift Set",
      price: 1299,
      oldPrice: 1599,
      image: "/images/bestsellers/best-1.jpg"
    },
    {
      id: 2,
      name: "Traditional Wooden Decor",
      price: 899,
      oldPrice: 1199,
      image: "/images/bestsellers/best-2.jpg"
    },
    {
      id: 3,
      name: "Daily Moisturizing Cream",
      price: 499,
      oldPrice: 699,
      image: "/images/bestsellers/best-3.jpg"
    },
    {
      id: 4,
      name: "Premium Black Jacket",
      price: 1499,
      oldPrice: 1999,
      image: "/images/bestsellers/best-4.jpg"
    },
    {
      id: 5,
      name: "Luxury Beauty Collection",
      price: 999,
      oldPrice: 1299,
      image: "/images/bestsellers/best-5.jpg"
    },
    {
      id: 6,
      name: "Designer Accessories",
      price: 799,
      oldPrice: 999,
      image: "/images/bestsellers/best-6.jpg"
    }
  ];

  const moveLeft = () => {
    slider.current.scrollBy({
      left: -250,
      behavior: "smooth"
    });
  };

  const moveRight = () => {
    slider.current.scrollBy({
      left: 250,
      behavior: "smooth"
    });
  };

  return (
    <section className="bestseller-section">

      <div className="container">

        {/* Heading */}
        <div className="bestseller-heading">
          <h2>BEST SELLERS</h2>
          <p>Our Most Popular Products</p>
        </div>

        {/* Product Slider */}
        <div className="bestseller-slider-wrapper">

          <button
            className="bestseller-arrow left-arrow"
            onClick={moveLeft}
          >
            <FaChevronLeft />
          </button>

          <div className="bestseller-products" ref={slider}>

            {products.map((product) => (
              <div className="bestseller-card" key={product.id}>

                <div className="bestseller-image">
                  <img
                    src={product.image}
                    alt={product.name}
                  />
                </div>

                <div className="bestseller-info">

                  <div className="bestseller-rating">
                    <FaStar />
                    <FaStar />
                    <FaStar />
                    <FaStar />
                    <FaStar />
                  </div>

                  <h5>{product.name}</h5>

                  <div className="bestseller-price">
                    <span>₹{product.price}</span>
                    <del>₹{product.oldPrice}</del>
                  </div>

                </div>

              </div>
            ))}

          </div>

          <button
            className="bestseller-arrow right-arrow"
            onClick={moveRight}
          >
            <FaChevronRight />
          </button>

        </div>

        {/* Promotional Banners */}
        <div className="bestseller-banners">

          <div className="bestseller-banner">
            <img
              src="/images/bestsellers/banner-1.jpg"
              alt="Special offers"
            />
          </div>

          <div className="bestseller-banner">
            <img
              src="/images/bestsellers/banner-2.jpg"
              alt="Shopping offers"
            />
          </div>

        </div>

      </div>

    </section>
  );
}

export default Bestseller;
