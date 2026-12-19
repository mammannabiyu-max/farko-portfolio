import React from 'react'

const Home = () => {
  return (
    <section className="py-16">
      <div className="max-w-2xl mx-auto text-left">
        {/* Hero Type Treatment - No Image, Pure Typography */}
        <h1 className="text-8xl md:text-10xl font-black text-black mb-8">
          <span className="text-orange-600">FARKO</span>.PORTFOLIO
        </h1>

        {/* Job Title - Brutalist Block */}
        <div className="border-hard bg-black text-white px-6 py-4 mb-12 w-max">
          <span className="text-sm uppercase tracking-wider">FULL-STACK DEVELOPER</span>
        </div>

        {/* Tagline - Clean Typography */}
        <p className="text-lg text-gray-600 mb-12 max-w-md leading-tight">
          Transforming ideas into code. Building digital experiences with precision.
        </p>

        {/* CTA Buttons - Border Hard */}
        <div className="flex flex-col sm:flex-row gap-4 mb-16">
          <a
            href="/projects"
            className="border-hard text-black px-8 py-3 font-bold uppercase tracking-wider text-sm hover:bg-black hover:text-white transition-all duration-100"
          >
            SHOW PROJECTS
          </a>
          <a
            href="/contact"
            className="text-orange-600 border-hard px-8 py-3 font-bold uppercase tracking-wider text-sm hover:text-white hover:bg-orange-600 transition-all duration-100"
          >
            GET IN TOUCH
          </a>
        </div>

        {/* Quick Stats - Numbers as Features */}
        <div className="border-hard bg-gray-50 p-8 grid grid-cols-3 gap-8 max-w-lg">
          <div className="text-center">
            <div className="text-4xl font-black text-black mb-1">5+</div>
            <div className="text-xs uppercase tracking-wider text-gray-600">YEARS</div>
          </div>
          <div className="text-center">
            <div className="text-4xl font-black text-black mb-1">50+</div>
            <div className="text-xs uppercase tracking-wider text-gray-600">PROJECTS</div>
          </div>
          <div className="text-center">
            <div className="text-4xl font-black text-black mb-1">100%</div>
            <div className="text-xs uppercase tracking-wider text-gray-600">SUCCESS</div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Home