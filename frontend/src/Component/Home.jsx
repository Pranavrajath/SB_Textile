import { useEffect, useLayoutEffect, useMemo, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { useProducts } from "../Context/ProductsContext.jsx";

let handledHomeReload = false;

const arrivalPriceFormatter = new Intl.NumberFormat("en-IN", {
  style: "currency",
  currency: "INR",
  minimumFractionDigits: 0,
  maximumFractionDigits: 2,
});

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
      className="group w-full min-w-0 rounded-3xl bg-[#fff8ec] p-2.5 shadow-lg sm:p-3"
    >
      <style>{`
        @keyframes textile-slide-progress {
          from { transform: scaleX(0); }
          to { transform: scaleX(1); }
        }
      `}</style>

      <div className="relative aspect-[4/3] sm:aspect-[16/10] lg:aspect-[5/4] overflow-hidden rounded-2xl bg-[#ead0c8]">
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
        <div className="grid min-h-12 grid-cols-[minmax(0,1fr)_auto] items-center gap-1 pt-2">
          <div
            role="group"
            aria-label="Choose a photo"
            className="flex min-w-0 flex-wrap items-center justify-center"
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
                  className="flex min-h-11 min-w-7 items-center justify-center rounded-full px-1 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#842849]"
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
            className="grid size-11 place-items-center rounded-full text-sm font-semibold text-[#842849] hover:bg-[#f8ded8] focus-visible:outline-2 focus-visible:outline-[#842849]"
          >
            <span aria-hidden="true">{autoplay ? "Ⅱ" : "▶"}</span>
          </button>
        </div>
      )}
    </section>
  );
}

const Home = () => {
  const { products } = useProducts();
  const mainRef = useRef(null);
  const shouldResetScroll = useRef(null);

  const { newArrivals, slides } = useMemo(() => {
    const newArrivals = [...products]
      .sort((first, second) => {
        const firstDate = Date.parse(first.createdAt) || 0;
        const secondDate = Date.parse(second.createdAt) || 0;

        return secondDate - firstDate;
      })
      .slice(0, 4);

    const slides = [...heroSlides];
    const usedImages = new Set(heroSlides.map(({ src }) => src));

    for (const product of products) {
      const image =
        typeof product.image === "string" ? product.image.trim() : "";
      if (!image || usedImages.has(image)) continue;

      slides.push({ src: image, alt: product.name });
      usedImages.add(image);

      if (slides.length === heroSlides.length + 2) break;
    }

    return { newArrivals, slides };
  }, [products]);

  useLayoutEffect(() => {
    const previousRestoration = window.history.scrollRestoration;
    window.history.scrollRestoration = "manual";

    if (shouldResetScroll.current === null) {
      const navigation = window.performance.getEntriesByType("navigation")[0];
      shouldResetScroll.current =
        !handledHomeReload && navigation?.type === "reload";
      handledHomeReload = true;
    }

    function resetScrollOnReload() {
      const { pathname, search, hash } = window.location;

      // A saved section anchor can also scroll the page on reload.
      if (hash) {
        window.history.replaceState(
          window.history.state,
          "",
          pathname + search,
        );
      }

      window.scrollTo({ top: 0, left: 0, behavior: "instant" });
    }

    function handlePageShow(event) {
      if (!event.persisted) resetScrollOnReload();
    }

    if (shouldResetScroll.current) {
      resetScrollOnReload();

      if (document.readyState !== "complete") {
        window.addEventListener("pageshow", handlePageShow, { once: true });
      }
    }

    return () => {
      window.removeEventListener("pageshow", handlePageShow);
      window.history.scrollRestoration = previousRestoration;
    };
  }, []);

  useEffect(() => {
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (!("IntersectionObserver" in window) || reducedMotion.matches) return;

    const sections = mainRef.current?.querySelectorAll("[data-scroll-reveal]");
    if (!sections) return;

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;

          observer.unobserve(entry.target);

          if (!reducedMotion.matches) {
            entry.target.animate?.([{ opacity: 0 }, { opacity: 1 }], {
              duration: 500,
              easing: "ease-out",
            });
          }
        }
      },
      { threshold: 0.1 },
    );

    for (const section of sections) {
      if (section.getBoundingClientRect().top >= window.innerHeight) {
        observer.observe(section);
      }
    }

    return () => observer.disconnect();
  }, []);

  return (
    <div id="top" className="flex min-h-screen flex-col">
      <main
        ref={mainRef}
        className="mx-auto w-full min-w-0 max-w-7xl px-4 sm:px-8"
      >
        <section
          aria-labelledby="hero-heading"
          className="my-5 grid items-center gap-4 rounded-3xl sm:gap-7 border border-[#e4cbbb] bg-gradient-to-br from-[#f9ded7] via-[#f7deda] to-[#ffdf9a] p-4 sm:my-8 sm:p-7 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] lg:gap-10 lg:p-10"
        >
          <div className="min-w-0 px-1 py-5 sm:px-5 sm:py-7 lg:px-3">
            <p className="mb-4 text-sm font-bold uppercase tracking-widest text-[#842849]">
              Sri Basaveshwara Textiles
            </p>

            <h1
              id="hero-heading"
              className="max-w-[13ch] font-serif text-[clamp(2.25rem,8vw,3rem)] leading-[0.98] tracking-tight sm:text-6xl xl:text-7xl"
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
          id="collections"
          data-scroll-reveal
          aria-labelledby="collections-heading"
          className="mb-8 scroll-mt-36 rounded-3xl border border-[#e4cbbb] bg-[#f7deda] px-3 py-6 sm:scroll-mt-24 sm:px-9 lg:px-12"
        >
          <div className="flex flex-wrap items-end justify-between gap-4">
            <h2
              id="collections-heading"
              className="font-serif text-3xl leading-tight sm:text-4xl"
            >
              New &amp; featured arrivals
            </h2>

            <Link
              to="/products"
              className="rounded-full bg-[#842849] px-5 py-2.5 font-semibold text-white hover:bg-[#651a36] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#842849]"
            >
              View all products
            </Link>
          </div>

          {newArrivals.length > 0 && (
            <div className="mt-6 grid items-start grid-cols-1 gap-3 min-[480px]:grid-cols-2 sm:gap-4 lg:grid-cols-4">
              {newArrivals.map((product) => {
                const sizes = Array.isArray(product.sizes) ? product.sizes : [];
                const unit = product.unit === "meter" ? "metre" : product.unit;
                const hasRating =
                  Number.isFinite(product.rating) && product.ratingCount !== 0;

                return (
                  <article
                    key={product._id}
                    className="min-w-0 overflow-hidden rounded-2xl border border-[#e4cbbb] bg-[#fff8ec]"
                  >
                    <div className="relative grid aspect-[4/5] place-items-center bg-[#f3e0d5]">
                      <span className="text-sm text-[#674539]">
                        Photo unavailable
                      </span>

                      {product.image && (
                        <img
                          key={product.image}
                          src={product.image}
                          alt={product.name}
                          loading="lazy"
                          decoding="async"
                          onError={(event) =>
                            event.currentTarget.classList.add("hidden")
                          }
                          className="absolute inset-0 h-full w-full object-cover"
                        />
                      )}
                    </div>

                    <div className="p-4">
                      <p className="text-sm font-semibold text-[#842849]">
                        {product.category}
                      </p>

                      <h3 className="mt-1 font-serif text-lg leading-snug [overflow-wrap:anywhere] sm:text-xl">
                        {product.name}
                      </h3>

                      <p className="mt-2 text-lg font-bold">
                        {arrivalPriceFormatter.format(product.price)}
                        {unit && (
                          <span className="ml-1.5 text-sm font-normal text-[#674539]">
                            per {unit}
                          </span>
                        )}
                      </p>

                      <details className="group mt-4 border-t border-[#e4cbbb] pt-3">
                        <summary className="cursor-pointer rounded text-sm font-semibold text-[#842849] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#842849]">
                          <span className="group-open:hidden">
                            View details
                          </span>
                          <span className="hidden group-open:inline">
                            Hide details
                          </span>
                          <span className="sr-only"> for {product.name}</span>
                        </summary>

                        <dl className="mt-4 space-y-3 text-sm text-[#674539] [overflow-wrap:anywhere]">
                          <div>
                            <dt className="font-semibold text-[#362019]">
                              Available sizes
                            </dt>
                            <dd className="mt-1">
                              {sizes.length > 0
                                ? sizes.join(", ")
                                : "Size information unavailable"}
                            </dd>
                          </div>

                          <div>
                            <dt className="font-semibold text-[#362019]">
                              Customer rating
                            </dt>
                            <dd className="mt-1">
                              {hasRating ? (
                                <>
                                  {product.rating.toFixed(1)} out of 5
                                  {Number.isFinite(product.ratingCount) && (
                                    <>
                                      {" "}
                                      ·{" "}
                                      {product.ratingCount.toLocaleString(
                                        "en-IN",
                                      )}{" "}
                                      {product.ratingCount === 1
                                        ? "rating"
                                        : "ratings"}
                                    </>
                                  )}
                                </>
                              ) : (
                                "No ratings yet"
                              )}
                            </dd>
                          </div>
                        </dl>
                      </details>
                    </div>
                  </article>
                );
              })}
            </div>
          )}
        </section>
        <section
          id="about"
          data-scroll-reveal
          aria-labelledby="about-heading"
          className="mb-8 grid scroll-mt-36 sm:scroll-mt-24 gap-5 rounded-3xl border border-[#e4cbbb] bg-[#fff0c9] px-4 py-6 sm:px-9 sm:py-9 md:grid-cols-2 md:items-center lg:px-12"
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
        <section
          id="shopping-guide"
          data-scroll-reveal
          aria-labelledby="shopping-guide-heading"
          className="mb-8 grid scroll-mt-36 gap-6 rounded-3xl border border-[#e4cbbb] bg-white px-4 py-6 sm:scroll-mt-24 sm:px-9 sm:py-9 md:grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)] lg:px-12"
        >
          <div>
            <h2
              id="shopping-guide-heading"
              className="font-serif text-3xl leading-tight sm:text-4xl"
            >
              Shopping guide
            </h2>

            <p className="mt-3 max-w-sm text-[#674539]">
              Find your size and compare prices before choosing what to wear.
            </p>
          </div>

          <div className="divide-y divide-[#e4cbbb]">
            <details className="py-3">
              <summary className="cursor-pointer font-semibold text-[#842849]">
                Where can I see available sizes?
              </summary>
              <p className="mt-2 text-[#674539]">
                Open Products and check the available sizes on each item. Use
                the size filter to narrow down the collection.
              </p>
            </details>

            <details className="py-3">
              <summary className="cursor-pointer font-semibold text-[#842849]">
                What does the price cover?
              </summary>
              <p className="mt-2 text-[#674539]">
                Check the unit beside the price. It tells you whether the price
                is per piece, per set, or per metre.
              </p>
            </details>

            <details className="py-3">
              <summary className="cursor-pointer font-semibold text-[#842849]">
                How can I find a particular item?
              </summary>
              <p className="mt-2 text-[#674539]">
                Search by product name or use the category filter on the
                Products page to browse sarees, tops, kurtas, and more.
              </p>
            </details>
          </div>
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
