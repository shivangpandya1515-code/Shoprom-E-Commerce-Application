
import { useState, useEffect, useCallback } from "react";
import {
  FaChevronLeft,
  FaChevronRight
} from "react-icons/fa";

import "./ui/Herosection.css";

const SLIDES = [
  {
    id: 1,
    title: "We Ship Over 45 Million Products Worldwide",
    cta: "Shop Now",
    href: "/catalog",
    image: "/images/hero-1.jpg",
    alt: "Perfume bottles in amber and pink glass"
  },
  {
    id: 2,
    title: "New Arrivals Are Here For The Season",
    cta: "Shop Now",
    href: "/collection",
    image: "/images/hero-2.jpg",
    alt: "New arrivals collection"
  },
  {
    id: 3,
    title: "Up To 50% Off Selected Items",
    cta: "View Sale",
    href: "/sale",
    image: "/images/hero-3.jpg",
    alt: "Featured sale collection"
  }
];

const AUTOPLAY_MS = 5000;

export default function Herosection({
  slides = SLIDES,
  autoplay = true
}) {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);

  const count = slides.length;

  const next = useCallback(() => {
    if (count < 2) return;
    setIndex((i) => (i + 1) % count);
  }, [count]);

  const prev = useCallback(() => {
    if (count < 2) return;
    setIndex((i) => (i - 1 + count) % count);
  }, [count]);

  useEffect(() => {
    if (!autoplay || paused || count < 2) return;

    if (
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      return;
    }

    const timer = setInterval(next, AUTOPLAY_MS);

    return () => clearInterval(timer);
  }, [autoplay, paused, next, count]);

  const handleKeyDown = (e) => {
    if (e.key === "ArrowLeft") prev();
    if (e.key === "ArrowRight") next();
  };

  if (!count) return null;

  return (
    <section
      className="hero-section"
      aria-label="Featured offers"
      aria-roledescription="carousel"
      tabIndex={0}
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={() => setPaused(false)}
      onKeyDown={handleKeyDown}
    >

      <div className="hero-stage">

        {slides.map((slide, i) => (

          <div
            key={slide.id}
            className={`hero-slide ${
              i === index ? "is-active" : ""
            }`}
            role="group"
            aria-roledescription="slide"
            aria-label={`${i + 1} of ${count}`}
            aria-hidden={i !== index}
          >

            {/* LEFT CONTENT */}

            <div className="hero-copy">

              <h1 className="hero-title">
                {slide.title}
              </h1>

              <a
                href={slide.href}
                className="hero-btn"
                tabIndex={i === index ? 0 : -1}
              >
                {slide.cta}
              </a>

            </div>


            {/* RIGHT IMAGE */}

            <div className="hero-media">

              <img
                src={slide.image}
                alt={slide.alt}
                className="hero-img"
              />

            </div>

          </div>

        ))}


        {/* SLIDER ARROWS */}

        <div className="hero-controls">

          <button
            type="button"
            className="hero-arrow"
            onClick={prev}
            aria-label="Previous slide"
          >
            <FaChevronLeft />
          </button>

          <button
            type="button"
            className="hero-arrow"
            onClick={next}
            aria-label="Next slide"
          >
            <FaChevronRight />
          </button>

        </div>

      </div>

    </section>
  );
}
