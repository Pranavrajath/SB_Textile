import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { useProducts } from "../Context/ProductsContext.jsx";

const heroSlides = [
  {
    src: "/textiles.webp",
    alt: "Colourful folded textiles with gold woven borders",
  },
  {
    src: "https://images.unsplash.com/photo-1776539788649-365595327e68?auto=format&fit=crop&w=1000&q=80",
    alt: "Colourful fabric rolls displayed at a market",
  },
  {
    src: "https://images.unsplash.com/photo-1769059893121-bea9f89f817e?auto=format&fit=crop&w=1000&q=80",
    alt: "Folded textiles in pastel and bright shades",
  },
  {
    src: "https://images.unsplash.com/photo-1769434078757-02128309f992?auto=format&fit=crop&w=1000&q=80",
    alt: "Colourful patterned fabrics displayed at a market stall",
  },
];

const slideButtonClass =
  "min-h-10 rounded-full border border-[#e4cbbb] bg-white px-3 py-2 text-sm font-semibold text-[#842849] hover:bg-[#f8ded8] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#842849]";

function HeroSlideshow({ slides }) {
  const [selection, setSelection] = useState({ index: 0, cycle: 0 });
  const [failedImages, setFailedImages] = useState([]);
  const [autoplay, setAutoplay] = useState(
    () => !window.matchMedia("(prefers-reduced-motion: reduce)").matches,
  );

  const availableSlides = slides.filter(
    ({ src }) => !failedImages.includes(src),
  );

  const total = availableSlides.length;
  const currentIndex = total > 0 ? selection.index % total : 0;

  function showSlide(index) {
    setSelection((previous) => ({
      index,
      cycle: previous.cycle + 1,
    }));
  }

  return (
    <section
      aria-label="Collection photos"
      className="group min-w-0 rounded-3xl bg-[#fff8ec] p-2.5 shadow-lg sm:p-3"
    >
      <style>{`
        @keyframes textile-slide-progress {
          from { transform: scaleX(0); }
          to { transform: scaleX(1); }
        }
      `}</style>

      <div className="relative aspect-[5/4] overflow-hidden rounded-2xl bg-[#ead0c8]">
        {availableSlides.map((slide, index) => (
          <img
            key={slide.src}
            src={slide.src}
            alt={slide.alt}
            aria-hidden={index !== currentIndex}
            fetchPriority={slide.src === slides[0]?.src ? "high" : "low"}
            decoding="async"
            onError={() =>
              setFailedImages((previous) => [...previous, slide.src])
            }
            className={`absolute inset-0 h-full w-full object-cover motion-safe:transition-opacity motion-safe:duration-700 ${
              index === currentIndex ? "opacity-100" : "opacity-0"
            }`}
          />
        ))}

        {total === 0 && (
          <p className="grid h-full place-items-center px-4 text-center text-[#674539]">
            Collection photos are unavailable.
          </p>
        )}
      </div>

      {total > 1 && (
        <div className="relative flex min-h-12 items-center justify-center pt-2">
          <div
            role="group"
            aria-label="Choose a photo"
            className="flex items-center justify-center"
          >
            {availableSlides.map((slide, index) => {
              const isActive = index === currentIndex;

              return (
                <button
                  key={slide.src}
                  type="button"
                  onClick={() => showSlide(index)}
                  aria-label={`Show photo ${index + 1}: ${slide.alt}`}
                  aria-current={isActive ? "true" : undefined}
                  className="flex h-9 items-center justify-center rounded-full px-1.5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#842849]"
                >
                  <span
                    aria-hidden="true"
                    className={`block h-2.5 overflow-hidden rounded-full motion-safe:transition-[width] motion-safe:duration-300 ${
                      isActive ? "w-9 bg-[#e8b9c6]" : "w-2.5 bg-[#c58d9e]"
                    }`}
                  >
                    {isActive && (
                      <span
                        key={`${slide.src}-${selection.cycle}`}
                        onAnimationEnd={() =>
                          showSlide((currentIndex + 1) % total)
                        }
                        className={`block h-full w-full origin-left rounded-full bg-[#842849] ${
                          autoplay
                            ? "animate-[textile-slide-progress_4500ms_linear_both] group-hover:[animation-play-state:paused]"
                            : ""
                        }`}
                      />
                    )}
                  </span>
                </button>
              );
            })}
          </div>

          <button
            type="button"
            onClick={() => setAutoplay((previous) => !previous)}
            aria-label={autoplay ? "Pause slideshow" : "Play slideshow"}
            className="absolute right-1 grid size-9 place-items-center rounded-full text-sm font-semibold text-[#842849] hover:bg-[#f8ded8] focus-visible:outline-2 focus-visible:outline-[#842849]"
          >
          </button>
        </div>
      )}
    </section>
  );
}

const Home = () => {
  const { products } = useProducts();

  const slides = [...heroSlides];
  const usedImages = new Set(heroSlides.map(({ src }) => src));

  for (const product of products) {
    const image = typeof product.image === "string" ? product.image.trim() : "";

    if (!image || usedImages.has(image)) continue;

    slides.push({ src: image, alt: product.name });
    usedImages.add(image);

    if (slides.length === heroSlides.length + 2) break;
  }

  return (
    <div id="top" className="min-h-screen bg-[#fff8ec] text-[#362019]">
      <header className="border-b border-[#e4cbbb]">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-x-6 gap-y-4 px-5 py-4 sm:px-8">
          <Link
            to="/"
            className="flex items-center gap-3 font-serif text-xl font-bold"
          >
            <span
              aria-hidden="true"
              className="grid size-10 shrink-0 place-items-center rounded-full bg-[#842849] text-xl text-white"
            >
              ✿
            </span>
            Sri Basava Textiles
          </Link>

          <nav
            aria-label="Main navigation"
            className="flex items-center gap-5 text-sm font-semibold"
          >
            <a href="#about" className="hover:text-[#842849] hover:underline">
              About
            </a>

            <Link
              to="/products"
              className="rounded-full border border-[#842849] px-4 py-2 text-[#842849] hover:bg-[#f8ded8]"
            >
              Products
            </Link>
          </nav>
        </div>
      </header>

      <main className="mx-auto max-w-7xl px-5 sm:px-8">
        <section
          aria-labelledby="hero-heading"
          className="my-5 grid items-center gap-7 rounded-[2rem] border border-[#e4cbbb] bg-gradient-to-br from-[#f9ded7] via-[#f7deda] to-[#ffdf9a] p-4 sm:my-8 sm:p-7 lg:grid-cols-[0.9fr_1.1fr] lg:gap-10 lg:p-10"
        >
          <div className="px-3 py-7 sm:px-5 lg:px-3">
            <p className="mb-4 text-sm font-bold uppercase tracking-widest text-[#842849]">
              Sri Basaveshwara Textiles
            </p>

            <h1
              id="hero-heading"
              className="max-w-[11ch] font-serif text-5xl leading-[0.98] tracking-tight sm:text-6xl xl:text-7xl"
            >
              A little more <em className="text-[#842849]">colour.</em>
            </h1>

            <p className="mt-5 max-w-sm leading-relaxed text-[#674539]">
              From everyday cotton tops and kurtas to sarees for special
              occasions, find something you’ll love to wear.
            </p>

            <Link
              to="/products"
              className="mt-7 inline-flex rounded-full bg-[#842849] px-6 py-3 font-semibold text-white hover:bg-[#651a36] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#842849]"
            >
              Explore products
            </Link>
          </div>

          <HeroSlideshow slides={slides} />
        </section>

        <section
          id="about"
          aria-labelledby="about-heading"
          className="mb-8 grid scroll-mt-5 gap-5 rounded-3xl border border-[#e4cbbb] bg-[#fff0c9] px-6 py-9 sm:px-9 md:grid-cols-2 md:items-center lg:px-12"
        >
          <h2
            id="about-heading"
            className="font-serif text-3xl leading-tight sm:text-4xl"
          >
            About Sri Basaveshwara Textiles
          </h2>

          <p className="max-w-lg leading-relaxed text-[#674539]">
            Looking for a kurta for everyday wear or a saree for a celebration?
            Browse the collection by category, check available sizes, and find a
            colour you love.
          </p>
        </section>
      </main>

      <footer className="border-t border-[#e4cbbb]">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-4 px-5 py-6 text-sm sm:px-8">
          <p>Sri Basaveshwara Textiles</p>
          <a
            href="#top"
            className="font-semibold text-[#842849] hover:underline"
          >
            Back to top
          </a>
        </div>
      </footer>
    </div>
  );
};

export default Home;
