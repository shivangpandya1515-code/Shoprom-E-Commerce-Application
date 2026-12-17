import React, { useState, useEffect } from "react";
import { FaSearch, FaTruck, FaRegThumbsUp } from "react-icons/fa";

const EVENTS = [
    {
        id: 1,
        icon: FaSearch,
        title: "Icon block with text",
        text: "We think about the convenience of your choice. Our products are supplied with star rating that should help hesitant buyers to take a decision. What’s more, you can search our site if you know exactly what you are looking for or use a bunch of different filters that will considerably save your time and efforts.",
    },
    {
        id: 2,
        icon: FaTruck,
        title: "Delivery to all regions",
        text: "We deliver our goods worldwide. No matter where you live, your order will be shipped in time and delivered right to your door or to any other location you have stated. The packages are handled with utmost care, so the ordered products will be handed to you safe and sound, just like you expect them to be.",
    },
    {
        id: 3,
        icon: FaRegThumbsUp,
        title: "The highest quality of products",
        text: "We guarantee the highest quality of the products we sell. Several decades of successful operation and millions of happy customers let us feel certain about that. Besides, all items we sell pass thorough quality control, so no characteristics mismatch can escape the eye of our professionals.",
    },
];

const TEAM = [
    {
        id: 1,
        name: "John Doe",
        text: "Senior salesman with 15 years of experience. He knows everything about the products he offers.",
        image: "https://theme683-wholesale-store.myshopify.com/cdn/shop/files/photo_1_377x377.jpg?v=1613771519",
    },
    {
        id: 2,
        name: "Jessica Priston",
        text: "Mega positive shop assistant always ready to help you make the right choice and charm you with a smile.",
        image: "https://theme683-wholesale-store.myshopify.com/cdn/shop/files/photo_2_377x377.jpg?v=1613771519",
    },
    {
        id: 3,
        name: "Sam Kromstain",
        text: "Wholesale manager. Contact him if you want to buy a batch of the products offered at our store.",
        image: "https://theme683-wholesale-store.myshopify.com/cdn/shop/files/photo_3_377x377.jpg?v=1613771519",
    },
    {
        id: 4,
        name: "Edna Barton",
        text: "Quality control manager. Her mission is to check the products we ship and settle quality issues if any.",
        image: "https://theme683-wholesale-store.myshopify.com/cdn/shop/files/photo_4_377x377.jpg?v=1613771519",
    },
];

const TESTIMONIALS = [
    {
        id: 1,
        text: "Guys, you rock! Made a purchase at your store recently. The order has been shipped and delivered on time. The quality is superb! The price is quite reasonable. Told all my friends about your excellent service and the variety of choice. I think I’ll be your loyal customer in future as well. I wish your store many more years of prosperity.",
        author: "Mary Taba",
    },
    {
        id: 2,
        text: "Thank you again and again! I have experienced the fastest support ever. My order arrived on my door step the following day. Your team is always, friendly and very helpful. You managed to exceed my expectations!",
        author: "Virginia Ubert",
    },
];

function About() {
    const [width, setWidth] = useState(
        typeof window !== "undefined" ? window.innerWidth : 1460
    );

    useEffect(() => {
        const onResize = () => setWidth(window.innerWidth);
        window.addEventListener("resize", onResize);
        return () => window.removeEventListener("resize", onResize);
    }, []);

    const isMobile = width <= 576;
    const isTablet = width <= 992;

    const s = {
        section: {
            width: "100%",
            padding: isMobile ? "24px 0 55px" : "30px 0 80px",
            background: "#fff",
            fontFamily: "'Montserrat', sans-serif",
            color: "#111",
            boxSizing: "border-box",
        },
        container: {
            width: isMobile ? "calc(100% - 24px)" : "calc(100% - 40px)",
            maxWidth: "1460px",
            margin: "0 auto",
        },
        pageTitle: {
            margin: "0 0 44px",
            textAlign: "center",
            fontSize: "15px",
            fontWeight: 700,
            letterSpacing: "2px",
            textTransform: "uppercase",
        },
        heading: {
            margin: "0 0 22px",
            paddingBottom: "8px",
            borderBottom: "1px solid #f3f3f3",
            fontSize: isMobile ? "19px" : "22px",
            fontWeight: 400,
            color: "#111",
        },
        block: { marginBottom: isMobile ? "34px" : "46px" },
        paragraph: {
            margin: 0,
            fontSize: "13.5px",
            lineHeight: 1.55,
            color: "#222",
        },
        eventsGrid: {
            display: "grid",
            gridTemplateColumns: isTablet
                ? "minmax(0, 1fr)"
                : "repeat(3, minmax(0, 1fr))",
            columnGap: "40px",
            rowGap: "40px",
        },
        eventCard: {
            textAlign: "center",
            maxWidth: isTablet ? "560px" : "none",
            margin: isTablet ? "0 auto" : 0,
        },
        iconCircle: {
            width: "130px",
            height: "130px",
            margin: "0 auto 26px",
            border: "3px solid #111",
            borderRadius: "50%",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            color: "#111",
            fontSize: "50px",
            boxSizing: "border-box",
        },
        eventTitle: {
            margin: "0 0 14px",
            fontSize: "18px",
            fontWeight: 400,
        },
        eventText: {
            margin: 0,
            padding: "0 6px",
            fontSize: "13.5px",
            lineHeight: 1.55,
            color: "#222",
        },
        teamGrid: {
            display: "grid",
            gridTemplateColumns: isMobile
                ? "minmax(0, 1fr)"
                : isTablet
                    ? "repeat(2, minmax(0, 1fr))"
                    : "repeat(4, minmax(0, 1fr))",
            columnGap: "30px",
            rowGap: "36px",
        },
        teamImgBox: {
            width: "100%",
            maxWidth: "270px",
            aspectRatio: "1 / 1",
            background: "#f5f5f5",
            overflow: "hidden",
        },
        teamName: {
            margin: "26px 0 18px",
            fontSize: "17px",
            fontWeight: 400,
        },
        teamText: {
            margin: 0,
            maxWidth: "380px",
            fontSize: "13.5px",
            lineHeight: 1.55,
            color: "#222",
        },
        quote: {
            margin: "0 0 30px",
            padding: "0 0 0 20px",
            borderLeft: "4px solid #f1f1f1",
        },
        quoteText: {
            margin: "0 0 6px",
            fontSize: isMobile ? "13.5px" : "14.5px",
            lineHeight: 1.45,
            color: "#222",
        },
        quoteAuthor: {
            margin: 0,
            fontSize: "13px",
            fontWeight: 700,
            color: "#111",
        },
    };

    return (
        <section style={s.section}>
            <div style={s.container}>
                <h1 style={s.pageTitle}>ABOUT US</h1>

                {/* INTRO */}
                <div style={s.block}>
                    <h2 style={s.heading}>
                        Catering to your requirements, handling your needs with care
                    </h2>
                    <p style={s.paragraph}>
                        Our store is more than just another average online retailer. We sell
                        not only top quality products, but give our customers a positive
                        online shopping experience. Forget about struggling to do everything
                        at once: taking care of the family, running your business, walking
                        your dog, cleaning the house, doing the shopping, etc. Purchase the
                        goods you need every day or just like in a few clicks or taps,
                        depending on the device you use to access the Internet. We work to
                        make your life more enjoyable.
                    </p>
                </div>

                {/* STORE EVENTS */}
                <div style={s.block}>
                    <h2 style={s.heading}>Store events</h2>
                    <div style={s.eventsGrid}>
                        {EVENTS.map((item) => {
                            const Icon = item.icon;
                            return (
                                <div key={item.id} style={s.eventCard}>
                                    <div style={s.iconCircle}>
                                        <Icon />
                                    </div>
                                    <h3 style={s.eventTitle}>{item.title}</h3>
                                    <p style={s.eventText}>{item.text}</p>
                                </div>
                            );
                        })}
                    </div>
                </div>

                {/* OUR TEAM */}
                <div style={s.block}>
                    <h2 style={s.heading}>Our team</h2>
                    <div style={s.teamGrid}>
                        {TEAM.map((member) => (
                            <div key={member.id}>
                                <div style={s.teamImgBox}>
                                    <img
                                        src={member.image}
                                        alt={member.name}
                                        loading="lazy"
                                        style={{
                                            width: "100%",
                                            height: "100%",
                                            objectFit: "cover",
                                            display: "block",
                                        }}
                                    />
                                </div>
                                <h3 style={s.teamName}>{member.name}</h3>
                                <p style={s.teamText}>{member.text}</p>
                            </div>
                        ))}
                    </div>
                </div>

                {/* TESTIMONIALS */}
                <div>
                    <h2 style={s.heading}>Testimonials</h2>
                    {TESTIMONIALS.map((item) => (
                        <blockquote key={item.id} style={s.quote}>
                            <p style={s.quoteText}>{item.text}</p>
                            <p style={s.quoteAuthor}>— {item.author}</p>
                        </blockquote>
                    ))}
                </div>
            </div>
        </section>
    );
}

export default About;