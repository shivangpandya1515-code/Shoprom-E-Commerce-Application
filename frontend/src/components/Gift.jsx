import "./ui/Gift.css";

// Images live in /public/images/gift. `area` places each tile in the grid (see Gift.css).
const GIFTS = [
  {
    id: "beauty",
    area: "beauty",
    title: "Beauty Must-Haves",
    image: "/images/gift/gift-1.jpg",
    alt: "Crushed pink and brown eyeshadow swatches",
    href: "/collection/beauty",
    inset: "9.6%",
  },
  {
    id: "summer",
    area: "summer",
    title: "Trendy Summer",
    image: "/images/gift/gift-2.jpg",
    alt: "Colourful belt bag",
    href: "/collection/summer",
    inset: "14.6%",
  },
  {
    id: "electronics",
    area: "tech",
    title: "Top Electronics Deals Picks",
    image: "/images/gift/gift-3.jpg",
    alt: "Camera lens and smartphone on a keyboard",
    href: "/collection/electronics",
    inset: "6%",
  },
  {
    id: "baby",
    area: "baby",
    title: "50% Off Select Baby Clothing",
    image: "/images/gift/gift-4.jpg",
    alt: "Smiling boy in a white whale t-shirt",
    href: "/collection/baby-clothing",
    captionBelow: true, // caption sits under the photo instead of on top of it
  },
];

export default function Gift({ items = GIFTS, title = "Find the perfect gift" }) {
  return (
    <section className="gift-section py-5" aria-labelledby="gift-title">
      <div className="container-xl">
        <h2 id="gift-title" className="gift-heading text-center">
          <span className="gift-dot" aria-hidden="true" />
          {title}
          <span className="gift-dot" aria-hidden="true" />
        </h2>

        <div className="gift-grid">
          {items.map((item) => (
            <a
              key={item.id}
              href={item.href}
              className={`gift-card gift-${item.area} ${item.captionBelow ? "caption-below" : ""}`}
              style={{ "--inset": item.inset }}
            >
              <span className="gift-media">
                <img src={item.image} alt={item.alt} className="gift-img" loading="lazy" />
                {!item.captionBelow && <span className="gift-label">{item.title}</span>}
              </span>
              {item.captionBelow && <span className="gift-caption">{item.title}</span>}
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}