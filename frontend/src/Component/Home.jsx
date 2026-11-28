import React from 'react'

const Home = () => {
  return (
    <div id="top" className="min-h-screen bg-[#fff8ec] text-[#362019]">
      <header className="border-b border-[#e4cbbb]">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-4 px-5 py-5 sm:px-8">
          <a href="#top" className="flex items-center gap-3 font-serif text-xl font-bold">
            <span
              aria-hidden="true"
              className="grid size-10 place-items-center rounded-full bg-[#842849] text-xl text-white"
            >
              ✿
            </span>
            Sri Basaveshwara Textiles
          </a>

          <nav aria-label="Main navigation" className="flex gap-6 text-sm font-semibold">
            <a href="#fabrics" className="hover:text-[#842849] hover:underline">
              Fabrics
            </a>
            <a href="#about" className="hover:text-[#842849] hover:underline">
              About
            </a>
          </nav>
        </div>
      </header>

      <main>
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <section
            aria-labelledby="hero-heading"
            className="mt-6 grid overflow-hidden rounded-3xl bg-[#f7deda] md:grid-cols-2"
          >
            <div className="self-center px-7 py-12 sm:p-12 lg:p-16">
              <p className="mb-4 text-sm font-bold uppercase tracking-widest text-[#842849]">
                Sri Basaveshwara Textiles
              </p>

              <h1
                id="hero-heading"
                className="font-serif text-5xl leading-none tracking-tight sm:text-6xl lg:text-7xl"
              >
                A little more{" "}
                <em className="text-[#842849]">colour.</em>
              </h1>

              <p className="mt-5 max-w-sm leading-relaxed">
                Find inspiration for the clothes you live in and the occasions
                you dress up for.
              </p>

              <a
                href="#fabrics"
                className="mt-7 inline-flex rounded-full bg-[#842849] px-6 py-3 font-semibold text-white transition-colors hover:bg-[#651a36] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#842849]"
              >
                Explore fabrics
              </a>
            </div>

            <img
              src="/textiles.webp"
              alt="Colourful folded textiles with gold woven borders in warm sunlight"
              width="1200"
              height="800"
              className="h-72 w-full object-cover md:h-full md:min-h-[480px]"
            />
          </section>

          <section id="fabrics" aria-labelledby="fabrics-heading" className="scroll-mt-6 py-14 sm:py-20">
            <h2 id="fabrics-heading" className="text-center font-serif text-4xl sm:text-5xl">
              Find your fabric
            </h2>
            <p className="mt-3 text-center text-[#674539]">
              Start with what you’d love to wear or make.
            </p>

            <div className="mt-8 grid gap-4 md:grid-cols-3">
              <article className="rounded-2xl bg-[#ffe4a7] p-6 sm:p-8">
                <h3 className="font-serif text-2xl">Everyday cottons</h3>
                <p className="mt-3 leading-relaxed">
                  Think easy kurtas, roomy shirts and pieces made for sunny days.
                </p>
              </article>

              <article className="rounded-2xl bg-[#f8ded8] p-6 sm:p-8">
                <h3 className="font-serif text-2xl">Dress materials</h3>
                <p className="mt-3 leading-relaxed">
                  Play with prints and colours for an outfit tailored to you.
                </p>
              </article>

              <article className="rounded-2xl bg-[#eedcec] p-6 sm:p-8">
                <h3 className="font-serif text-2xl">Festive weaves</h3>
                <p className="mt-3 leading-relaxed">
                  Rich colours and woven borders for celebrations big and small.
                </p>
              </article>
            </div>
          </section>
        </div>

        <section id="about" aria-labelledby="about-heading" className="bg-[#ffca68]">
          <div className="mx-auto grid max-w-7xl items-center gap-5 px-5 py-12 sm:px-8 md:grid-cols-2">
            <h2 id="about-heading" className="font-serif text-4xl sm:text-5xl">
              Sri Basaveshwara Textiles
            </h2>
            <p className="max-w-md leading-relaxed">
              Welcome to Sri Basaveshwara Textiles. Whether you have an outfit in mind
              or are just looking for a colour you love, make yourself at home.
            </p>
          </div>
        </section>
      </main>

      <footer className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-4 px-5 py-6 text-sm sm:px-8">
        <p>Sri Basaveshwara Textiles</p>
        <a href="#top" className="font-semibold text-[#842849] hover:underline">
          Back to top
        </a>
      </footer>
    </div>
  )

}

export default Home