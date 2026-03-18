import React from 'react'
import { motion } from 'framer-motion'

export default function Skills() {
  const skillCategories = [
    {
      title: "Programming Languages",
      icon: "💻",
      color: "from-blue-500 to-cyan-500",
      skills: ["Python", "Java", "JavaScript", "TypeScript", "SQL"]
    },
    {
      title: "Machine Learning & AI",
      icon: "🤖",
      color: "from-purple-500 to-pink-500",
      skills: [
        "Machine Learning",
        "Deep Learning",
        "NLP",
        "Large Language Models",
        "RAG",
        "Agentic AI",
        "Computer Vision",
        "Explainable AI"
      ]
    },
    {
      title: "Frameworks & Libraries",
      icon: "⚛️",
      color: "from-green-500 to-teal-500",
      skills: [
        "TensorFlow",
        "PyTorch",
        "Scikit-learn",
        "Keras",
        "OpenCV",
        "LangChain",
        "LangGraph",
        "Pandas",
        "NumPy"
      ]
    },
    {
      title: "Generative AI & LLM Tools",
      icon: "🎯",
      color: "from-orange-500 to-red-500",
      skills: [
        "Prompt Engineering",
        "RAG Pipelines",
        "LangChain",
        "LangGraph",
        "Vector Databases",
        "LlamaIndex"
      ]
    },
    {
      title: "Data Science & Analytics",
      icon: "📊",
      color: "from-yellow-500 to-orange-500",
      skills: [
        "Data Preprocessing",
        "Feature Engineering",
        "Model Evaluation",
        "Statistical Analysis",
        "Data Visualization"
      ]
    },
    {
      title: "Tools & Platforms",
      icon: "🛠️",
      color: "from-indigo-500 to-purple-500",
      skills: [
        "Git/GitHub",
        "Jupyter Notebook",
        "Google Colab",
        "Tableau",
        "Power BI",
        "Streamlit",
        "Flask",
        "Docker",
        "Kubernetes"
      ]
    },
    {
      title: "Cloud & DevOps",
      icon: "☁️",
      color: "from-cyan-500 to-blue-500",
      skills: [
        "AWS Fundamentals",
        "Docker (Basics)",
        "Kubernetes (Basics)",
        "API Integration",
        "CI/CD"
      ]
    },
    {
      title: "Databases",
      icon: "🗄️",
      color: "from-gray-600 to-gray-800",
      skills: [
        "MongoDB",
        "PostgreSQL",
        "MySQL",
        "Vector Databases",
        "Redis"
      ]
    }
  ]

  const education = {
    degree: "B.Tech in Computer Science (DA/ML)",
    institution: "Centurion University of Technology and Management, Bhubaneswar",
    cgpa: "9.5",
    year: "2023-2027"
  }

  return (
    <section id="skills" className="py-20 bg-gradient-to-b from-white to-gray-50">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            <span className="bg-gradient-to-r from-purple-600 to-blue-500 bg-clip-text text-transparent">
              Technical Skills
            </span>
          </h2>
          <p className="text-gray-600 text-lg max-w-2xl mx-auto">
            Specialized in AI/ML, Generative AI, and Full-Stack Development
          </p>
        </motion.div>

        {/* Education Card */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5 }}
          className="max-w-2xl mx-auto mb-12"
        >
          <div className="bg-gradient-to-r from-purple-600 to-blue-500 p-1 rounded-2xl">
            <div className="bg-white rounded-2xl p-6">
              <div className="flex items-center gap-4">
                <div className="w-16 h-16 bg-gradient-to-r from-purple-600 to-blue-500 rounded-full flex items-center justify-center text-white text-2xl">
                  <i className="fas fa-graduation-cap"></i>
                </div>
                <div>
                  <h3 className="text-2xl font-bold text-gray-800">{education.degree}</h3>
                  <p className="text-gray-600">{education.institution}</p>
                  <div className="flex gap-4 mt-2">
                    <span className="px-3 py-1 bg-purple-100 text-purple-600 rounded-full text-sm font-semibold">
                      CGPA: {education.cgpa}
                    </span>
                    <span className="px-3 py-1 bg-blue-100 text-blue-600 rounded-full text-sm font-semibold">
                      {education.year}
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Skills Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {skillCategories.map((category, index) => (
            <motion.div
              key={category.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              whileHover={{ y: -5, scale: 1.02 }}
              className="group relative"
            >
              <div className={`absolute inset-0 bg-gradient-to-r ${category.color} rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300 blur-xl`}></div>
              <div className="relative bg-white rounded-2xl p-6 shadow-lg hover:shadow-xl transition-all border border-gray-100">
                <div className="flex items-center gap-3 mb-4">
                  <div className={`w-12 h-12 bg-gradient-to-r ${category.color} rounded-xl flex items-center justify-center text-white text-2xl`}>
                    {category.icon}
                  </div>
                  <h3 className="text-lg font-bold text-gray-800">{category.title}</h3>
                </div>
                
                <div className="space-y-2">
                  {category.skills.map((skill, skillIndex) => (
                    <motion.div
                      key={skill}
                      initial={{ opacity: 0, x: -10 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      transition={{ delay: index * 0.1 + skillIndex * 0.05 }}
                      className="flex items-center gap-2"
                    >
                      <div className={`w-1.5 h-1.5 rounded-full bg-gradient-to-r ${category.color}`}></div>
                      <span className="text-gray-700 text-sm">{skill}</span>
                    </motion.div>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Skill Visualization */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="mt-16 text-center"
        >
          <div className="inline-block bg-white rounded-2xl p-8 shadow-lg">
            <h3 className="text-2xl font-bold text-gray-800 mb-6">Skill Proficiency</h3>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
              {[
                { name: "Machine Learning", level: 95 },
                { name: "Deep Learning", level: 90 },
                { name: "LLMs", level: 88 },
                { name: "Computer Vision", level: 92 },
                { name: "Python", level: 98 },
                { name: "React", level: 85 },
                { name: "Data Analysis", level: 90 },
                { name: "Cloud/AWS", level: 75 }
              ].map((skill, index) => (
                <div key={index} className="text-center">
                  <div className="relative w-24 h-24 mx-auto mb-2">
                    <svg className="w-24 h-24 transform -rotate-90">
                      <circle
                        cx="48"
                        cy="48"
                        r="40"
                        stroke="currentColor"
                        strokeWidth="8"
                        fill="transparent"
                        className="text-gray-200"
                      />
                      <circle
                        cx="48"
                        cy="48"
                        r="40"
                        stroke="currentColor"
                        strokeWidth="8"
                        fill="transparent"
                        strokeDasharray={`${2 * Math.PI * 40}`}
                        strokeDashoffset={`${2 * Math.PI * 40 * (1 - skill.level / 100)}`}
                        className={`text-transparent bg-gradient-to-r from-purple-600 to-blue-500`}
                        style={{ stroke: 'url(#gradient)' }}
                      />
                    </svg>
                    <defs>
                      <linearGradient id="gradient" x1="0%" y1="0%" x2="100%" y2="0%">
                        <stop offset="0%" stopColor="#6c5ce7" />
                        <stop offset="100%" stopColor="#3b82f6" />
                      </linearGradient>
                    </defs>
                    <div className="absolute inset-0 flex items-center justify-center">
                      <span className="text-xl font-bold text-gray-800">{skill.level}%</span>
                    </div>
                  </div>
                  <span className="text-sm font-medium text-gray-600">{skill.name}</span>
                </div>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}