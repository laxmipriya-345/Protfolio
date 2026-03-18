import React from 'react'
import { motion } from 'framer-motion'

export default function SimpleHero() {
  return (
    <section id="home" className="min-h-screen flex items-center justify-center pt-20 bg-gradient-to-r from-purple-100 to-blue-100">
      <div className="container mx-auto px-4 text-center">
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="text-5xl md:text-6xl font-bold text-gray-800 mb-4"
        >
          Laxmipriya Rout
        </motion.h1>
        <motion.h2
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.2 }}
          className="text-2xl text-purple-600 mb-6"
        >
          Full Stack Developer
        </motion.h2>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="flex gap-4 justify-center"
        >
          <a href="#projects" className="px-8 py-3 bg-purple-600 text-white rounded-full hover:bg-purple-700 transition">
            View Projects
          </a>
          <a href="#contact" className="px-8 py-3 border-2 border-purple-600 text-purple-600 rounded-full hover:bg-purple-50 transition">
            Contact Me
          </a>
        </motion.div>
      </div>
    </section>
  )
}