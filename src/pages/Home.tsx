import React from 'react'

const Home = () => {
  return (
    <section className="py-16">
      <div className="max-w-4xl mx-auto text-center">
        {/* Hero Image */}
        <div className="mb-10">
          <img
            src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=200&h=200&fit=crop&crop=face&auto=format&q=80"
            alt="Profile"
            className="w-48 h-48 rounded-full mx-auto object-cover shadow-lg"
          />
        </div>

        {/* Name */}
        <h1 className="text-5xl md:text-6xl font-bold text-gray-900 mb-6">
          Hello, I'm <span className="text-primary">Your Name</span>
        </h1>

        {/* Tagline */}
        <p className="text-xl text-gray-600 mb-8 max-w-2xl mx-auto">
          I'm a passionate developer with a keen eye for building beautiful, functional digital experiences.
          Let's build something amazing together.
        </p>

        {/* CTA Buttons */}
        <div className="flex flex-col sm:flex-row gap-4 justify-center mb-12">
          <a
            href="/projects"
            className="inline-block bg-primary text-white px-8 py-3 rounded-lg font-medium hover:bg-blue-700 transition-colors duration-200"
          >
            View My Work
          </a>
          <a
            href="/contact"
            className="inline-block border border-primary text-primary px-8 py-3 rounded-lg font-medium hover:bg-primary hover:text-white transition-colors duration-200"
          >
            Get In Touch
          </a>
        </div>

        {/* Quick Stats */}
        <div className="grid grid-cols-3 gap-8 max-w-3xl mx-auto">
          <div className="text-center">
            <div className="text-3xl font-bold text-primary mb-2">+</div>
            <div className="text-gray-600">Years Experience</div>
          </div>
          <div className="text-center">
            <div className="text-3xl font-bold text-primary mb-2">+50</div>
            <div className="text-gray-600">Projects Completed</div>
          </div>
          <div className="text-center">
            <div className="text-3xl font-bold text-primary mb-2">100%</div>
            <div className="text-gray-600">Client Satisfaction</div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Home