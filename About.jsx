import React from 'react'

export default function About() {
  return (
    <section id="about" className="py-20 bg-white">
      <div className="container mx-auto px-4">
        <h2 className="text-4xl font-bold text-center mb-12">
          <span className="bg-gradient-to-r from-purple-600 to-blue-500 bg-clip-text text-transparent">
            About Me
          </span>
        </h2>
        
        <div className="max-w-3xl mx-auto">
          <p className="text-gray-600 text-lg mb-6">
            I'm a passionate full-stack web developer and AI/ML engineer on a journey to build robust 
            and scalable applications. I enjoy turning ideas into functional, beautiful, and 
            user-friendly digital experiences using modern technologies.
          </p>
          
          <p className="text-gray-600 text-lg mb-6">
            Currently focused on AI/ML, Generative AI, and the MERN stack. I enjoy solving problems 
            and building projects that make a difference.
          </p>
          
          <div className="grid grid-cols-2 gap-4 mt-8">
            <div className="border-b border-gray-200 pb-2">
              <span className="font-semibold text-gray-800">Name:</span>
              <span className="text-gray-600 ml-2">Laxmipriya Rout</span>
            </div>
            <div className="border-b border-gray-200 pb-2">
              <span className="font-semibold text-gray-800">Email:</span>
              <span className="text-gray-600 ml-2">routlaxmipriya121@gmail.com</span>
            </div>
            <div className="border-b border-gray-200 pb-2">
              <span className="font-semibold text-gray-800">Location:</span>
              <span className="text-gray-600 ml-2">Bhubaneswar, India</span>
            </div>
            <div className="border-b border-gray-200 pb-2">
              <span className="font-semibold text-gray-800">Status:</span>
              <span className="text-gray-600 ml-2">Student</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}