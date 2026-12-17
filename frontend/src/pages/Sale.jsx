// src/pages/Sale.jsx
import React, { useState, useEffect, useMemo } from "react";
import { Link } from "react-router-dom";
import {
    FaTh,
    FaList,
    FaShoppingCart,
    FaHeart,
    FaRegHeart,
    FaSearchPlus,
} from "react-icons/fa";

const ACCENT = "#70baf0";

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
const COLORS = ["#000000", "#e05252", "#2e9a2e", "#e9dcc9", "#3f51b5"];

// price = lowest price, priceMax = highest (only for products with variants)
const SALE_PRODUCTS = [
    {
        id: 1,
        name: "Air Jordan Baby infant 3Pcs sets bodysuit layet...",
        price: 40,
        priceMax: null,
        oldPrice: 219,
        image: "https://theme683-wholesale-store.myshopify.com/cdn/shop/products/air_jordan_baby_infant_3pcs_sets_bodysuit_layette_oneies_1_377x377_crop_top.png?v=1557401622",
    },
    {
        id: 2,
        name: "1 Pair Mens Silver Oval Wedding Cufflinks Groom...",
        price: 7,
        priceMax: 10,
        oldPrice: null,
        image: "https://theme683-wholesale-store.myshopify.com/cdn/shop/products/1_pair_mens_silver_oval_wedding_cufflinks_groom_best_man_usher_page_boy_cuff_link_gift_1_377x377_crop_top.png?v=1557401645",
    },
    {
        id: 3,
        name: "5 Piece 5.5 9.75 Inches Nesting Mixing Bowl Set",
        price: 10,
        priceMax: 14,
        oldPrice: null,
        image: "https://theme683-wholesale-store.myshopify.com/cdn/shop/products/5_piece_5_5_9_75_inches_nesting_mixing_bowl_set_2_377x377_crop_top.png?v=1557401632",
    },
    {
        id: 4,
        name: "Alka seltzer Original Effervescent Tablets 72 C...",
        price: 6,
        priceMax: 9,
        oldPrice: null,
        image: "https://theme683-wholesale-store.myshopify.com/cdn/shop/products/alka_seltzer_original_effervescent_tablets_72_count_1_377x377_crop_top.png?v=1557401606",
    },
    {
        id: 5,
        name: "Antica Formula Carpano Vermouth 1L",
        price: 12,
        priceMax: 14,
        oldPrice: null,
        image: "https://theme683-wholesale-store.myshopify.com/cdn/shop/products/antica_formula_carpano_vermouth_1l_1_377x377_crop_top.png?v=1557401591",
    },
    {
        id: 6,
        name: "Canon PowerShot ELPH 340 HS 16MP Digital Camera...",
        price: 165,
        priceMax: 180,
        oldPrice: null,
        image: "https://theme683-wholesale-store.myshopify.com/cdn/shop/products/canon_powershot_elph_340_hs_16mp_digital_camera_black_1_377x377_crop_top.png?v=1557401563",
    },
    {
        id: 7,
        name: "Chef'n Buttercup Butter Maker",
        price: 12,
        priceMax: 14,
        oldPrice: null,
        image: "https://theme683-wholesale-store.myshopify.com/cdn/shop/products/chefn_buttercup_butter_maker_1_377x377_crop_top.png?v=1557401546",
    },
    {
        id: 8,
        name: "Cressi Pro Light Open Heel Diving Fin",
        price: 55,
        priceMax: null,
        oldPrice: 65,
        image: "https://theme683-wholesale-store.myshopify.com/cdn/shop/products/cressi_pro_light_open_heel_diving_fin_1_377x377_crop_top.png?v=1557401538",
    },
    {
        id: 9,
        name: "Golden State Fruit California Fruit Gift Box",
        price: 45,
        priceMax: 51,
        oldPrice: null,
        image: "https://theme683-wholesale-store.myshopify.com/cdn/shop/products/golden_state_fruit_california_fruit_gift_box_1_377x377_crop_top.png?v=1557401525",
    },
    {
        id: 10,
        name: "Burt's Bees Baby Bee Getting Started Gift Set",
        price: 12,
        priceMax: null,
        oldPrice: null,
        image: "https://theme683-wholesale-store.myshopify.com/cdn/shop/products/jameson_12_year_old_special_reserve_700ml_1_377x377_crop_top.png?v=1557401498",
    },
];

const SIDEBAR_PRODUCTS = [
    {
        id: "s1",
        name: "Air Jordan Baby infant 3Pcs...",
        priceText: "$40.00",
        oldPriceText: "$219.00",
        image: "/images/sale/sale-1.jpg",
        productId: 1,
    },
    {
        id: "s2",
        name: "1 Pair Mens Silver Oval Wed...",
        priceText: "$7.00",
        oldPriceText: null,
        image: "/images/sale/sale-2.jpg",
        productId: 2,
    },
    {
        id: "s3",
        name: "5 Piece 5.5 9.75 Inches Nes...",
        priceText: "$10.00",
        oldPriceText: "$185.00",
        image: "/images/sale/sale-3.jpg",
        productId: 3,
    },
];

const money = (n) => `$${Number(n).toFixed(2)}`;
const priceText = (p) =>
    p.priceMax ? `${money(p.price)} – ${money(p.priceMax)}` : money(p.price);

// Optional: pass onAddToCart(product) to connect the cart
function Sale({ onAddToCart }) {
    const [viewMode, setViewMode] = useState("grid");
    const [sortBy, setSortBy] = useState("featured");
    const [perPage, setPerPage] = useState(9);
    const [page, setPage] = useState(1);
    const [hoveredId, setHoveredId] = useState(null);
    const [wishlist, setWishlist] = useState([]);
    const [quickView, setQuickView] = useState(null);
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

    // Close the quick view with the Escape key
    useEffect(() => {
        if (!quickView) return;
        const onKey = (e) => e.key === "Escape" && setQuickView(null);
        window.addEventListener("keydown", onKey);
        return () => window.removeEventListener("keydown", onKey);
    }, [quickView]);

    const isMobile = width <= 640;
    const isTablet = width <= 992;

    const sorted = useMemo(() => {
        const list = [...SALE_PRODUCTS];
        if (sortBy === "price-asc") list.sort((a, b) => a.price - b.price);
        if (sortBy === "price-desc") list.sort((a, b) => b.price - a.price);
        if (sortBy === "name-asc") list.sort((a, b) => a.name.localeCompare(b.name));
        return list;
    }, [sortBy]);

    const total = sorted.length;
    const effectivePerPage = perPage === "all" ? Math.max(total, 1) : perPage;
    const totalPages = Math.max(1, Math.ceil(total / effectivePerPage));
    const safePage = Math.min(page, totalPages);
    const start = (safePage - 1) * effectivePerPage;
    const visible = sorted.slice(start, start + effectivePerPage);
    const showFrom = visible.length ? start + 1 : 0;
    const showTo = visible.length ? start + visible.length : 0;

    const toggleWishlist = (id) =>
        setWishlist((prev) =>
            prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]
        );

    const handleCartClick = (product) => {
        if (product.priceMax) {
            setQuickView(product); // has variants: let the user choose
        } else if (onAddToCart) {
            onAddToCart(product);
        }
    };

    const s = {
        section: {
            width: "100%",
            padding: isMobile ? "24px 0 55px" : "30px 0 80px",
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
            gridTemplateColumns: isTablet
                ? "minmax(0, 1fr)"
                : "repeat(4, minmax(0, 1fr))",
            columnGap: "30px",
            rowGap: "36px",
            alignItems: "start",
        },
        sidebar: {
            gridColumn: isTablet ? "auto" : "span 1",
            display: "flex",
            flexDirection: "column",
            gap: "44px",
        },
        main: {
            gridColumn: isTablet ? "auto" : "span 3",
            minWidth: 0,
        },
        sideTitle: {
            margin: "0 0 20px",
            fontSize: "13px",
            fontWeight: 700,
            letterSpacing: "1.6px",
            textTransform: "uppercase",
            color: "#111",
        },
        select: {
            height: "34px",
            padding: "0 10px",
            border: "none",
            background: "#f8f8f8",
            fontFamily: "'Montserrat', sans-serif",
            fontSize: "13px",
            color: "#222",
            cursor: "pointer",
            outline: "none",
        },
        viewBtn: (active) => ({
            width: "34px",
            height: "34px",
            display: "inline-flex",
            alignItems: "center",
            justifyContent: "center",
            border: "none",
            background: active ? "#000" : "transparent",
            color: active ? "#fff" : "#111",
            cursor: "pointer",
            fontSize: "15px",
        }),
        pageBtn: (disabled, bold) => ({
            background: "none",
            border: "none",
            padding: "2px 5px",
            fontFamily: "'Montserrat', sans-serif",
            fontSize: "13px",
            fontWeight: bold ? 700 : 400,
            color: disabled ? "#bbb" : "#111",
            cursor: disabled ? "default" : "pointer",
        }),
        iconBtn: {
            padding: 0,
            border: "none",
            background: "none",
            color: "#111",
            fontSize: "15px",
            cursor: "pointer",
            display: "inline-flex",
            alignItems: "center",
        },
    };

    return (
        <section style={s.section}>
            <div style={s.container}>
                {/* ================= SIDEBAR ================= */}
                <aside style={s.sidebar}>
                    <div>
                        <h3 style={s.sideTitle}>COLLECTIONS</h3>
                        <div style={{ display: "flex", flexDirection: "column", gap: "17px" }}>
                            {COLLECTION_LINKS.map((c) => (
                                <Link
                                    key={c.slug}
                                    to={`/collections/${c.slug}`}
                                    style={{ fontSize: "14px", color: "#222", textDecoration: "none" }}
                                    onMouseEnter={(e) => (e.currentTarget.style.color = ACCENT)}
                                    onMouseLeave={(e) => (e.currentTarget.style.color = "#222")}
                                >
                                    {c.title}
                                </Link>
                            ))}
                        </div>
                    </div>

                    <div>
                        <h3 style={s.sideTitle}>SIZE</h3>
                        <div style={{ display: "flex", gap: "10px" }}>
                            {SIZES.map((sz) => {
                                const active = size === sz;
                                return (
                                    <button
                                        key={sz}
                                        type="button"
                                        onClick={() => setSize(active ? null : sz)}
                                        style={{
                                            minWidth: "34px",
                                            height: "34px",
                                            padding: "0 8px",
                                            border: "none",
                                            background: active ? ACCENT : "#f3f3f3",
                                            color: active ? "#fff" : "#333",
                                            fontFamily: "'Montserrat', sans-serif",
                                            fontSize: "13px",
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
                        <div style={{ display: "flex", gap: "8px", flexWrap: "wrap" }}>
                            {COLORS.map((hex) => {
                                const active = color === hex;
                                return (
                                    <button
                                        key={hex}
                                        type="button"
                                        aria-label={hex}
                                        onClick={() => setColor(active ? null : hex)}
                                        style={{
                                            width: "31px",
                                            height: "31px",
                                            padding: 0,
                                            border: active ? `3px solid ${ACCENT}` : "none",
                                            background: hex,
                                            cursor: "pointer",
                                            boxSizing: "border-box",
                                        }}
                                    />
                                );
                            })}
                        </div>
                    </div>

                    {/* Promo */}
                    <div
                        style={{
                            position: "relative",
                            height: "380px",
                            background: "#f1f1f1",
                            overflow: "hidden",
                        }}
                    >
                        <img
                            src="/images/catalog/promo-heels.jpg"
                            alt="New collection of fashion clothes"
                            loading="lazy"
                            style={{ width: "100%", height: "100%", objectFit: "cover", display: "block" }}
                        />
                        <div
                            style={{
                                position: "absolute",
                                top: "22px",
                                left: 0,
                                right: 0,
                                textAlign: "center",
                                color: "#111",
                            }}
                        >
                            <div style={{ fontSize: "21px", letterSpacing: "0.5px" }}>NEW COLLECTION</div>
                            <div style={{ fontSize: "19px", letterSpacing: "0.5px" }}>OF FASHION CLOTHES</div>
                        </div>
                    </div>

                    {/* Mini products */}
                    <div>
                        <h3 style={s.sideTitle}>PRODUCTS</h3>
                        <div style={{ display: "flex", flexDirection: "column", gap: "32px" }}>
                            {SIDEBAR_PRODUCTS.map((p) => (
                                <div key={p.id} style={{ display: "flex", alignItems: "center", gap: "16px" }}>
                                    <div
                                        style={{
                                            width: "100px",
                                            height: "100px",
                                            flexShrink: 0,
                                            display: "flex",
                                            alignItems: "center",
                                            justifyContent: "center",
                                        }}
                                    >
                                        <img
                                            src={p.image}
                                            alt={p.name}
                                            loading="lazy"
                                            style={{ maxWidth: "100%", maxHeight: "100%", objectFit: "contain" }}
                                        />
                                    </div>
                                    <div style={{ minWidth: 0 }}>
                                        <div
                                            style={{
                                                fontSize: "13.5px",
                                                color: "#333",
                                                marginBottom: "5px",
                                                whiteSpace: "nowrap",
                                                overflow: "hidden",
                                                textOverflow: "ellipsis",
                                            }}
                                        >
                                            {p.name}
                                        </div>
                                        <div style={{ fontSize: "13.5px", marginBottom: "10px" }}>
                                            {p.priceText}
                                            {p.oldPriceText && (
                                                <span style={{ marginLeft: "6px", textDecoration: "line-through" }}>
                                                    {p.oldPriceText}
                                                </span>
                                            )}
                                        </div>
                                        <button
                                            type="button"
                                            onClick={() =>
                                                setQuickView(SALE_PRODUCTS.find((x) => x.id === p.productId))
                                            }
                                            style={{
                                                padding: "7px 13px",
                                                border: "none",
                                                borderRadius: "2px",
                                                background: ACCENT,
                                                color: "#fff",
                                                fontFamily: "'Montserrat', sans-serif",
                                                fontSize: "11px",
                                                fontWeight: 700,
                                                letterSpacing: "0.5px",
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
                </aside>

                {/* ================= MAIN ================= */}
                <div style={s.main}>
                    <h1
                        style={{
                            margin: "0 0 30px",
                            textAlign: "center",
                            fontSize: "16px",
                            fontWeight: 700,
                            letterSpacing: "2px",
                            color: "#111",
                        }}
                    >
                        SALE
                    </h1>

                    {/* Toolbar */}
                    <div
                        style={{
                            display: "flex",
                            alignItems: "center",
                            justifyContent: "space-between",
                            flexWrap: "wrap",
                            gap: "14px",
                            padding: "10px 12px",
                            marginBottom: "24px",
                            border: "1px solid #f6f6f6",
                            fontSize: "13px",
                            color: "#555",
                        }}
                    >
                        <div style={{ display: "flex", alignItems: "center", gap: "14px", flexWrap: "wrap" }}>
                            <div style={{ display: "flex", gap: "4px" }}>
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
                            <span style={{ color: "#111" }}>{total} items</span>
                            <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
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
                    <div
                        style={
                            viewMode === "grid"
                                ? {
                                    display: "grid",
                                    gridTemplateColumns: isMobile
                                        ? "minmax(0, 1fr)"
                                        : isTablet
                                            ? "repeat(2, minmax(0, 1fr))"
                                            : "repeat(3, minmax(0, 1fr))",
                                    columnGap: "30px",
                                    rowGap: "34px",
                                }
                                : { display: "flex", flexDirection: "column", gap: "26px" }
                        }
                    >
                        {visible.map((p) => {
                            const hovered = hoveredId === p.id;
                            const isList = viewMode === "list";
                            const wished = wishlist.includes(p.id);

                            return (
                                <div
                                    key={p.id}
                                    onMouseEnter={() => setHoveredId(p.id)}
                                    onMouseLeave={() => setHoveredId(null)}
                                    style={{
                                        display: isList && !isMobile ? "flex" : "block",
                                        gap: isList ? "26px" : 0,
                                        alignItems: "flex-start",
                                    }}
                                >
                                    <div
                                        onClick={() => setQuickView(p)}
                                        style={{
                                            width: isList && !isMobile ? "260px" : "100%",
                                            aspectRatio: "1 / 1",
                                            flexShrink: 0,
                                            background: "#f5f5f5",
                                            display: "flex",
                                            alignItems: "center",
                                            justifyContent: "center",
                                            padding: "26px",
                                            overflow: "hidden",
                                            boxSizing: "border-box",
                                            cursor: "pointer",
                                        }}
                                    >
                                        <img
                                            src={p.image}
                                            alt={p.name}
                                            loading="lazy"
                                            style={{
                                                maxWidth: "100%",
                                                maxHeight: "100%",
                                                objectFit: "contain",
                                                display: "block",
                                                transition: "transform 0.35s ease",
                                                transform: hovered ? "scale(1.04)" : "scale(1)",
                                            }}
                                        />
                                    </div>

                                    <div style={{ flex: 1, paddingTop: isList && !isMobile ? 0 : "24px" }}>
                                        <h2
                                            style={{
                                                margin: "0 0 8px",
                                                fontSize: "15px",
                                                fontWeight: 400,
                                                lineHeight: 1.4,
                                                color: hovered ? ACCENT : "#666",
                                                transition: "color 0.2s ease",
                                            }}
                                        >
                                            {p.name}
                                        </h2>

                                        <div style={{ fontSize: "15.5px", color: "#111", marginBottom: "10px" }}>
                                            {p.oldPrice && (
                                                <span
                                                    style={{
                                                        marginRight: "9px",
                                                        color: "#aaa",
                                                        textDecoration: "line-through",
                                                    }}
                                                >
                                                    {money(p.oldPrice)}
                                                </span>
                                            )}
                                            {priceText(p)}
                                        </div>

                                        {/* Shown on hover; space is reserved so cards don't jump */}
                                        <div
                                            style={{
                                                minHeight: "24px",
                                                display: "flex",
                                                alignItems: "center",
                                                justifyContent: "space-between",
                                                opacity: hovered ? 1 : 0,
                                                transition: "opacity 0.2s ease",
                                            }}
                                        >
                                            <button
                                                type="button"
                                                onClick={() => handleCartClick(p)}
                                                style={{ ...s.iconBtn, gap: "8px", fontSize: "15px", fontFamily: "'Montserrat', sans-serif" }}
                                            >
                                                <FaShoppingCart />
                                                {p.priceMax ? "Choose variant" : "Add to cart"}
                                            </button>
                                            <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
                                                <button
                                                    type="button"
                                                    aria-label="Add to wishlist"
                                                    onClick={() => toggleWishlist(p.id)}
                                                    style={{ ...s.iconBtn, color: wished ? "#e05252" : "#111" }}
                                                >
                                                    {wished ? <FaHeart /> : <FaRegHeart />}
                                                </button>
                                                <button
                                                    type="button"
                                                    aria-label="Quick view"
                                                    onClick={() => setQuickView(p)}
                                                    style={s.iconBtn}
                                                >
                                                    <FaSearchPlus />
                                                </button>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            );
                        })}
                    </div>

                    {/* Pagination */}
                    <div
                        style={{
                            marginTop: "40px",
                            padding: "14px 12px",
                            border: "1px solid #f6f6f6",
                            display: "flex",
                            alignItems: "center",
                            justifyContent: "space-between",
                            flexWrap: "wrap",
                            gap: "12px",
                            fontSize: "13px",
                            color: "#111",
                        }}
                    >
                        <div>
                            {showFrom} – {showTo} product(s) of {total}
                        </div>
                        <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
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

            {/* ================= QUICK VIEW ================= */}
            {quickView && (
                <div
                    onClick={() => setQuickView(null)}
                    style={{
                        position: "fixed",
                        inset: 0,
                        background: "rgba(0, 0, 0, 0.5)",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        zIndex: 2000,
                        padding: "16px",
                    }}
                >
                    <div
                        role="dialog"
                        aria-modal="true"
                        onClick={(e) => e.stopPropagation()}
                        style={{
                            position: "relative",
                            width: "100%",
                            maxWidth: "460px",
                            background: "#fff",
                            padding: "24px",
                            borderRadius: "4px",
                            boxShadow: "0 10px 30px rgba(0, 0, 0, 0.2)",
                            boxSizing: "border-box",
                        }}
                    >
                        <button
                            type="button"
                            aria-label="Close"
                            onClick={() => setQuickView(null)}
                            style={{
                                position: "absolute",
                                top: "10px",
                                right: "14px",
                                border: "none",
                                background: "none",
                                fontSize: "22px",
                                color: "#555",
                                cursor: "pointer",
                            }}
                        >
                            ×
                        </button>
                        <div
                            style={{
                                height: "220px",
                                background: "#f5f5f5",
                                display: "flex",
                                alignItems: "center",
                                justifyContent: "center",
                                padding: "16px",
                                marginBottom: "16px",
                                boxSizing: "border-box",
                            }}
                        >
                            <img
                                src={quickView.image}
                                alt={quickView.name}
                                style={{ maxWidth: "100%", maxHeight: "100%", objectFit: "contain" }}
                            />
                        </div>
                        <h3 style={{ margin: "0 0 8px", fontSize: "15px", fontWeight: 600 }}>
                            {quickView.name}
                        </h3>
                        <div style={{ fontSize: "14px", fontWeight: 600 }}>
                            {quickView.oldPrice && (
                                <span style={{ marginRight: "8px", color: "#aaa", textDecoration: "line-through", fontWeight: 400 }}>
                                    {money(quickView.oldPrice)}
                                </span>
                            )}
                            {priceText(quickView)}
                        </div>
                    </div>
                </div>
            )}
        </section>
    );
}

export default Sale;