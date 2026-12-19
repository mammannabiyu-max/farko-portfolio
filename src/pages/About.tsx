import React from 'react'

const About = () => {
  return (
    <section className="py-16">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <h2 className="text-4xl font-bold text-gray-900 mb-10 text-center">
          About Me
        </h2>

        {/* Content */}
        <div className="bg-white rounded-xl shadow-lg p-8 md:p-12">
          {/* Bio Image */}
          <div className="flex flex-col md:flex-row items-center mb-10">
            <div className="mb-6 md:mb-0 md:mr-8">
              <img
                src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=200&h=200&fit=crop&crop=face&auto=format&q=80"
                alt="Profile"
                className="w-48 h-48 rounded-full object-cover shadow-md"
              />
            </div>

            {/* Bio Text */}
            <div>
              <h3 className="text-2xl font-bold text-gray-900 mb-4">
                I'm a passionate developer
              </h3>
              <p className="text-gray-600 leading-relaxed mb-4">
                I'm a full-stack developer with a background in Computer Science. I love turning ideas into reality through clean, efficient code.
                When I'm not coding, you can find me hiking, reading tech blogs, or experimenting with new recipes in the kitchen.
              </p>
              <p className="text-gray-600 leading-relaxed">
                My approach is simple: build products that solve real problems with elegant solutions. I believe in the power of good design
                and thoughtful engineering to create meaningful user experiences.
              </p>
            </div>
          </div>

          {/* Skills */}
          <div className="mb-10">
            <h3 className="text-xl font-bold text-gray-900 mb-6">Skills & Expertise</h3>
            <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
              {['React', 'TypeScript', 'Node.js', 'Python', 'Tailwind CSS', 'Next.js', 'Vue.js', 'GraphQL', 'MongoDB', 'SQL', 'AWS', 'Docker'].map((skill, index) => (
                <div key={index} className="bg-gray-50 px-4 py-3 rounded-lg text-center">
                  <span className="text-gray-800 font-medium">{skill}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Education & Experience */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {/* Education */}
            <div>
              <h3 className="text-xl font-bold text-gray-900 mb-4">Education</h3>
              <div className="border-l-4 border-primary pl-4">
                <h4 className="text-lg font-medium text-gray-900">Bachelor of Science in Computer Science</h4>
                <p className="text-gray-600 text-sm">University of Technology, 2018-2022</p>
              </div>
            </div>

            {/* Experience */}
            <div>
              <h3 className="text-xl font-bold text-gray-900 mb-4">Experience</h3>
              <div className="border-l-4 border-primary pl-4">
                <h4 className="text-lg font-medium text-gray-900">Senior Developer</h4>
                <p className="text-gray-600 text-sm">Tech Company Inc., 2022-Present</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default About