import React, { useState, useEffect, useMemo } from "react";
import { FaTh, FaList } from "react-icons/fa";

const COLLECTIONS_LIST = [
  "All Products",
  "Clothing and Accessories",
  "Computers and Printers",
  "Food and Gift Baskets",
  "Furniture",
  "Gift Cards and Tickets",
  "Goods for Children",
  "Health and Beauty",
  "Home and Decor",
  "Jewelry",
  "Office Products",
  "Pet Supplies",
  "Sale",
  "Sport and Fitness",
];

const SIZES = ["L", "XL", "XXL"];

const COLORS = [
  { name: "Black", hex: "#111111" },
  { name: "Red", hex: "#c62828" },
  { name: "Green", hex: "#2e7d32" },
  { name: "Cream", hex: "#e6d8c5" },
  { name: "Blue", hex: "#3f51b5" },
];

const CATALOG_PRODUCTS = [
  {
    id: 1,
    title: "Jack Wolfskin Men's Gecko Fleece Pullover",
    collection: "Clothing and Accessories",
    priceText: "$46.00",
    oldPriceText: null,
    sortPrice: 46,
    sizes: ["L", "XL", "XXL"],
    color: "#111111",
    image: "/images/mostview/mostview-1.avif",
  },
  {
    id: 2,
    title: "Golden State Fruit California Fruit Gift Box",
    collection: "Food and Gift Baskets",
    priceText: "$45.00 – $51.00",
    oldPriceText: null,
    sortPrice: 45,
    sizes: ["L", "XL"],
    color: "#c62828",
    image: "/images/mostview/mostview-2.avif",
  },
  {
    id: 3,
    title: "Douwe Egberts Excellent Aroma Whole Beans Coffee",
    collection: "Food and Gift Baskets",
    priceText: "$31.00",
    oldPriceText: null,
    sortPrice: 31,
    sizes: ["L"],
    color: "#2e7d32",
    image: "/images/mostview/mostview-3.avif",
  },
  {
    id: 4,
    title: "Cressi Pro Light Open Heel Diving Fin",
    collection: "Sport and Fitness",
    priceText: "$55.00",
    oldPriceText: "$65.00",
    sortPrice: 55,
    sizes: ["L", "XL", "XXL"],
    color: "#111111",
    image: "/images/mostview/mostview-4.avif",
  },
  {
    id: 5,
    title: "Chef'n Buttercup Butter Maker",
    collection: "Home and Decor",
    priceText: "$12.00 – $14.00",
    oldPriceText: null,
    sortPrice: 12,
    sizes: ["L", "XL"],
    color: "#e6d8c5",
    image: "/images/catalog/prod-5.avif",
  },
  {
    id: 6,
    title: "Celtic Cross iPhone 6 Case Eco Friendly Bamboo ...",
    collection: "Computers and Printers",
    priceText: "$22.00",
    oldPriceText: null,
    sortPrice: 22,
    sizes: ["L", "XL", "XXL"],
    color: "#e6d8c5",
    image: "/images/catalog/prod-6.avif",
  },
  {
    id: 7,
    title: "Canon PowerShot ELPH 340 HS 16MP Digital Camera...",
    collection: "Computers and Printers",
    priceText: "$165.00 – $180.00",
    oldPriceText: null,
    sortPrice: 165,
    sizes: ["L", "XXL"],
    color: "#111111",
    image: "/images/catalog/prod-7.avif",
  },
  {
    id: 8,
    title: "Burt's Bees Baby Bee Getting Started Gift Set",
    collection: "Health and Beauty",
    priceText: "$12.00",
    oldPriceText: null,
    sortPrice: 12,
    sizes: ["L", "XL"],
    color: "#e6d8c5",
    image: "/images/catalog/prod-8.avif",
  },
  {
    id: 9,
    title: "Anne Klein Women's Cap Sleeve Asymmetrical Neck...",
    collection: "Clothing and Accessories",
    priceText: "$129.00",
    oldPriceText: null,
    sortPrice: 129,
    sizes: ["L", "XL", "XXL"],
    color: "#e6d8c5",
    image: "/images/catalog/prod-9.avif",
  },
  {
    id: 10,
    title: "Air Jordan Baby Infant 3Pcs Bodysuit & Cap Set",
    collection: "Goods for Children",
    priceText: "$40.00",
    oldPriceText: "$219.00",
    sortPrice: 40,
    sizes: ["L", "XL"],
    color: "#111111",
    image: "/images/catalog/prod-10.avif",
  },
  {
    id: 11,
    title: "1 Pair Mens Silver Oval Wedding Cufflinks",
    collection: "Jewelry",
    priceText: "$7.00",
    oldPriceText: null,
    sortPrice: 7,
    sizes: ["L", "XXL"],
    color: "#3f51b5",
    image: "https://theme683-wholesale-store.myshopify.com/cdn/shop/products/1_pair_mens_silver_oval_wedding_cufflinks_groom_best_man_usher_page_boy_cuff_link_gift_1_377x377_crop_top.png?v=1557401645",
  },
  {
    id: 12,
    title: "5 Piece 5.5 9.75 Inches Nesting Prep Bowls",
    collection: "Home and Decor",
    priceText: "$10.00",
    oldPriceText: "$185.00",
    sortPrice: 10,
    sizes: ["L", "XL", "XXL"],
    color: "#e6d8c5",
    image: "https://theme683-wholesale-store.myshopify.com/cdn/shop/products/5_piece_5_5_9_75_inches_nesting_mixing_bowl_set_2_377x377_crop_top.png?v=1557401632",
  },
];

const SIDEBAR_FEATURED_PRODUCTS = [
  {
    id: "side-1",
    title: "Air Jordan Baby Infant 3Pcs...",
    priceText: "$40.00",
    oldPriceText: "$219.00",
    image: "/images/sale/sale-1.jpg",
    productId: 10,
  },
  {
    id: "side-2",
    title: "1 Pair Mens Silver Oval Wed...",
    priceText: "$7.00",
    oldPriceText: null,
    image: "/images/sale/sale-2.jpg",
    productId: 11,
  },
  {
    id: "side-3",
    title: "5 Piece 5.5 9.75 Inches Nes...",
    priceText: "$10.00",
    oldPriceText: "$185.00",
    image: "/images/sale/sale-3.jpg",
    productId: 12,
  },
];

function Catalog({
  initialHeading = "CATALOG",
  onSelectProduct,
}) {
  const [selectedCategory, setSelectedCategory] = useState(
    initialHeading === "COLLECTIONS" ? "All Products" : "All Products"
  );
  const [pageTitle, setPageTitle] = useState(
    initialHeading ? initialHeading.toUpperCase() : "CLOTHING AND ACCESSORIES"
  );
  const [selectedSize, setSelectedSize] = useState(null);
  const [selectedColor, setSelectedColor] = useState(null);
  const [sortBy, setSortBy] = useState("featured");
  const [viewMode, setViewMode] = useState("grid");
  const [perPage, setPerPage] = useState(9);
  const [currentPage, setCurrentPage] = useState(1);
  const [hoveredCard, setHoveredCard] = useState(null);
  const [selectedModalProduct, setSelectedModalProduct] = useState(null);
  const [screenWidth, setScreenWidth] = useState(
    typeof window !== "undefined" ? window.innerWidth : 1460
  );

  useEffect(() => {
    const handleResize = () => setScreenWidth(window.innerWidth);
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  const isTablet = screenWidth <= 992;
  const isMobile = screenWidth <= 640;

  const filteredProducts = useMemo(() => {
    let list = [...CATALOG_PRODUCTS];

    if (selectedCategory !== "All Products") {
      const catMatches = list.filter(
        (item) => item.collection.toLowerCase() === selectedCategory.toLowerCase()
      );
      if (catMatches.length > 0) {
        list = catMatches;
      }
    }

    if (selectedSize) {
      const sizeMatches = list.filter((item) => item.sizes.includes(selectedSize));
      if (sizeMatches.length > 0) {
        list = sizeMatches;
      }
    }

    if (selectedColor) {
      const colorMatches = list.filter(
        (item) => item.color.toLowerCase() === selectedColor.toLowerCase()
      );
      if (colorMatches.length > 0) {
        list = colorMatches;
      }
    }

    if (sortBy === "price-asc") {
      list.sort((a, b) => a.sortPrice - b.sortPrice);
    } else if (sortBy === "price-desc") {
      list.sort((a, b) => b.sortPrice - a.sortPrice);
    } else if (sortBy === "name-asc") {
      list.sort((a, b) => a.title.localeCompare(b.title));
    }

    return list;
  }, [selectedCategory, selectedSize, selectedColor, sortBy]);

  const totalProductsCount =
    selectedCategory === "All Products" && !selectedSize && !selectedColor
      ? 10
      : filteredProducts.length;

  const effectivePerPage = perPage === "all" ? Math.max(filteredProducts.length, 1) : Number(perPage);
  const totalPages = Math.max(1, Math.ceil(filteredProducts.length / effectivePerPage));
  const safePage = Math.min(currentPage, totalPages);

  const startIndex = (safePage - 1) * effectivePerPage;
  const visibleProducts = filteredProducts.slice(
    startIndex,
    startIndex + effectivePerPage
  );

  const displayStart = visibleProducts.length > 0 ? startIndex + 1 : 0;
  const displayEnd =
    visibleProducts.length > 0
      ? Math.min(startIndex + visibleProducts.length, totalProductsCount)
      : 0;

  const handleCategorySelect = (cat) => {
    setSelectedCategory(cat);
    setPageTitle(cat === "All Products" ? "CLOTHING AND ACCESSORIES" : cat.toUpperCase());
    setCurrentPage(1);
  };

  const handleSizeToggle = (size) => {
    setSelectedSize((prev) => (prev === size ? null : size));
    setCurrentPage(1);
  };

  const handleColorToggle = (hex) => {
    setSelectedColor((prev) => (prev === hex ? null : hex));
    setCurrentPage(1);
  };

  const handleOpenProduct = (product) => {
    if (onSelectProduct) {
      onSelectProduct(product);
    } else {
      setSelectedModalProduct(product);
    }
  };

  const styles = {
    section: {
      width: "100%",
      padding: isMobile ? "24px 0 55px" : "34px 0 75px",
      backgroundColor: "#ffffff",
      fontFamily: "'Montserrat', sans-serif",
      color: "#222222",
      boxSizing: "border-box",
    },
    container: {
      width: isMobile ? "calc(100% - 24px)" : "calc(100% - 40px)",
      maxWidth: "1460px",
      margin: "0 auto",
      display: "grid",
      gridTemplateColumns: isTablet
        ? "minmax(0, 1fr)"
        : "255px minmax(0, 1fr)",
      columnGap: "36px",
      rowGap: "36px",
      alignItems: "start",
    },
    sidebar: {
      width: "100%",
      display: "flex",
      flexDirection: "column",
      gap: "30px",
    },
    sidebarBlock: {
      display: "flex",
      flexDirection: "column",
    },
    sidebarTitle: {
      margin: "0 0 14px",
      fontSize: "12px",
      fontWeight: 700,
      letterSpacing: "0.8px",
      textTransform: "uppercase",
      color: "#111111",
    },
    sidebarList: {
      listStyle: "none",
      margin: 0,
      padding: 0,
      display: "flex",
      flexDirection: "column",
      gap: "9px",
    },
    sizeRow: {
      display: "flex",
      alignItems: "center",
      gap: "8px",
    },
    colorRow: {
      display: "flex",
      alignItems: "center",
      gap: "7px",
      flexWrap: "wrap",
    },
    promoBox: {
      width: "100%",
      backgroundColor: "#f3f3f3",
      overflow: "hidden",
      textAlign: "center",
      paddingTop: "20px",
    },
    promoHeading: {
      margin: "0 14px 4px",
      fontSize: "15px",
      fontWeight: 500,
      letterSpacing: "0.5px",
      color: "#222222",
      lineHeight: 1.25,
      textTransform: "uppercase",
    },
    promoSubheading: {
      margin: "0 14px 12px",
      fontSize: "10px",
      fontWeight: 500,
      letterSpacing: "0.6px",
      color: "#444444",
      textTransform: "uppercase",
    },
    promoImgWrap: {
      width: "100%",
      height: "215px",
      backgroundColor: "#ececec",
      overflow: "hidden",
    },
    sidebarProductRow: {
      display: "flex",
      alignItems: "center",
      gap: "12px",
      paddingBottom: "14px",
      borderBottom: "1px solid #f4f4f4",
    },
    sidebarThumbBox: {
      width: "74px",
      height: "74px",
      flexShrink: 0,
      backgroundColor: "#f7f7f7",
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      overflow: "hidden",
    },
    mainColumn: {
      width: "100%",
      minWidth: 0,
    },
    mainHeadingWrap: {
      textAlign: "center",
      marginBottom: "28px",
    },
    mainHeading: {
      margin: 0,
      fontSize: isMobile ? "15px" : "17px",
      fontWeight: 700,
      letterSpacing: "1px",
      textTransform: "uppercase",
      color: "#111111",
    },
    toolbar: {
      display: "flex",
      alignItems: "center",
      justifyContent: "space-between",
      flexWrap: "wrap",
      gap: "14px",
      marginBottom: "22px",
      fontSize: "12px",
      color: "#555555",
    },
    toolbarLeft: {
      display: "flex",
      alignItems: "center",
      gap: "18px",
      flexWrap: "wrap",
    },
    viewButtons: {
      display: "flex",
      alignItems: "center",
      gap: "8px",
    },
    toolbarRight: {
      display: "flex",
      alignItems: "center",
      gap: "16px",
      fontSize: "11px",
      color: "#777777",
    },
    selectInput: {
      height: "32px",
      padding: "0 10px",
      border: "1px solid #e2e2e2",
      borderRadius: "2px",
      backgroundColor: "#ffffff",
      fontFamily: "'Montserrat', sans-serif",
      fontSize: "11px",
      color: "#333333",
      cursor: "pointer",
      outline: "none",
    },
    gridLayout: {
      display: "grid",
      gridTemplateColumns: isMobile
        ? "repeat(1, minmax(0, 1fr))"
        : isTablet
        ? "repeat(2, minmax(0, 1fr))"
        : "repeat(3, minmax(0, 1fr))",
      columnGap: "26px",
      rowGap: "36px",
    },
    listLayout: {
      display: "flex",
      flexDirection: "column",
      gap: "20px",
    },
    paginationBar: {
      marginTop: "38px",
      padding: "14px 18px",
      border: "1px solid #eeeeee",
      backgroundColor: "#ffffff",
      display: "flex",
      alignItems: "center",
      justifyContent: "space-between",
      flexWrap: "wrap",
      gap: "12px",
      fontSize: "11px",
      color: "#333333",
    },
    paginationControls: {
      display: "flex",
      alignItems: "center",
      gap: "10px",
    },
    modalBackdrop: {
      position: "fixed",
      inset: 0,
      backgroundColor: "rgba(0, 0, 0, 0.5)",
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      zIndex: 2000,
      padding: "16px",
    },
    modalCard: {
      width: "100%",
      maxWidth: "460px",
      backgroundColor: "#ffffff",
      padding: "24px",
      borderRadius: "4px",
      boxShadow: "0 10px 30px rgba(0, 0, 0, 0.2)",
      position: "relative",
    },
  };

  return (
    <section style={styles.section}>
      <div style={styles.container}>
        {/* LEFT SIDEBAR */}
        <aside style={styles.sidebar}>
          {/* COLLECTIONS */}
          <div style={styles.sidebarBlock}>
            <h3 style={styles.sidebarTitle}>COLLECTIONS</h3>
            <ul style={styles.sidebarList}>
              {COLLECTIONS_LIST.filter((c) => c !== "All Products").map(
                (category) => {
                  const isActive = selectedCategory === category;
                  return (
                    <li key={category}>
                      <button
                        type="button"
                        onClick={() => handleCategorySelect(category)}
                        style={{
                          background: "none",
                          border: "none",
                          padding: 0,
                          fontFamily: "'Montserrat', sans-serif",
                          fontSize: "11.5px",
                          fontWeight: isActive ? 600 : 400,
                          color: isActive ? "#70baf0" : "#555555",
                          cursor: "pointer",
                          textAlign: "left",
                        }}
                      >
                        {category}
                      </button>
                    </li>
                  );
                }
              )}
            </ul>
          </div>

          {/* SIZE */}
          <div style={styles.sidebarBlock}>
            <h3 style={styles.sidebarTitle}>SIZE</h3>
            <div style={styles.sizeRow}>
              {SIZES.map((size) => {
                const active = selectedSize === size;
                return (
                  <button
                    key={size}
                    type="button"
                    onClick={() => handleSizeToggle(size)}
                    style={{
                      minWidth: "30px",
                      height: "26px",
                      padding: "0 7px",
                      border: active
                        ? "1px solid #70baf0"
                        : "1px solid #e0e0e0",
                      backgroundColor: active ? "#70baf0" : "#ffffff",
                      color: active ? "#ffffff" : "#555555",
                      fontFamily: "'Montserrat', sans-serif",
                      fontSize: "10.5px",
                      fontWeight: 500,
                      cursor: "pointer",
                    }}
                  >
                    {size}
                  </button>
                );
              })}
            </div>
          </div>

          {/* COLOR */}
          <div style={styles.sidebarBlock}>
            <h3 style={styles.sidebarTitle}>COLOR</h3>
            <div style={styles.colorRow}>
              {COLORS.map((c) => {
                const active = selectedColor === c.hex;
                return (
                  <button
                    key={c.name}
                    type="button"
                    aria-label={c.name}
                    title={c.name}
                    onClick={() => handleColorToggle(c.hex)}
                    style={{
                      width: "18px",
                      height: "18px",
                      padding: 0,
                      backgroundColor: c.hex,
                      border: active ? "2px solid #70baf0" : "1px solid #dddddd",
                      outline: active ? "2px solid #ffffff" : "none",
                      outlineOffset: "-3px",
                      cursor: "pointer",
                    }}
                  />
                );
              })}
            </div>
          </div>

          {/* PROMO BANNER */}
          <div style={styles.promoBox}>
            <div style={styles.promoHeading}>NEW COLLECTION</div>
            <div style={styles.promoSubheading}>OF FASHION CLOTHES</div>
            <div style={styles.promoImgWrap}>
              <img
                src="/images/catalog/promo-heels.jpg"
                alt="New collection of fashion clothes"
                loading="lazy"
                style={{
                  width: "100%",
                  height: "100%",
                  objectFit: "cover",
                  display: "block",
                }}
              />
            </div>
          </div>

          {/* SIDEBAR PRODUCTS */}
          <div style={styles.sidebarBlock}>
            <h3 style={styles.sidebarTitle}>PRODUCTS</h3>
            <div style={{ display: "flex", flexDirection: "column", gap: "14px" }}>
              {SIDEBAR_FEATURED_PRODUCTS.map((item) => {
                const linkedProduct =
                  CATALOG_PRODUCTS.find((p) => p.id === item.productId) ||
                  item;
                return (
                  <div key={item.id} style={styles.sidebarProductRow}>
                    <div style={styles.sidebarThumbBox}>
                      <img
                        src={item.image}
                        alt={item.title}
                        loading="lazy"
                        style={{
                          maxWidth: "100%",
                          maxHeight: "100%",
                          objectFit: "contain",
                          display: "block",
                        }}
                      />
                    </div>
                    <div style={{ minWidth: 0, flex: 1 }}>
                      <div
                        style={{
                          fontSize: "11px",
                          color: "#555555",
                          marginBottom: "4px",
                          whiteSpace: "nowrap",
                          overflow: "hidden",
                          textOverflow: "ellipsis",
                        }}
                      >
                        {item.title}
                      </div>
                      <div
                        style={{
                          display: "flex",
                          alignItems: "center",
                          gap: "6px",
                          fontSize: "11px",
                          marginBottom: "7px",
                        }}
                      >
                        <span style={{ fontWeight: 600, color: "#333333" }}>
                          {item.priceText}
                        </span>
                        {item.oldPriceText && (
                          <span
                            style={{
                              color: "#999999",
                              textDecoration: "line-through",
                            }}
                          >
                            {item.oldPriceText}
                          </span>
                        )}
                      </div>
                      <button
                        type="button"
                        onClick={() => handleOpenProduct(linkedProduct)}
                        style={{
                          padding: "4px 10px",
                          border: "none",
                          borderRadius: "2px",
                          backgroundColor: "#70baf0",
                          color: "#ffffff",
                          fontFamily: "'Montserrat', sans-serif",
                          fontSize: "9.5px",
                          fontWeight: 700,
                          letterSpacing: "0.6px",
                          textTransform: "uppercase",
                          cursor: "pointer",
                        }}
                      >
                        VIEW
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </aside>

        {/* RIGHT MAIN CATALOG AREA */}
        <div style={styles.mainColumn}>
          <div style={styles.mainHeadingWrap}>
            <h1 style={styles.mainHeading}>{pageTitle}</h1>
          </div>

          {/* TOOLBAR */}
          <div style={styles.toolbar}>
            <div style={styles.toolbarLeft}>
              <div style={styles.viewButtons}>
                <button
                  type="button"
                  aria-label="Grid view"
                  onClick={() => setViewMode("grid")}
                  style={{
                    width: "26px",
                    height: "26px",
                    display: "inline-flex",
                    alignItems: "center",
                    justifyContent: "center",
                    border: "none",
                    borderRadius: "2px",
                    backgroundColor:
                      viewMode === "grid" ? "#111111" : "transparent",
                    color: viewMode === "grid" ? "#ffffff" : "#444444",
                    cursor: "pointer",
                    fontSize: "11px",
                  }}
                >
                  <FaTh />
                </button>
                <button
                  type="button"
                  aria-label="List view"
                  onClick={() => setViewMode("list")}
                  style={{
                    width: "26px",
                    height: "26px",
                    display: "inline-flex",
                    alignItems: "center",
                    justifyContent: "center",
                    border: "none",
                    borderRadius: "2px",
                    backgroundColor:
                      viewMode === "list" ? "#111111" : "transparent",
                    color: viewMode === "list" ? "#ffffff" : "#444444",
                    cursor: "pointer",
                    fontSize: "11px",
                  }}
                >
                  <FaList />
                </button>
              </div>

              <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
                <span style={{ fontSize: "11.5px", color: "#777777" }}>
                  Sort by:
                </span>
                <select
                  aria-label="Sort products"
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value)}
                  style={styles.selectInput}
                >
                  <option value="featured">Featured</option>
                  <option value="price-asc">Price: Low to High</option>
                  <option value="price-desc">Price: High to Low</option>
                  <option value="name-asc">Alphabetically, A–Z</option>
                </select>
              </div>
            </div>

            <div style={styles.toolbarRight}>
              <span>{totalProductsCount} items</span>
              <div style={{ display: "flex", alignItems: "center", gap: "7px" }}>
                <span>Show:</span>
                <select
                  aria-label="Items per page"
                  value={perPage}
                  onChange={(e) => {
                    const val = e.target.value;
                    setPerPage(val === "all" ? "all" : Number(val));
                    setCurrentPage(1);
                  }}
                  style={styles.selectInput}
                >
                  <option value={9}>9</option>
                  <option value={12}>12</option>
                  <option value="all">All</option>
                </select>
              </div>
            </div>
          </div>

          {/* PRODUCTS GRID / LIST */}
          <div style={viewMode === "grid" ? styles.gridLayout : styles.listLayout}>
            {visibleProducts.map((product) => {
              const isHovered = hoveredCard === product.id;
              const isList = viewMode === "list";

              return (
                <div
                  key={product.id}
                  onClick={() => handleOpenProduct(product)}
                  onMouseEnter={() => setHoveredCard(product.id)}
                  onMouseLeave={() => setHoveredCard(null)}
                  style={{
                    cursor: "pointer",
                    display: isList ? "flex" : "block",
                    alignItems: isList ? "center" : "stretch",
                    gap: isList ? "22px" : 0,
                  }}
                >
                  <div
                    style={{
                      width: isList ? "165px" : "100%",
                      height: isList ? "165px" : "290px",
                      flexShrink: 0,
                      backgroundColor: "#f5f5f5",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      padding: "20px",
                      overflow: "hidden",
                      boxSizing: "border-box",
                    }}
                  >
                    <img
                      src={product.image}
                      alt={product.title}
                      loading="lazy"
                      style={{
                        maxWidth: "100%",
                        maxHeight: "100%",
                        objectFit: "contain",
                        display: "block",
                        transition: "transform 0.3s ease",
                        transform: isHovered ? "scale(1.04)" : "scale(1)",
                      }}
                    />
                  </div>

                  <div style={{ paddingTop: isList ? 0 : "12px", flex: 1 }}>
                    <h2
                      style={{
                        margin: "0 0 6px",
                        fontSize: "12.5px",
                        fontWeight: 400,
                        lineHeight: 1.45,
                        color: isHovered ? "#70baf0" : "#666666",
                        transition: "color 0.2s ease",
                      }}
                    >
                      {product.title}
                    </h2>

                    <div
                      style={{
                        display: "flex",
                        alignItems: "center",
                        gap: "7px",
                        fontSize: "12.5px",
                      }}
                    >
                      {product.oldPriceText && (
                        <span
                          style={{
                            color: "#aaaaaa",
                            textDecoration: "line-through",
                            fontWeight: 400,
                          }}
                        >
                          {product.oldPriceText}
                        </span>
                      )}
                      <span style={{ color: "#333333", fontWeight: 500 }}>
                        {product.priceText}
                      </span>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          {/* PAGINATION */}
          <div style={styles.paginationBar}>
            <div>
              {displayStart} – {displayEnd} product(s) of {totalProductsCount}
            </div>

            <div style={styles.paginationControls}>
              <button
                type="button"
                disabled={safePage <= 1}
                onClick={() => setCurrentPage((p) => Math.max(1, p - 1))}
                style={{
                  background: "none",
                  border: "none",
                  padding: "2px 4px",
                  fontFamily: "'Montserrat', sans-serif",
                  fontSize: "11px",
                  color: safePage <= 1 ? "#bbbbbb" : "#444444",
                  cursor: safePage <= 1 ? "default" : "pointer",
                }}
              >
                ‹ Previous
              </button>

              {Array.from({ length: totalPages }, (_, idx) => idx + 1).map(
                (num) => (
                  <button
                    key={num}
                    type="button"
                    onClick={() => setCurrentPage(num)}
                    style={{
                      background: "none",
                      border: "none",
                      padding: "2px 5px",
                      fontFamily: "'Montserrat', sans-serif",
                      fontSize: "11px",
                      fontWeight: safePage === num ? 700 : 400,
                      color: safePage === num ? "#111111" : "#666666",
                      cursor: "pointer",
                    }}
                  >
                    {num}
                  </button>
                )
              )}

              <button
                type="button"
                disabled={safePage >= totalPages}
                onClick={() =>
                  setCurrentPage((p) => Math.min(totalPages, p + 1))
                }
                style={{
                  background: "none",
                  border: "none",
                  padding: "2px 4px",
                  fontFamily: "'Montserrat', sans-serif",
                  fontSize: "11px",
                  color: safePage >= totalPages ? "#bbbbbb" : "#444444",
                  cursor: safePage >= totalPages ? "default" : "pointer",
                }}
              >
                Next ›
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* QUICK VIEW MODAL WHEN VIEW / PRODUCT IS CLICKED */}
      {selectedModalProduct && (
        <div
          style={styles.modalBackdrop}
          onClick={() => setSelectedModalProduct(null)}
        >
          <div style={styles.modalCard} onClick={(e) => e.stopPropagation()}>
            <button
              type="button"
              onClick={() => setSelectedModalProduct(null)}
              aria-label="Close"
              style={{
                position: "absolute",
                top: "12px",
                right: "14px",
                background: "none",
                border: "none",
                fontSize: "18px",
                cursor: "pointer",
                color: "#555555",
              }}
            >
              ×
            </button>
            <div
              style={{
                height: "200px",
                backgroundColor: "#f5f5f5",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                marginBottom: "16px",
                padding: "16px",
              }}
            >
              <img
                src={selectedModalProduct.image}
                alt={selectedModalProduct.title}
                style={{
                  maxWidth: "100%",
                  maxHeight: "100%",
                  objectFit: "contain",
                }}
              />
            </div>
            <h3 style={{ margin: "0 0 8px", fontSize: "15px", fontWeight: 600 }}>
              {selectedModalProduct.title}
            </h3>
            <div style={{ fontSize: "13px", fontWeight: 600, color: "#222222" }}>
              {selectedModalProduct.priceText}
            </div>
          </div>
        </div>
      )}
    </section>
  );
}

export default Catalog;