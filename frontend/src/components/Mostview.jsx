
import React, { useRef, useState } from "react";
import "./ui/Mostview.css";

import {
  FaChevronLeft,
  FaChevronRight,
  FaHeart,
  FaSearchPlus,
  FaShoppingCart
} from "react-icons/fa";

function Mostview() {

  const slider = useRef(null);
  const [wishlist, setWishlist] = useState([]);

  const products = [
    {
      id: 1,
      name: "Jack Wolfskin Men's Gecko Fleece Pullover",
      price: "$46.00",
      image: "/images/mostview/mostview-1.avif"
    },
    {
      id: 2,
      name: "Golden State Fruit California Fruit Gift Box",
      price: "$45.00 – $51.00",
      variant: true,
      image: "/images/mostview/mostview-2.avif"
    },
    {
      id: 3,
      name: "Douwe Egberts Excellent Aroma Whole Beans Coffee",
      price: "$31.00",
      image: "/images/mostview/mostview-3.avif"
    },
    {
      id: 4,
      name: "Cressi Pro Light Open Heel Diving Fin",
      price: "$55.00",
      oldPrice: "$65.00",
      image: "/images/mostview/mostview-4.avif"
    },
    {
      id: 5,
      name: "Premium Fleece Winter Pullover",
      price: "$49.00",
      image: "/images/mostview/mostview-1.avif"
    },
    {
      id: 6,
      name: "Fresh California Orange Gift Box",
      price: "$39.00 – $45.00",
      variant: true,
      image: "/images/mostview/mostview-2.avif"
    },
    {
      id: 7,
      name: "Premium Aroma Coffee Beans",
      price: "$29.00",
      image: "/images/mostview/mostview-3.avif"
    },
    {
      id: 8,
      name: "Professional Diving Swimming Fins",
      price: "$59.00",
      oldPrice: "$69.00",
      image: "/images/mostview/mostview-4.avif"
    }
  ];

  const moveLeft = () => {
    slider.current.scrollBy({
      left: -slider.current.clientWidth * 0.8,
      behavior: "smooth"
    });
  };

  const moveRight = () => {
    slider.current.scrollBy({
      left: slider.current.clientWidth * 0.8,
      behavior: "smooth"
    });
  };

  const toggleWishlist = (id) => {
    if (wishlist.includes(id)) {
      setWishlist(wishlist.filter(item => item !== id));
    } else {
      setWishlist([...wishlist, id]);
    }
  };

  return (
    <section className="mostview-section">

      <div className="container-fluid">

        <div className="mostview-heading">
          <h2>MOST-VIEWED ITEMS</h2>
        </div>

        <div className="mostview-slider-wrapper">

          <button
            type="button"
            className="mostview-arrow mostview-left"
            onClick={moveLeft}
          >
            <FaChevronLeft />
          </button>

          <div className="mostview-products" ref={slider}>

            {products.map((product) => (

              <div className="mostview-card" key={product.id}>

                <div className="mostview-image">
                  <img
                    src={product.image}
                    alt={product.name}
                  />
                </div>

                <div className="mostview-info">

                  <h5>{product.name}</h5>

                  <div className="mostview-price">

                    {product.oldPrice && (
                      <del>{product.oldPrice}</del>
                    )}

                    <span>{product.price}</span>

                  </div>

                  <div className="mostview-actions">

                    {product.variant && (
                      <button
                        type="button"
                        className="mostview-variant"
                      >
                        <FaShoppingCart />
                        Choose variant
                      </button>
                    )}

                    <div className="mostview-icons">

                      <button
                        type="button"
                        onClick={() => toggleWishlist(product.id)}
                        className={
                          wishlist.includes(product.id) ? "active" : ""
                        }
                        aria-label="Add to wishlist"
                      >
                        <FaHeart />
                      </button>

                      <button
                        type="button"
                        aria-label="Quick view"
                      >
                        <FaSearchPlus />
                      </button>

                    </div>

                  </div>

                </div>

              </div>

            ))}

          </div>

          <button
            type="button"
            className="mostview-arrow mostview-right"
            onClick={moveRight}
          >
            <FaChevronRight />
          </button>

        </div>

      </div>

    </section>
  );
}

export default Mostview;
