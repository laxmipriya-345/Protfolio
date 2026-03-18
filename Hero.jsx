import React, { useEffect, useState } from 'react'

export default function Hero() {
  const [displayText, setDisplayText] = useState('')
  const [roleIndex, setRoleIndex] = useState(0)
  const [isDeleting, setIsDeleting] = useState(false)
  
  const roles = [
    "Full Stack Developer",
    "AI/ML Engineer",
    "GenAI Researcher",
    "3D Portfolio Creator"
  ]

  useEffect(() => {
    let timeout
    
    const currentText = roles[roleIndex]
    
    if (!isDeleting && displayText.length < currentText.length) {
      timeout = setTimeout(() => {
        setDisplayText(currentText.slice(0, displayText.length + 1))
      }, 100)
    } else if (!isDeleting && displayText.length === currentText.length) {
      timeout = setTimeout(() => setIsDeleting(true), 1500)
    } else if (isDeleting && displayText.length > 0) {
      timeout = setTimeout(() => {
        setDisplayText(currentText.slice(0, displayText.length - 1))
      }, 50)
    } else if (isDeleting && displayText.length === 0) {
      setIsDeleting(false)
      setRoleIndex((prev) => (prev + 1) % roles.length)
    }
    
    return () => clearTimeout(timeout)
  }, [displayText, roleIndex, isDeleting])

  const scrollToSection = (sectionId) => {
    const element = document.getElementById(sectionId)
    if (element) {
      const offset = 80
      window.scrollTo({
        top: element.offsetTop - offset,
        behavior: 'smooth'
      })
    }
  }

  return (
    <section id="home" className="pt-24 pb-16 min-h-screen flex items-center justify-center bg-gradient-to-br from-purple-50 via-white to-blue-50">
      <div className="container mx-auto px-4">
        <div className="text-center">
          <div className="inline-block px-4 py-2 bg-purple-100 text-purple-600 rounded-full text-sm font-semibold mb-6">
            🚀 Welcome to My Portfolio
          </div>

          <h1 className="text-5xl md:text-6xl font-bold mb-4">
            <span className="bg-gradient-to-r from-purple-600 to-blue-500 bg-clip-text text-transparent">
              Laxmipriya Rout
            </span>
          </h1>
          
          <h2 className="text-xl md:text-2xl text-gray-600 mb-6 h-12">
            <span className="font-semibold text-purple-600">{displayText}</span>
            <span className="animate-pulse">|</span>
          </h2>
          
          <p className="text-gray-600 text-lg mb-8 max-w-2xl mx-auto">
            Building intelligent AI systems, 3D web experiences, and scalable applications 
            with cutting-edge technologies. B.Tech CS student with 9.5 CGPA.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center mb-8">
            <button 
              onClick={() => scrollToSection('projects')}
              className="px-8 py-3 bg-gradient-to-r from-purple-600 to-blue-500 text-white rounded-full font-semibold shadow-lg hover:shadow-xl transform hover:-translate-y-1 transition-all"
            >
              View Projects
            </button>
            <button 
              onClick={() => scrollToSection('contact')}
              className="px-8 py-3 border-2 border-purple-600 text-purple-600 rounded-full font-semibold hover:bg-purple-50 transform hover:-translate-y-1 transition-all"
            >
              Contact Me
            </button>
          </div>

          <div className="flex gap-8 justify-center mb-8">
            <div>
              <div className="text-3xl font-bold text-purple-600">10+</div>
              <div className="text-gray-500">Projects</div>
            </div>
            <div>
              <div className="text-3xl font-bold text-purple-600">98%</div>
              <div className="text-gray-500">Accuracy</div>
            </div>
            <div>
              <div className="text-3xl font-bold text-purple-600">9.5</div>
              <div className="text-gray-500">CGPA</div>
            </div>
          </div>

          <div className="flex gap-4 justify-center">
            <a href="https://github.com/laxmipriya-345" target="_blank" rel="noopener noreferrer"
               className="w-10 h-10 bg-white rounded-full flex items-center justify-center text-purple-600 shadow-md hover:bg-purple-600 hover:text-white transition-all">
              <i className="fab fa-github"></i>
            </a>
            <a href="https://www.linkedin.com/in/laxmipriya-rout-6b9b6a292/" target="_blank" rel="noopener noreferrer"
               className="w-10 h-10 bg-white rounded-full flex items-center justify-center text-purple-600 shadow-md hover:bg-purple-600 hover:text-white transition-all">
              <i className="fab fa-linkedin-in"></i>
            </a>
            <a href="mailto:routlaxmipriya121@gmail.com"
               className="w-10 h-10 bg-white rounded-full flex items-center justify-center text-purple-600 shadow-md hover:bg-purple-600 hover:text-white transition-all">
              <i className="fas fa-envelope"></i>
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}