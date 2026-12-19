import React from 'react'
import { BrowserRouter as Router, Routes, Route, NavLink } from 'react-router-dom'
import Home from './pages/Home'
import About from './pages/About'
import Projects from './pages/Projects'
import Contact from './pages/Contact'

function App() {
  const navLinks = [
    { name: 'HOME', path: '/' },
    { name: 'ABOUT', path: '/about' },
    { name: 'PROJECTS', path: '/projects' },
    { name: 'CONTACT', path: '/contact' },
  ]

  return (
    <Router>
      <div className="min-h-screen bg-white text-black">
        {/* Navigation - Brutalist Border */}
        <nav className="sticky top-0 z-50 bg-white border-hard">
          <div className="container mx-auto px-8 py-4">
            <div className="flex justify-between items-center">
              <div className="text-1xl font-bold text-black uppercase tracking-wider">
                My Portfolio
              </div>
              <div className="hidden md:flex space-x-12">
                {navLinks.map((link) => (
                  <NavLink
                    key={link.path}
                    to={link.path}
                    className={({ isActive }) =>
                      `font-bold text-xs uppercase tracking-wider transition-all duration-100 ${
                        isActive
                          ? 'text-orange-600 border-hard border-orange-600'
                          : 'text-black hover:text-orange-600'
                      }`
                    }
                  >
                    {link.name}
                  </NavLink>
                ))}
              </div>
              {/* Mobile menu */}
              <div className="md:hidden">
                <div className="flex flex-col space-y-3">
                  {navLinks.map((link) => (
                    <NavLink
                      key={link.path}
                      to={link.path}
                      className={({ isActive }) =>
                        `font-bold text-xs uppercase tracking-wider transition-all duration-100 ${
                          isActive ? 'text-orange-600' : 'text-black hover:text-orange-600'
                        }`
                      }
                      >
                      {link.name}
                    </NavLink>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </nav>

        {/* Main content - Full bleed */}
        <main className="container mx-auto px-8 py-16">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/about" element={<About />} />
            <Route path="/projects" element={<Projects />} />
            <Route path="/contact" element={<Contact />} />
          </Routes>
        </main>

        {/* Footer */}
        <footer className="bg-white border-hard mt-auto">
          <div className="container mx-auto px-8 py-6 text-center text-xs uppercase tracking-wider">
            <span className="text-black">© </span>
            <span>{new Date().getFullYear()}</span>
            <span className="mx-2">|</span>
            <span className="text-black">ALL RIGHTS RESERVED</span>
          </div>
        </footer>
      </div>
    </Router>
  )
}

export default App