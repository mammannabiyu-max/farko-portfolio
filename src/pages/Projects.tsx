import React from 'react'

const Projects = () => {
  const projects = [
    {
      id: 1,
      title: 'E-Commerce Platform',
      description: 'A full-stack e-commerce solution with modern React frontend and Node.js backend. Features include product management, shopping cart, and secure checkout.',
      image: 'https://images.unsplash.com/course50/w=600&h=400&fit=crop&auto=format&q=80',
      tech: ['React', 'Node.js', 'MongoDB', 'Payment API'],
      demo: '#',
      code: '#',
    },
    {
      id: 2,
      title: 'Task Management App',
      description: 'A collaborative task management tool with real-time updates, drag-and-drop functionality, and team collaboration features built with Vue.js.',
      image: 'https://images.unsplash.com/course51/w=600&h=400&fit=crop&auto=format&q=80',
      tech: ['Vue.js', 'Firebase', 'Tailwind CSS', 'Vue Draggable'],
      demo: '#',
      code: '#',
    },
    {
      id: 3,
      title: 'Weather Dashboard',
      description: 'Interactive weather dashboard that aggregates data from multiple APIs, providing detailed forecasts, maps, and weather alerts in a clean UI.',
      image: 'https://images.unsplash.com/course52/w=600&h=400&fit=crop&auto=format&q=80',
      tech: ['React', 'OpenWeather API', 'Mapbox', 'Chart.js'],
      demo: '#',
      code: '#',
    },
  ]

  return (
    <section className="py-16">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <h2 className="text-4xl font-bold text-gray-900 mb-10 text-center">
          My Projects
        </h2>

        {/* Projects Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project) => (
            <div key={project.id} className="bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-xl transition-shadow duration-200">
              <img
                src={project.image}
                alt={project.title}
                className="w-full h-48 object-cover"
              />
              <div className="p-6">
                <h3 className="text-xl font-bold text-gray-900 mb-3">{project.title}</h3>
                <p className="text-gray-600 text-sm mb-4 line-clamp-3">{project.description}</p>

                {/* Tech Stack */}
                <div className="flex flex-wrap gap-2 mb-6">
                  {project.tech.map((tech, index) => (
                    <span key={index} className="text-xs bg-gray-100 text-gray-700 px-2 py-1 rounded">
                      {tech}
                    </span>
                  ))}
                </div>

                {/* Actions */}
                <div className="flex gap-3">
                  <a
                    href={project.demo}
                    className="flex-1 text-center text-sm font-medium text-primary hover:underline bg-primary/5 px-3 py-2 rounded-lg"
                  >
                    Live Demo
                  </a>
                  <a
                    href={project.code}
                    className="flex-1 text-center text-sm font-medium text-gray-700 hover:underline border border-gray-300 px-3 py-2 rounded-lg"
                  >
                    Source Code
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