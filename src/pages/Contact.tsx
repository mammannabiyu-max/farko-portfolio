import React, { useState } from 'react'

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: '',
  })

  const [isSubmitted, setIsSubmitted] = useState(false)

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    })
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    setIsSubmitted(true)
    setFormData({ name: '', email: '', message: '' })
    setTimeout(() => setIsSubmitted(false), 3000)
  }

  return (
    <section className="py-16">
      <div className="max-w-4xl mx-auto">
        {/* Header - Brutalist Style */}
        <h2 className="text-4xl font-black text-black mb-10 text-left uppercase tracking-wider">
          CONTACT
        </h2>

        {/* Content Block - No Rounded Corners */}
        <div className="border-hard bg-white p-12">
          {/* Contact Info */}
          <div className="text-center mb-12">
            <p className="text-base text-gray-700">
              Let's build something amazing together. Drop me a message and I'll get back to you promptly.
            </p>
          </div>

          {/* Contact Details - Simple List */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
            <div className="text-center">
              <div className="text-sm uppercase tracking-wider text-gray-600 mb-2">EMAIL</div>
              <div className="text-sm text-black font-bold break-all">hello@example.com</div>
            </div>
            <div className="text-center">
              <div className="text-sm uppercase tracking-wider text-gray-600 mb-2">PHONE</div>
              <div className="text-sm text-black font-bold">+1 (555) 123-4567</div>
            </div>
            <div className="text-center">
              <div className="text-sm uppercase tracking-wider text-gray-600 mb-2">LOCATION</div>
              <div className="text-sm text-black font-bold">San Francisco, CA</div>
            </div>
          </div>

          {/* Contact Form - Brutalist Inputs */}
          <form onSubmit={handleSubmit} className="space-y-8">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div>
                <label htmlFor="name" className="block text-xs uppercase tracking-wider text-gray-600 mb-2">
                  NAME
                </label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                  className="w-full border-hard bg-white px-4 py-3 text-sm font-bold focus:outline-none focus:ring-2 focus:ring-black"
                  placeholder="Your name"
                />
              </div>
              <div>
                <label htmlFor="email" className="block text-xs uppercase tracking-wider text-gray-600 mb-2">
                  EMAIL
                </label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                  className="w-full border-hard bg-white px-4 py-3 text-sm font-bold focus:outline-none focus:ring-2 focus:ring-black"
                  placeholder="your@email.com"
                />
              </div>
            </div>

            <div>
              <label htmlFor="message" className="block text-xs uppercase tracking-wider text-gray-600 mb-2">
                MESSAGE
              </label>
              <textarea
                id="message"
                name="message"
                value={formData.message}
                onChange={handleChange}
                required
                rows={6}
                className="w-full border-hard bg-white px-4 py-3 text-sm font-bold resize-y focus:outline-none focus:ring-2 focus:ring-black"
                placeholder="Your message..."
              />
            </div>

            <button
              type="submit"
              className="border-hard text-black font-bold uppercase tracking-wider text-sm py-3 px-12 hover:bg-black hover:text-white transition-all duration-100"
            >
              SEND MESSAGE
            </button>

            {/* Success Message - Brutalist Style */}
            {isSubmitted && (
              <div className="border-hard bg-gray-50 p-4 text-center text-sm font-bold uppercase tracking-wider">
                THANK YOU! MESSAGE SENT.
              </div>
            )}
          </form>
        </div>
      </div>
    </section>
  )
}

export default Contact