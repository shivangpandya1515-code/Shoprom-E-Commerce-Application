
import "./ui/Collection.css";

const CATEGORIES = [
  "Clothing And Accessories",
  "Computers And Printers",
  "Food And Gift Baskets",
  "Furniture",
  "Gift Cards And Tickets",
  "Goods For Children",
  "Health And Beauty",
  "Home And Decor",
  "Jewelry",
  "Office Products",
  "Pet Supplies",
  "Sale",
  "Sport And Fitness",
];

const pick = (start, count = 7, step = 1) =>
  Array.from(
    { length: count },
    (_, i) => CATEGORIES[(start + i * step) % CATEGORIES.length]
  );

const GROUPS = [
  {
    id: "style",
    image: "/images/collection/col-1.jpg",
    alt: "Woman in a white t-shirt",
    categories: pick(0),
  },
  {
    id: "tech-office",
    image: "/images/collection/col-2.jpg",
    alt: "Laptop, smartwatch and notebook",
    categories: pick(7),
  },
  {
    id: "home-living",
    image: "/images/collection/col-3.jpg",
    alt: "Patterned armchair",
    categories: pick(1, 7, 2),
  },
  {
    id: "fitness",
    image: "/images/collection/col-4.jpg",
    alt: "Woman in a sports top",
    categories: pick(2),
  },
  {
    id: "decor",
    image: "/images/collection/col-5.jpg",
    alt: "Decorative furniture",
    categories: pick(3),
  },
  {
    id: "active",
    image: "/images/collection/col-6.jpg",
    alt: "Athlete in a black sports top",
    categories: pick(4),
  },
];

const slugify = (text) =>
  text.toLowerCase().replace(/\s+/g, "-");

export default function Collection({
  groups = GROUPS,
  allHref = "/collection",
}) {
  return (
    <section
      className="collection-section"
      aria-label="Shop by collection"
    >

      <div className="collection-container">

        <div className="collection-grid">

          {groups.map((group) => (

            <article
              className="collection-card"
              key={group.id}
            >

              {/* COLLECTION IMAGE */}

              <a
                href={`/collection/${group.id}`}
                className="collection-img-wrap"
                tabIndex={-1}
              >
                <img
                  src={group.image}
                  alt={group.alt}
                  className="collection-img"
                  loading="lazy"
                />
              </a>


              {/* COLLECTION CATEGORIES */}

              <div className="collection-body">

                <ul className="collection-list">

                  {group.categories.map((name) => (

                    <li key={name}>
                      <a href={`/collection/${slugify(name)}`}>
                        {name}
                      </a>
                    </li>

                  ))}

                </ul>

                <a
                  href={`/collection/${group.id}`}
                  className="collection-see-all"
                >
                  See All
                </a>

              </div>

            </article>

          ))}

        </div>


        {/* ALL CATEGORIES BUTTON */}

        <div className="collection-bottom">
          <a href={allHref} className="collection-btn">
            See All Categories
          </a>
        </div>

      </div>

    </section>
  );
}
