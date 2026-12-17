import React, { useState, useEffect, useMemo } from "react";
import { Link, useLocation } from "react-router-dom";
import { FaTh, FaList } from "react-icons/fa";

const COLLECTION_LINKS = [
  { title: "Clothing and Accessories", slug: "clothing-and-accessories" },
  { title: "Computers and Printers", slug: "computers-and-printers" },
  { title: "Food and Gift Baskets", slug: "food-and-gift-baskets" },
  { title: "Furniture", slug: "furniture" },
  { title: "Gift Cards and Tickets", slug: "gift-cards-and-tickets" },
  { title: "Goods for Children", slug: "goods-for-children" },
  { title: "Health and Beauty", slug: "health-and-beauty" },
  { title: "Home and Decor", slug: "home-and-decor" },
  { title: "Jewelry", slug: "jewelry" },
  { title: "Office Products", slug: "office-products" },
];

const SIZES = ["L", "XL", "XXL"];
const COLORS = ["#111111", "#e05252", "#2e9a2e", "#e9dcc9", "#3f51b5"];

const money = (n) => `$${Number(n).toFixed(2)}`;

function Cardlayout({ alldata = [], title = "Products" }) {

 const data = alldata.filter((product) => {
    return product.category?.categoryname === title;
});

console.log("All Products:", alldata);
console.log("Filtered Products:", data);

  const { pathname } = useLocation();
  const slug = pathname.split("/").filter(Boolean).pop() || "";
  const pageTitle = slug.replace(/-/g, " ").toUpperCase();

  const [viewMode, setViewMode] = useState("grid");
  const [sortBy, setSortBy] = useState("featured");
  const [perPage, setPerPage] = useState(9);
  const [page, setPage] = useState(1);
  const [hoveredId, setHoveredId] = useState(null);
  const [size, setSize] = useState(null);
  const [color, setColor] = useState(null);
  const [width, setWidth] = useState(
    typeof window !== "undefined" ? window.innerWidth : 1460
  );

  useEffect(() => {
    const onResize = () => setWidth(window.innerWidth);
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, []);

  // Reset to page 1 when the collection changes
  useEffect(() => {
    setPage(1);
  }, [slug]);

  const isMobile = width <= 640;
  const isTablet = width <= 992;

  const sorted = useMemo(() => {
    const list = [...data];
    if (sortBy === "price-asc") list.sort((a, b) => a.price - b.price);
    if (sortBy === "price-desc") list.sort((a, b) => b.price - a.price);
    if (sortBy === "name-asc") list.sort((a, b) => a.productname.localeCompare(b.productname));
    return list;
  }, [data, sortBy]);

  const total = sorted.length;
  const effectivePerPage = perPage === "all" ? Math.max(total, 1) : perPage;
  const totalPages = Math.max(1, Math.ceil(total / effectivePerPage));
  const safePage = Math.min(page, totalPages);
  const start = (safePage - 1) * effectivePerPage;
  const visible = sorted.slice(start, start + effectivePerPage);
  const showFrom = visible.length ? start + 1 : 0;
  const showTo = visible.length ? start + visible.length : 0;

  const sidebarProducts = data.slice(0, 3);

  const s = {
    section: {
      width: "100%",
      padding: isMobile ? "24px 0 55px" : "34px 0 75px",
      background: "#fff",
      fontFamily: "'Montserrat', sans-serif",
      color: "#222",
      boxSizing: "border-box",
    },
    container: {
      width: isMobile ? "calc(100% - 24px)" : "calc(100% - 40px)",
      maxWidth: "1460px",
      margin: "0 auto",
      display: "grid",
      gridTemplateColumns: isTablet ? "minmax(0, 1fr)" : "255px minmax(0, 1fr)",
      columnGap: "36px",
      rowGap: "36px",
      alignItems: "start",
    },
    sideTitle: {
      margin: "0 0 14px",
      fontSize: "12px",
      fontWeight: 700,
      letterSpacing: "0.8px",
      textTransform: "uppercase",
      color: "#111",
    },
    select: {
      height: "30px",
      padding: "0 8px",
      border: "1px solid #e2e2e2",
      background: "#fff",
      fontFamily: "'Montserrat', sans-serif",
      fontSize: "11px",
      color: "#333",
      cursor: "pointer",
      outline: "none",
    },
    viewBtn: (active) => ({
      width: "26px",
      height: "26px",
      display: "inline-flex",
      alignItems: "center",
      justifyContent: "center",
      border: "none",
      background: active ? "#111" : "transparent",
      color: active ? "#fff" : "#444",
      cursor: "pointer",
      fontSize: "11px",
    }),
    pageBtn: (disabled, bold) => ({
      background: "none",
      border: "none",
      padding: "2px 5px",
      fontFamily: "'Montserrat', sans-serif",
      fontSize: "11px",
      fontWeight: bold ? 700 : 400,
      color: disabled ? "#bbb" : bold ? "#111" : "#555",
      cursor: disabled ? "default" : "pointer",
    }),
  };

  return (
    <section style={s.section}>
      <div style={s.container}>
        {/* ================= SIDEBAR ================= */}
        <aside style={{ display: "flex", flexDirection: "column", gap: "30px" }}>
          <div>
            <h3 style={s.sideTitle}>COLLECTIONS</h3>
            <ul
              style={{
                listStyle: "none",
                margin: 0,
                padding: 0,
                display: "flex",
                flexDirection: "column",
                gap: "9px",
              }}
            >
              {COLLECTION_LINKS.map((c) => (
                <li key={c.slug}>
                  <Link
                    to={`/collections/${c.slug}`}
                    style={{
                      textDecoration: "none",
                      fontSize: "11.5px",
                      fontWeight: c.slug === slug ? 600 : 400,
                      color: c.slug === slug ? "#70baf0" : "#555",
                    }}
                  >
                    {c.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 style={s.sideTitle}>SIZE</h3>
            <div style={{ display: "flex", gap: "8px" }}>
              {SIZES.map((sz) => {
                const active = size === sz;
                return (
                  <button
                    key={sz}
                    type="button"
                    onClick={() => setSize(active ? null : sz)}
                    style={{
                      minWidth: "30px",
                      height: "26px",
                      border: "none",
                      background: active ? "#70baf0" : "#f3f3f3",
                      color: active ? "#fff" : "#555",
                      fontFamily: "'Montserrat', sans-serif",
                      fontSize: "10.5px",
                      cursor: "pointer",
                    }}
                  >
                    {sz}
                  </button>
                );
              })}
            </div>
          </div>

          <div>
            <h3 style={s.sideTitle}>COLOR</h3>
            <div style={{ display: "flex", gap: "7px", flexWrap: "wrap" }}>
              {COLORS.map((hex) => {
                const active = color === hex;
                return (
                  <button
                    key={hex}
                    type="button"
                    aria-label={hex}
                    onClick={() => setColor(active ? null : hex)}
                    style={{
                      width: "19px",
                      height: "19px",
                      padding: 0,
                      border: active ? "2px solid #70baf0" : "none",
                      background: hex,
                      cursor: "pointer",
                    }}
                  />
                );
              })}
            </div>
          </div>

          {/* Promo */}
          <div
            style={{
              background: "#f3f3f3",
              textAlign: "center",
              paddingTop: "20px",
              overflow: "hidden",
            }}
          >
            <div style={{ fontSize: "15px", letterSpacing: "0.5px" }}>NEW COLLECTION</div>
            <div style={{ fontSize: "10px", letterSpacing: "0.6px", marginBottom: "12px" }}>
              OF FASHION CLOTHES
            </div>
            <div style={{ height: "215px", background: "#ececec" }}>
              <img
                src="/images/catalog/promo-heels.jpg"
                alt="New collection of fashion clothes"
                loading="lazy"
                style={{ width: "100%", height: "100%", objectFit: "cover", display: "block" }}
              />
            </div>
          </div>

          {/* Mini products */}
          {sidebarProducts.length > 0 && (
            <div>
              <h3 style={s.sideTitle}>PRODUCTS</h3>
              <div style={{ display: "flex", flexDirection: "column", gap: "14px" }}>
                {sidebarProducts.map((p) => (
                  <div
                    key={p._id}
                    style={{ display: "flex", alignItems: "center", gap: "12px" }}
                  >
                    <div
                      style={{
                        width: "74px",
                        height: "74px",
                        flexShrink: 0,
                        background: "#f7f7f7",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        overflow: "hidden",
                      }}
                    >
                      <img
                        src={p.img}
                        alt={p.productname}
                        loading="lazy"
                        style={{ maxWidth: "100%", maxHeight: "100%", objectFit: "contain" }}
                      />
                    </div>
                    <div style={{ minWidth: 0, flex: 1 }}>
                      <div
                        style={{
                          fontSize: "11px",
                          color: "#555",
                          marginBottom: "4px",
                          whiteSpace: "nowrap",
                          overflow: "hidden",
                          textOverflow: "ellipsis",
                        }}
                      >
                        {p.productname}
                      </div>
                      <div style={{ fontSize: "11px", marginBottom: "7px" }}>
                        <span style={{ fontWeight: 600 }}>{money(p.price)}</span>
                        {p.oldPrice && (
                          <span
                            style={{
                              marginLeft: "6px",
                              color: "#999",
                              textDecoration: "line-through",
                            }}
                          >
                            {money(p.oldPrice)}
                          </span>
                        )}
                      </div>
                      <button
                        type="button"
                        style={{
                          padding: "4px 10px",
                          border: "none",
                          background: "#70baf0",
                          color: "#fff",
                          fontFamily: "'Montserrat', sans-serif",
                          fontSize: "9.5px",
                          fontWeight: 700,
                          letterSpacing: "0.6px",
                          cursor: "pointer",
                        }}
                      >
                        VIEW
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </aside>

        {/* ================= MAIN ================= */}
        <div style={{ minWidth: 0 }}>
          <h1
            style={{
              margin: "0 0 28px",
              textAlign: "center",
              fontSize: isMobile ? "15px" : "17px",
              fontWeight: 700,
              letterSpacing: "1px",
              color: "#111",
            }}
          >
            {pageTitle}
          </h1>

          {/* Toolbar */}
          <div
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              flexWrap: "wrap",
              gap: "14px",
              marginBottom: "22px",
              fontSize: "11px",
              color: "#777",
            }}
          >
            <div style={{ display: "flex", alignItems: "center", gap: "18px", flexWrap: "wrap" }}>
              <div style={{ display: "flex", gap: "6px" }}>
                <button
                  type="button"
                  aria-label="Grid view"
                  onClick={() => setViewMode("grid")}
                  style={s.viewBtn(viewMode === "grid")}
                >
                  <FaTh />
                </button>
                <button
                  type="button"
                  aria-label="List view"
                  onClick={() => setViewMode("list")}
                  style={s.viewBtn(viewMode === "list")}
                >
                  <FaList />
                </button>
              </div>
              <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
                <span>Sort by:</span>
                <select
                  aria-label="Sort products"
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value)}
                  style={s.select}
                >
                  <option value="featured">Featured</option>
                  <option value="price-asc">Price: Low to High</option>
                  <option value="price-desc">Price: High to Low</option>
                  <option value="name-asc">Alphabetically, A–Z</option>
                </select>
              </div>
            </div>

            <div style={{ display: "flex", alignItems: "center", gap: "16px" }}>
              <span>{total} items</span>
              <div style={{ display: "flex", alignItems: "center", gap: "7px" }}>
                <span>Show:</span>
                <select
                  aria-label="Items per page"
                  value={perPage}
                  onChange={(e) => {
                    const v = e.target.value;
                    setPerPage(v === "all" ? "all" : Number(v));
                    setPage(1);
                  }}
                  style={s.select}
                >
                  <option value={9}>9</option>
                  <option value={12}>12</option>
                  <option value="all">All</option>
                </select>
              </div>
            </div>
          </div>

          {/* Products */}
          {visible.length === 0 ? (
            <p style={{ textAlign: "center", fontSize: "13px", color: "#777" }}>
              No products found in this collection.
            </p>
          ) : (
            <div
              style={
                viewMode === "grid"
                  ? {
                      display: "grid",
                      gridTemplateColumns: isMobile
                        ? "repeat(1, minmax(0, 1fr))"
                        : isTablet
                        ? "repeat(2, minmax(0, 1fr))"
                        : "repeat(3, minmax(0, 1fr))",
                      columnGap: "26px",
                      rowGap: "36px",
                    }
                  : { display: "flex", flexDirection: "column", gap: "20px" }
              }
            >
              {visible.map((p) => {
                const hovered = hoveredId === p._id;
                const isList = viewMode === "list";
                return (
                  <div
                    key={p._id}
                    onMouseEnter={() => setHoveredId(p.id)}
                    onMouseLeave={() => setHoveredId(null)}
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
                        background: "#f5f5f5",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        padding: "20px",
                        overflow: "hidden",
                        boxSizing: "border-box",
                      }}
                    >
                      <img
                        src={p.img}
                        alt={p.productname}
                        loading="lazy"
                        style={{
                          maxWidth: "100%",
                          maxHeight: "100%",
                          objectFit: "contain",
                          display: "block",
                          transition: "transform 0.3s ease",
                          transform: hovered ? "scale(1.04)" : "scale(1)",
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
                          color: hovered ? "#70baf0" : "#666",
                          transition: "color 0.2s ease",
                        }}
                      >
                        {p.productname}
                      </h2>
                      {isList && p.description && (
                        <p style={{ margin: "0 0 8px", fontSize: "12px", color: "#888" }}>
                          {p.description}
                        </p>
                      )}
                      <div style={{ fontSize: "12.5px" }}>
                        {p.oldPrice && (
                          <span
                            style={{
                              marginRight: "7px",
                              color: "#aaa",
                              textDecoration: "line-through",
                            }}
                          >
                            {money(p.oldPrice)}
                          </span>
                        )}
                        <span style={{ color: "#333", fontWeight: 500 }}>
                          {money(p.price)}
                        </span>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          )}

          {/* Pagination */}
          <div
            style={{
              marginTop: "38px",
              padding: "14px 18px",
              border: "1px solid #eee",
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              flexWrap: "wrap",
              gap: "12px",
              fontSize: "11px",
              color: "#333",
            }}
          >
            <div>
              {showFrom} – {showTo} product(s) of {total}
            </div>
            <div style={{ display: "flex", alignItems: "center", gap: "6px" }}>
              <button
                type="button"
                disabled={safePage <= 1}
                onClick={() => setPage(safePage - 1)}
                style={s.pageBtn(safePage <= 1, false)}
              >
                ‹ Previous
              </button>
              {Array.from({ length: totalPages }, (_, i) => i + 1).map((n) => (
                <button
                  key={n}
                  type="button"
                  onClick={() => setPage(n)}
                  style={s.pageBtn(false, n === safePage)}
                >
                  {n}
                </button>
              ))}
              <button
                type="button"
                disabled={safePage >= totalPages}
                onClick={() => setPage(safePage + 1)}
                style={s.pageBtn(safePage >= totalPages, false)}
              >
                Next ›
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Cardlayout;