import React, { useState, useEffect } from "react";
import axios from "axios";

// const collections = [
//   { id: 1, title: "CLOTHING AND ACCESSORIES", count: "10 products", image: "/images/mostview/mostview-1.avif", slug: "clothing-and-accessories", },
//   { id: 2, title: "COMPUTERS AND PRINTERS", count: "10 products", image: "/images/collection/col-2.jpg", slug: "computers-and-printers", },
//   { id: 3, title: "FOOD AND GIFT BASKETS", count: "9 products", image: "/images/collection/col-5.jpg", slug: "food-and-gift-baskets", },
//   { id: 4, title: "FURNITURE", count: "10 products", image: "/images/deals/deal-3.avif", slug: "furniture", },
//   { id: 5, title: "GIFT CARDS AND TICKETS", count: "10 products", image: "/images/collection/col-6.jpg", slug: "gift-cards-and-tickets", },
//   { id: 6, title: "GOODS FOR CHILDREN", count: "10 products", image: "images/deals/deal-1.avif", slug: "goods-for-children", },
//   { id: 7, title: "HEALTH AND BEAUTY", count: "9 products", image: "/images/bestsellers/best-1.jpg", slug: "health-and-beauty", },
//   { id: 8, title: "HOME AND DECOR", count: "10 products", image: "/images/collection/col-8.jpg", slug: "home-and-decor", },
//   { id: 9, title: "JEWELRY", count: "10 products", image: "/images/collection/col-9.jpg", slug: "jewelry", },
//   { id: 10, title: "OFFICE PRODUCTS", count: "9 products", image: "/images/collection/col-10.jpg", slug: "office-products", },
//   { id: 11, title: "PET SUPPLIES", count: "9 products", image: "/images/collection/col-11.jpg", slug: "pet-supplies", },
//   { id: 12, title: "SALE", count: "10 products", image: "/images/collection/col-12.jpg", slug: "sale", },
//   { id: 13, title: "SPORT AND FITNESS", count: "10 products", image: "/images/collection/col-13.jpg", slug: "sport-and-fitness", },
// ];

function Collection({ onSelectCollection }) {
  const [hoveredId, setHoveredId] = useState(null);
  const [screenWidth, setScreenWidth] = useState(
    typeof window !== "undefined" ? window.innerWidth : 1460
  );

  const [collections, setCollections] = useState([]);

  const API = "http://localhost:3000/all-cat"

  useEffect(() => {
    async function getData() {
      const response = await axios.get(API)
      if (response.status == 200) {
        setCollections(response.data.categories);
      } else {
        console.log();
      }
    }
    getData();
  }, []);

  useEffect(() => {
    const handleResize = () => setScreenWidth(window.innerWidth);
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  const isMobile = screenWidth <= 576;
  const isTablet = screenWidth <= 992;

  const handleClick = (e, item) => {
    if (onSelectCollection) {
      e.preventDefault();
      onSelectCollection(item);
    }
  };

  const styles = {
    section: {
      width: "100%",
      padding: "36px 0 70px",
      backgroundColor: "#ffffff",
      fontFamily: "'Montserrat', sans-serif",
      color: "#111111",
    },
    container: {
      width: isMobile ? "calc(100% - 24px)" : "calc(100% - 40px)",
      maxWidth: "1460px",
      margin: "0 auto",
    },
    headingWrap: {
      textAlign: "center",
      marginBottom: "34px",
    },
    heading: {
      margin: 0,
      fontSize: "18px",
      fontWeight: 700,
      letterSpacing: "1px",
      textTransform: "uppercase",
      color: "#111111",
    },
    grid: {
      display: "grid",
      gridTemplateColumns: isTablet
        ? "repeat(2, minmax(0, 1fr))"
        : "repeat(4, minmax(0, 1fr))",
      columnGap: isMobile ? "14px" : isTablet ? "22px" : "30px",
      rowGap: isMobile ? "24px" : isTablet ? "32px" : "42px",
    },
    card: {
      display: "block",
      textDecoration: "none",
      color: "inherit",
    },
    imgBox: {
      width: "100%",
      aspectRatio: "1 / 1",
      backgroundColor: "#f5f5f5",
      overflow: "hidden",
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
    },
    info: {
      paddingTop: "14px",
    },
    count: {
      margin: 0,
      fontSize: "12px",
      fontWeight: 400,
      color: "#777777",
    },
  };

  return (
    <section style={styles.section}>
      <div style={styles.container}>
        <div style={styles.headingWrap}>
          <h1 style={styles.heading}>collections</h1>
        </div>

        <div style={styles.grid}>
          {collections.map((item) => {
            const isHovered = hoveredId === item._id;

            return (
              <a
                key={item._id}
                href={`/collections/${item.description}`}
                style={styles.card}
                onMouseEnter={() => setHoveredId(item._id)}
                onMouseLeave={() => setHoveredId(null)}
                onClick={(e) => handleClick(e, item)}
              >
                <div style={styles.imgBox}>
                  <img
                    src={item.img}
                    alt={item.categoryname}
                    loading="lazy"
                    style={{
                      width: "100%",
                      height: "100%",
                      objectFit: "cover",
                      display: "block",
                      transition: "transform 0.35s ease",
                      transform: isHovered ? "scale(1.04)" : "scale(1)",
                    }}
                  />
                </div>
                <div style={styles.info}>
                  <h2
                    style={{
                      margin: "0 0 5px",
                      fontSize: isMobile ? "12px" : "13px",
                      fontWeight: 700,
                      letterSpacing: "0.4px",
                      textTransform: "uppercase",
                      color: isHovered ? "#70baf0" : "#111111",
                      transition: "color 0.2s ease",
                    }}
                  >
                    {item.categoryname}
                  </h2>
                  <p style={{ margin: 0, fontSize: "12px", color: "#777" }}>
                    10 products
                  </p>
                </div>
              </a>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export default Collection;