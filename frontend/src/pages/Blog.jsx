// src/pages/Blog.jsx
import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { FaTag } from "react-icons/fa";

const ACCENT = "#70baf0";
const ACCENT_HOVER = "#4aa3e8";

const CATEGORIES = [
    { title: "Food and Gift Baskets", slug: "food-and-gift-baskets" },
    { title: "Furniture", slug: "furniture" },
    { title: "Gift Cards and Tickets", slug: "gift-cards-and-tickets" },
    { title: "Goods for Children", slug: "goods-for-children" },
    { title: "Health and Beauty", slug: "health-and-beauty" },
    { title: "Home and Decor", slug: "home-and-decor" },
    { title: "Jewelry", slug: "jewelry" },
    { title: "Computers and Printers", slug: "computers-and-printers" },
    { title: "Office Products", slug: "office-products" },
    { title: "Pet Supplies", slug: "pet-supplies" },
];

const TAGS = [
    "Accessories",
    "Clothing",
    "Computers",
    "Food",
    "Furniture",
    "Gift Baskets",
    "Health and Beauty",
    "Home and Decor",
    "Jewelry",
    "Office Products",
    "Pet Supplies",
    "Sport and Fitness",
];

const POSTS = [
    {
        id: 1,
        slug: "improve-your-business-and-save-your-time",
        title: "Improve your business and save your time for being w...",
        excerpt:
            "Thanks to an English entrepreneur Michael Aldrich who invented online shopping in 1979, you don’t necessarily have to do it. Now shopping online is easier than ever - you sit back, relax, pick the items you like and order them. Let’s see on which exactly products you can save your money: electronics, movies, books, furniture, auto & home improvement, pharmacy, crafts. Also you save on food, pet products, toys, games and party supplies. Apart from that, you can pay less...",
        date: "MAY 09, 2019",
        comments: 0,
        image: "https://theme683-wholesale-store.myshopify.com/cdn/shop/articles/blog_3_290x290_crop_center.jpg?v=1557407332",
        tags: ["Health and Beauty", "Accessories"],
    },
    {
        id: 2,
        slug: "we-are-glad-you-have-chosen-our-wholesale-store",
        title: "We are glad you have chosen our Wholesale Store to f...",
        excerpt:
            "What can be more convenient than having all the assortment of any-type-of-products in one place? When you don’t have to dash to different shops looking for a specific brand, whether it is a bathroom cleaner or an activity tracker. All-in-one-shop, this is a way to save your time and money. Although you must already have an objection to it: what about those hour-length lines when you’ve bought household stuff for 2 months in advance, saved money, but still waste time...",
        date: "MAY 09, 2019",
        comments: 2,
        image: "https://theme683-wholesale-store.myshopify.com/cdn/shop/articles/blog_2_290x290_crop_center.jpg?v=1557407221",
        tags: ["Computers", "Office Products"],
    },
    {
        id: 3,
        slug: "all-in-one-shop-save-your-time-and-money",
        title: "All-in-one-shop, this is a way to save your time and...",
        excerpt:
            "Now shopping online is easier than ever - you sit back, relax, pick the items you like and order them What can be more convenient than having all the assortment of any-type-of-products in one place? When you don’t have to dash to different shops looking for a specific brand, whether it is a bathroom cleaner or an activity tracker. All-in-one-shop, this is a way to save your time and money. Although you must already have an objection to it: what...",
        date: "MAY 09, 2019",
        comments: 0,
        image: "https://theme683-wholesale-store.myshopify.com/cdn/shop/articles/blog_1_290x290_crop_center.jpg?v=1557407112",
        tags: ["Furniture", "Home and Decor"],
    },
];

// Pass onReadMore(post) to open a single article page
function Blog({ onReadMore }) {
    const [activeTag, setActiveTag] = useState(null);
    const [hoveredPost, setHoveredPost] = useState(null);
    const [hoveredBtn, setHoveredBtn] = useState(null);
    const [width, setWidth] = useState(
        typeof window !== "undefined" ? window.innerWidth : 1460
    );

    useEffect(() => {
        const onResize = () => setWidth(window.innerWidth);
        window.addEventListener("resize", onResize);
        return () => window.removeEventListener("resize", onResize);
    }, []);

    const isMobile = width <= 640;
    const isTablet = width <= 992;

    const visiblePosts = activeTag
        ? POSTS.filter((p) => p.tags.includes(activeTag))
        : POSTS;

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
            gridTemplateColumns: isTablet ? "minmax(0, 1fr)" : "330px minmax(0, 1fr)",
            columnGap: "50px",
            rowGap: "40px",
            alignItems: "start",
        },
        sidebar: {
            display: "flex",
            flexDirection: "column",
            gap: "52px",
            order: isTablet ? 2 : 1,
        },
        main: {
            display: "flex",
            flexDirection: "column",
            gap: "30px",
            order: isTablet ? 1 : 2,
            minWidth: 0,
        },
        sideTitle: {
            margin: "0 0 22px",
            fontSize: "13px",
            fontWeight: 700,
            letterSpacing: "1.8px",
            textTransform: "uppercase",
            color: "#111",
        },
        catItem: {
            display: "block",
            padding: "11px 0",
            borderBottom: "1px solid #f1f1f1",
            fontSize: "13.5px",
            color: "#222",
            textDecoration: "none",
        },
        tagWrap: {
            display: "flex",
            flexWrap: "wrap",
            gap: "12px 16px",
        },
        post: {
            display: "flex",
            flexDirection: isMobile ? "column" : "row",
            alignItems: "flex-start",
            gap: isMobile ? "16px" : "25px",
        },
        postImg: {
            width: isMobile ? "100%" : "290px",
            height: isMobile ? "auto" : "290px",
            aspectRatio: isMobile ? "1 / 1" : "auto",
            flexShrink: 0,
            background: "#f5f5f5",
            overflow: "hidden",
        },
        postBody: { flex: 1, minWidth: 0 },
        postTitle: {
            margin: "0 0 4px",
            fontSize: isMobile ? "16px" : "18px",
            fontWeight: 700,
            lineHeight: 1.35,
        },
        excerpt: {
            margin: "0 0 14px",
            fontSize: "13.5px",
            lineHeight: 1.85,
            color: "#444",
        },
        meta: {
            display: "flex",
            alignItems: "center",
            gap: "14px",
            flexWrap: "wrap",
            margin: "0 0 14px",
            fontSize: "13.5px",
            fontWeight: 700,
            letterSpacing: "1.2px",
            textTransform: "uppercase",
        },
    };

    return (
        <section style={s.section}>
            <div style={s.container}>
                {/* ============ SIDEBAR ============ */}
                <aside style={s.sidebar}>
                    <div>
                        <h3 style={s.sideTitle}>CATEGORIES</h3>
                        <div>
                            {CATEGORIES.map((c) => (
                                <Link
                                    key={c.slug}
                                    to={`/collections/${c.slug}`}
                                    style={s.catItem}
                                    onMouseEnter={(e) => (e.currentTarget.style.color = ACCENT)}
                                    onMouseLeave={(e) => (e.currentTarget.style.color = "#222")}
                                >
                                    {c.title}
                                </Link>
                            ))}
                        </div>
                    </div>

                    <div>
                        <h3 style={{ ...s.sideTitle, marginBottom: "12px" }}>BLOG COMMENTS</h3>
                        <p style={{ margin: 0, fontSize: "12.5px", color: "#888" }}>
                            No comments yet.
                        </p>
                    </div>

                    <div>
                        <h3 style={s.sideTitle}>BLOG TAGS</h3>
                        <div style={s.tagWrap}>
                            {TAGS.map((tag) => {
                                const active = activeTag === tag;
                                return (
                                    <button
                                        key={tag}
                                        type="button"
                                        onClick={() => setActiveTag(active ? null : tag)}
                                        style={{
                                            display: "inline-flex",
                                            alignItems: "center",
                                            gap: "5px",
                                            padding: 0,
                                            border: "none",
                                            background: "none",
                                            fontFamily: "'Montserrat', sans-serif",
                                            fontSize: "11.5px",
                                            color: active ? ACCENT : "#111",
                                            fontWeight: active ? 700 : 400,
                                            cursor: "pointer",
                                        }}
                                    >
                                        <FaTag style={{ fontSize: "10px" }} />
                                        {tag}
                                    </button>
                                );
                            })}
                        </div>
                    </div>
                </aside>

                {/* ============ POSTS ============ */}
                <div style={s.main}>
                    {activeTag && (
                        <div style={{ fontSize: "13px", color: "#555" }}>
                            Showing articles tagged <strong>{activeTag}</strong>{" "}
                            <button
                                type="button"
                                onClick={() => setActiveTag(null)}
                                style={{
                                    marginLeft: "8px",
                                    padding: 0,
                                    border: "none",
                                    background: "none",
                                    fontFamily: "'Montserrat', sans-serif",
                                    fontSize: "13px",
                                    color: ACCENT,
                                    cursor: "pointer",
                                    textDecoration: "underline",
                                }}
                            >
                                Clear filter
                            </button>
                        </div>
                    )}

                    {visiblePosts.length === 0 && (
                        <p style={{ fontSize: "14px", color: "#777" }}>
                            No articles found for this tag.
                        </p>
                    )}

                    {visiblePosts.map((post) => (
                        <article
                            key={post.id}
                            style={s.post}
                            onMouseEnter={() => setHoveredPost(post.id)}
                            onMouseLeave={() => setHoveredPost(null)}
                        >
                            <div style={s.postImg}>
                                <img
                                    src={post.image}
                                    alt={post.title}
                                    loading="lazy"
                                    style={{
                                        width: "100%",
                                        height: "100%",
                                        objectFit: "cover",
                                        display: "block",
                                        transition: "transform 0.35s ease",
                                        transform: hoveredPost === post.id ? "scale(1.03)" : "scale(1)",
                                    }}
                                />
                            </div>

                            <div style={s.postBody}>
                                <h2
                                    style={{
                                        ...s.postTitle,
                                        color: hoveredPost === post.id ? ACCENT : "#111",
                                        transition: "color 0.2s ease",
                                    }}
                                >
                                    {post.title}
                                </h2>
                                <p style={s.excerpt}>{post.excerpt}</p>

                                <div style={s.meta}>
                                    <span style={{ color: "#111" }}>{post.date}</span>
                                    <span style={{ color: ACCENT }}>
                                        {post.comments} {post.comments === 1 ? "COMMENT" : "COMMENTS"}
                                    </span>
                                </div>

                                <button
                                    type="button"
                                    onClick={() => onReadMore && onReadMore(post)}
                                    onMouseEnter={() => setHoveredBtn(post.id)}
                                    onMouseLeave={() => setHoveredBtn(null)}
                                    style={{
                                        height: "44px",
                                        padding: "0 26px",
                                        border: "none",
                                        borderRadius: "2px",
                                        background: hoveredBtn === post.id ? ACCENT_HOVER : ACCENT,
                                        color: "#fff",
                                        fontFamily: "'Montserrat', sans-serif",
                                        fontSize: "16px",
                                        fontWeight: 700,
                                        letterSpacing: "0.3px",
                                        textTransform: "uppercase",
                                        cursor: "pointer",
                                        transition: "background 0.25s ease",
                                    }}
                                >
                                    Read more
                                </button>
                            </div>
                        </article>
                    ))}
                </div>
            </div>
        </section>
    );
}

export default Blog;