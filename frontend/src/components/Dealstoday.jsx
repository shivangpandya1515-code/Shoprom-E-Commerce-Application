import { useState, useEffect, useRef } from "react";
import {
  FaChevronLeft,
  FaChevronRight,
  FaShoppingCart,
  FaRegHeart,
  FaSearchPlus,
} from "react-icons/fa";
import "./ui/Dealstoday.css";

const DEALS = [
  {
    id: 1,
    title: "Air Jordan Baby infant 3Pcs sets bodysuit layette set",
    price: "$40.00",
    oldPrice: "$219.00",
    image: "/images/deals/deal-1.avif",
    href: "/product/air-jordan-baby-set",
  },
  {
    id: 2,
    title: "5 Piece 5.5 9.75 Inches Nesting Mixing Bowl Set",
    price: "$10.00 – $14.00",
    hasVariants: true,
    image: "/images/deals/deal-2.avif",
    href: "/product/nesting-mixing-bowl-set",
  },
  {
    id: 3,
    title: "Alexander McQueen 344023BUK0O 2305",
    price: "$299.00",
    image: "/images/deals/deal-3.avif",
    href: "/product/alexander-mcqueen-344023",
  },
  {
    id: 4,
    title: "Alka seltzer Original Effervescent Tablets 72 Count",
    price: "$6.00 – $9.00",
    hasVariants: true,
    image: "/images/deals/deal-4.avif",
    href: "/product/alka-seltzer-original",
  },
];

// Demo only: the list is doubled so the slider has something to scroll.
// Pass your own `items` prop with 5+ products and remove this.
const DEMO_ITEMS = [...DEALS, ...DEALS.map((d) => ({ ...d, id: d.id + 100 }))];

/** Cards per view: 4 on desktop, 2 on tablet, 1 on phones. */
function useVisibleCount() {
  const get = () => {
    if (typeof window === "undefined") return 4;
    if (window.innerWidth >= 992) return 4;
    if (window.innerWidth >= 576) return 2;
    return 1;
  };
  const [count, setCount] = useState(get);
  useEffect(() => {
    const onResize = () => setCount(get());
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, []);
  return count;
}

export default function Dealstoday({
  items = DEMO_ITEMS,
  title = "Today's Deals",
  onAddToCart = () => {},
  onWishlist = () => {},
  onQuickView = () => {},
}) {
  const visible = useVisibleCount();
  const [start, setStart] = useState(0);
  const touchX = useRef(null);

  const maxStart = Math.max(0, items.length - visible);
  const index = Math.min(start, maxStart); // keeps position valid after a resize

  const prev = () => setStart(Math.max(0, index - 1));
  const next = () => setStart(Math.min(maxStart, index + 1));

  const onTouchStart = (e) => (touchX.current = e.touches[0].clientX);
  const onTouchEnd = (e) => {
    if (touchX.current === null) return;
    const dx = e.changedTouches[0].clientX - touchX.current;
    if (dx > 50) prev();
    if (dx < -50) next();
    touchX.current = null;
  };

  const onKeyDown = (e) => {
    if (e.key === "ArrowLeft") prev();
    if (e.key === "ArrowRight") next();
  };

  return (
    <section className="deals-section py-5" aria-labelledby="deals-title">
      <div className="container-xl">
        <h2 id="deals-title" className="deals-heading text-center">
          {title}
        </h2>

        <div
          className="deals-slider"
          aria-roledescription="carousel"
          aria-label={title}
          onKeyDown={onKeyDown}
          onTouchStart={onTouchStart}
          onTouchEnd={onTouchEnd}
        >
          <button
            type="button"
            className="deals-arrow deals-arrow-prev"
            onClick={prev}
            disabled={index === 0}
            aria-label="Previous deals"
          >
            <FaChevronLeft size={13} />
          </button>

          <div className="deals-viewport">
            <div
              className="deals-track"
              style={{ transform: `translateX(-${index * (100 / visible)}%)` }}
            >
              {items.map((item) => (
                <article
                  key={item.id}
                  className="deals-item"
                  style={{ flex: `0 0 ${100 / visible}%` }}
                  aria-roledescription="slide"
                >
                  <div className="deal-card">
                    <a href={item.href} className="deal-img-wrap" tabIndex={-1}>
                      <img src={item.image} alt={item.title} className="deal-img" loading="lazy" />
                    </a>

                    <h3 className="deal-title">
                      <a href={item.href}>{item.title}</a>
                    </h3>

                    <p className="deal-price">
                      {item.oldPrice && <del className="deal-old">{item.oldPrice}</del>}
                      <span>{item.price}</span>
                    </p>

                    <div className="deal-actions">
                      <button
                        type="button"
                        className="deal-action deal-cart"
                        onClick={() => onAddToCart(item)}
                      >
                        <FaShoppingCart size={14} />
                        {item.hasVariants ? "Choose variant" : "Add to cart"}
                      </button>
                      <div className="d-flex gap-2">
                        <button
                          type="button"
                          className="deal-action"
                          onClick={() => onWishlist(item)}
                          aria-label={`Add ${item.title} to wishlist`}
                        >
                          <FaRegHeart size={16} />
                        </button>
                        <button
                          type="button"
                          className="deal-action"
                          onClick={() => onQuickView(item)}
                          aria-label={`Quick view ${item.title}`}
                        >
                          <FaSearchPlus size={16} />
                        </button>
                      </div>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>

          <button
            type="button"
            className="deals-arrow deals-arrow-next"
            onClick={next}
            disabled={index === maxStart}
            aria-label="Next deals"
          >
            <FaChevronRight size={13} />
          </button>
        </div>
      </div>
    </section>
  );
}