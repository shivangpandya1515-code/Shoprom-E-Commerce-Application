import { useState, useEffect, useRef } from "react";
import {
  FaUser,
  FaHeart,
  FaShoppingCart,
  FaChevronDown
} from "react-icons/fa";

import "./ui/Header.css";

const NAV_LINKS = [
  "Home",
  "Collection",
  "Catalog",
  "Sale",
  "Blog",
  "About Us"
];

const CURRENCIES = ["USD", "EUR", "GBP", "INR"];

function Header({ cartCount = 0 }) {
  const [active, setActive] = useState("Home");
  const [currency, setCurrency] = useState("USD");
  const [query, setQuery] = useState("");
  const [headerHeight, setHeaderHeight] = useState(0);

  const headerRef = useRef(null);

  useEffect(() => {
    const updateHeight = () => {
      if (headerRef.current) {
        setHeaderHeight(headerRef.current.offsetHeight);
      }
    };

    updateHeight();
    window.addEventListener("resize", updateHeight);

    return () => {
      window.removeEventListener("resize", updateHeight);
    };
  }, []);

  const handleSearch = (e) => {
    e.preventDefault();
    console.log("Search:", query);
  };

  return (
    <>
      <header className="site-header" ref={headerRef}>

        {/* TOP BAR */}

        <div className="header-top">
          <div className="header-top-inner">

            <div className="top-left">
              ORDER ONLINE OR CALL US (1800) 000 8808
            </div>

            <div className="top-right">

              <a
                href="/account"
                className="top-link"
                aria-label="My Account"
              >
                <FaUser />
              </a>

              <a href="/wishlist" className="top-link wishlist-link">
                <FaHeart />
                <span>WISHLIST</span>
              </a>

              <div className="currency-wrapper">
                <select
                  value={currency}
                  onChange={(e) => setCurrency(e.target.value)}
                  aria-label="Select currency"
                >
                  {CURRENCIES.map((item) => (
                    <option key={item} value={item}>
                      {item}
                    </option>
                  ))}
                </select>

                <FaChevronDown className="currency-icon" />
              </div>

            </div>

          </div>
        </div>


        {/* LOGO + SEARCH + CART */}

        <div className="header-middle">

          <div className="header-middle-inner">

            {/* LOGO */}

            <a href="/" className="logo" aria-label="Home">
              <span className="logo-ring"></span>
            </a>


            {/* SEARCH */}

            <form
              className="search-form"
              onSubmit={handleSearch}
            >

              <input
                type="search"
                placeholder="Search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                aria-label="Search products"
              />

              <button type="submit">
                SEARCH
              </button>

            </form>


            {/* CART */}

            <a href="/cart" className="cart-link">

              <FaShoppingCart />

              <strong>MY CART:</strong>

              <span>{cartCount} item(s)</span>

            </a>

          </div>

        </div>


        {/* NAVIGATION */}

        <div className="header-navigation">

          <nav className="main-nav">

            {NAV_LINKS.map((item) => (

              <a
                key={item}
                href={`/${item.toLowerCase().replace(/\s+/g, "-")}`}
                className={
                  `main-nav-link ${
                    active === item ? "active" : ""
                  }`
                }
                onClick={() => setActive(item)}
              >
                {item}
              </a>

            ))}

          </nav>

        </div>

      </header>

      {/* Prevents page content from sitting under the fixed header */}
      <div
        className="header-spacer"
        style={{ height: `${headerHeight}px` }}
        aria-hidden="true"
      />
    </>
  );
}

export default Header;