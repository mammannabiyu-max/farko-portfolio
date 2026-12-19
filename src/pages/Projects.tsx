import React from 'react'

const Projects = () => {
  const projects = [
    {
      id: 1,
      title: 'E-COMMERCE PLATFORM',
      description: 'Full-stack e-commerce platform with React frontend, Node.js backend, and secure checkout.',
      image: 'https://images.unsplash.com/course50/w=600&h=400&fit=crop&auto=format&q=80',
      tech: ['React', 'Node.js', 'MongoDB', 'Payment API'],
      demo: '#',
      code: '#',
    },
    {
      id: 2,
      title: 'TASK MANAGEMENT APP',
      description: 'Collaborative task manager with real-time updates, drag-and-drop, and team features built with Vue.js.',
      image: 'https://images.unsplash.com/course51/w=600&h=400&fit=crop&auto=format&q=80',
      tech: ['Vue.js', 'Firebase', 'Tailwind', 'Vue Draggable'],
      demo: '#',
      code: '#',
    },
    {
      id: 3,
      title: 'WEATHER DASHBOARD',
      description: 'Interactive weather dashboard aggregating data from multiple APIs with maps and forecasts.',
      image: 'https://images.unsplash.com/course52/w=600&h=400&fit=crop&auto=format&q=80',
      tech: ['React', 'OpenWeather', 'Mapbox', 'Chart.js'],
      demo: '#',
      code: '#',
    },
  ]

  return (
    <section className="py-16">
      <div className="max-w-4xl mx-auto">
        {/* Header - Brutalist Style */}
        <h2 className="text-4xl font-black text-black mb-10 text-left uppercase tracking-wider">
          PROJECTS
        </h2>

        {/* Projects Grid - Hard Edges */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project) => (
            <div key={project.id} className="border-hard bg-white overflow-hidden hover:shadow-none transition-all duration-100">
              <img
                src={project.image}
                alt={project.title}
                className="w-full h-48 object-cover"
              />
              <div className="p-6">
                <h3 className="text-xl font-black text-black mb-3 uppercase tracking-wider">{project.title}</h3>
                <p className="text-sm text-gray-700 mb-4 leading-relaxed">{project.description}</p>

                {/* Tech Stack - Hard Boxes */}
                <div className="flex flex-wrap gap-2 mb-6">
                  {project.tech.map((tech, index) => (
                    <span key={index} className="text-xs border-hard bg-gray-50 px-2 py-1 font-bold uppercase tracking-wider">
                      {tech}
                    </span>
                  ))}
                </div>

                {/* Actions - Brutalist Links */}
                <div className="flex gap-3">
                  <a
                    href={project.demo}
                    className="flex-1 text-center text-sm font-bold text-black border-hard py-2 px-3 hover:bg-black hover:text-white transition-all duration-100 uppercase tracking-wider"
                  >
                    LIVE DEMO
                  </a>
                  <a
                    href={project.code}
                    className="flex-1 text-center text-sm font-bold text-black border-hard py-2 px-3 hover:bg-black hover:text-white transition-all duration-100 uppercase tracking-wider"
                  >
                    CODE
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Projects