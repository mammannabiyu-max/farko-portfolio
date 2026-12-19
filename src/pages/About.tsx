import React from 'react'

const About = () => {
  return (
    <section className="py-16">
      <div className="max-w-4xl mx-auto">
        {/* Header - Brutalist Style */}
        <h2 className="text-4xl font-black text-black mb-10 text-left uppercase tracking-wider">
          ABOUT
        </h2>

        {/* Content Block - No Rounded Corners */}
        <div className="border-hard bg-white p-12">
          {/* Bio Text - Clean and Direct */}
          <h3 className="text-2xl font-black text-black mb-6 uppercase tracking-wider">
            I'M A DEVELOPER.
          </h3>
          <p className="text-base text-gray-700 leading-relaxed mb-8">
            I turn ideas into code. I believe in building software that solves real problems with elegant, clean solutions.
          </p>

          {/* Skills - Grid Layout */}
          <div className="mb-12">
            <h3 className="text-xl font-black text-black mb-6 uppercase tracking-wider">SKILLS</h3>
            <div className="grid grid-cols-3 gap-4">
              {['React', 'TypeScript', 'Node.js', 'Python', 'Tailwind', 'Vite', 'Git', 'SQL'].map((skill, index) => (
                <div key={index} className="border-hard bg-gray-50 px-4 py-3 text-center text-sm font-bold">
                  {skill}
                </div>
              ))}
            </div>
          </div>

          {/* Experience Timeline - Brutalist List */}
          <div>
            <h3 className="text-xl font-black text-black mb-6 uppercase tracking-wider">EXPERIENCE</h3>
            <div className="space-y-6">
              <div>
                <div className="text-sm uppercase tracking-wider text-gray-600 mb-1">SENIOR DEVELOPER</div>
                <div className="text-sm text-gray-700">Tech Company Inc. | 2022 - Present</div>
              </div>
              <div>
                <div className="text-sm uppercase tracking-wider text-gray-600 mb-1">SOFTWARE ENGINEER</div>
                <div className="text-sm text-gray-700">Startup Labs | 2020 - 2022</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default About