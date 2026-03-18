import React, { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

export default function Projects() {
  const [filter, setFilter] = useState('all')
  const [selectedProject, setSelectedProject] = useState(null)

  const projects = [
    {
      title: "Federated AutoML System for Neurodivergent Disease Prediction",
      description: "Built a privacy-preserving federated learning framework using Flower integrated with AutoML and Optuna for decentralized disease prediction, achieving 98% model accuracy while preserving data privacy across distributed training nodes.",
      fullDescription: "This innovative system combines federated learning with automated machine learning to enable collaborative model training across multiple healthcare institutions without sharing sensitive patient data. The framework uses Flower for federated learning orchestration, Optuna for hyperparameter optimization, and achieves 98% accuracy in predicting neurodivergent conditions while maintaining complete data privacy.",
      category: "AI/ML",
      tech: ["Python", "Flower", "AutoML", "Optuna", "TensorFlow", "PyTorch"],
      image: "federated-ml",
      color: "from-purple-600 to-blue-600",
      achievements: ["98% Accuracy", "Privacy-Preserving", "Distributed Training"],
      github: "https://github.com/laxmipriya-345/federated-automl",
      demo: "#"
    },
    {
      title: "Self-Recursive Agentic AI Assistant",
      description: "Developed a multi-agent AI framework using LangChain and LangGraph where specialized agents retrieve knowledge, critique responses, and iteratively refine outputs through a self-recursive improvement loop, improving factual consistency by 28% across benchmark research queries.",
      fullDescription: "This sophisticated AI system employs multiple specialized agents working in concert: a research agent for knowledge retrieval, a critique agent for quality assessment, and a refinement agent for iterative improvement. The self-recursive loop enables continuous enhancement of responses, resulting in 28% better factual consistency compared to traditional RAG systems.",
      category: "Generative AI",
      tech: ["LangChain", "LangGraph", "Python", "LLMs", "RAG", "Vector DB"],
      image: "agentic-ai",
      color: "from-blue-600 to-cyan-600",
      achievements: ["28% Improvement", "Multi-Agent System", "Self-Recursive"],
      github: "https://github.com/laxmipriya-345/agentic-ai-assistant",
      demo: "#"
    },
    {
      title: "Autonomous Multi-Agent Industrial IoT Fault Detection",
      description: "Designed a multi-agent predictive maintenance system analyzing real-time industrial sensor streams using ML and reinforcement learning models, achieving 92% anomaly detection accuracy on IIoT datasets while reducing fault detection latency by 25%.",
      fullDescription: "This industrial IoT solution deploys multiple intelligent agents across manufacturing facilities to monitor sensor data in real-time. Using a combination of machine learning for pattern recognition and reinforcement learning for adaptive thresholding, the system detects anomalies with 92% accuracy and reduces fault detection latency by 25%, preventing costly equipment failures.",
      category: "IoT/ML",
      tech: ["Python", "Reinforcement Learning", "Sensor Fusion", "Real-time Analytics", "MQTT"],
      image: "iot-fault",
      color: "from-green-600 to-teal-600",
      achievements: ["92% Accuracy", "25% Latency Reduction", "Real-time"],
      github: "https://github.com/laxmipriya-345/iiot-fault-detection",
      demo: "#"
    },
    {
      title: "Vision-Language Agentic AI for Medical Diagnostic Reasoning",
      description: "Developed a multimodal diagnostic AI combining medical imaging and clinical text using vision-language models and collaborative agents, achieving 97% classification accuracy on benchmark medical imaging datasets with explainable decision outputs.",
      fullDescription: "This cutting-edge medical AI system integrates vision-language models to simultaneously analyze medical images (X-rays, MRIs) and clinical notes. Collaborative agents work together to generate diagnoses with explainable AI outputs, achieving 97% accuracy on benchmark datasets while providing clear reasoning for each decision, making it suitable for clinical decision support.",
      category: "Healthcare AI",
      tech: ["Vision Transformers", "LLMs", "Multimodal AI", "XAI", "PyTorch"],
      image: "medical-ai",
      color: "from-red-600 to-pink-600",
      achievements: ["97% Accuracy", "Explainable AI", "Multimodal"],
      github: "https://github.com/laxmipriya-345/medical-vision-language",
      demo: "#"
    },
    {
      title: "Multi-Agent Retrieval-Augmented Scientific Knowledge System",
      description: "Implemented an agentic AI platform integrating retrieval-augmented generation with vector databases and knowledge graphs to process 10,000+ research documents, improving retrieval precision by 35% compared to baseline keyword search.",
      fullDescription: "This scientific knowledge platform uses multiple specialized agents for document retrieval, semantic understanding, and knowledge graph integration. By combining vector databases with knowledge graphs, the system achieves 35% better retrieval precision than traditional keyword search, enabling researchers to quickly find relevant information across 10,000+ scientific documents.",
      category: "Knowledge Systems",
      tech: ["RAG", "Vector Databases", "Knowledge Graphs", "LangChain", "Elasticsearch"],
      image: "knowledge-system",
      color: "from-yellow-600 to-orange-600",
      achievements: ["35% Precision Gain", "10K+ Documents", "Semantic Search"],
      github: "https://github.com/laxmipriya-345/scientific-rag",
      demo: "#"
    },
    {
      title: "Explainable Prompt-Driven Oral Cancer Lesion Segmentation",
      description: "Developed oral cancer lesion segmentation models using U-Net, U-Net++, Attention U-Net, Swin Transformer, and SegFormer, integrated Segment Anything Model (SAM) with point, box, and mask prompts, applied Explainable AI methods (GradCAM, uncertainty maps).",
      fullDescription: "This comprehensive medical imaging project implements multiple state-of-the-art segmentation architectures for oral cancer detection. The system integrates Meta's Segment Anything Model (SAM) with various prompting strategies and incorporates explainable AI techniques including GradCAM and uncertainty maps to provide clinicians with interpretable results and confidence metrics for each segmentation.",
      category: "Computer Vision",
      tech: ["U-Net", "Swin Transformer", "SAM", "GradCAM", "Medical Imaging", "PyTorch"],
      image: "oral-cancer",
      color: "from-purple-600 to-pink-600",
      achievements: ["Multi-Model Ensemble", "XAI Integration", "SAM Integration"],
      github: "https://github.com/laxmipriya-345/oral-cancer-segmentation",
      demo: "#"
    }
  ]

  const categories = ['all', ...new Set(projects.map(p => p.category))]

  const filteredProjects = filter === 'all' 
    ? projects 
    : projects.filter(p => p.category === filter)

  return (
    <section id="projects" className="py-20 bg-gradient-to-b from-gray-50 to-white relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute -top-40 -right-40 w-80 h-80 bg-purple-200 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob"></div>
        <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-blue-200 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob animation-delay-2000"></div>
      </div>

      <div className="container mx-auto px-4 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            <span className="bg-gradient-to-r from-purple-600 to-blue-500 bg-clip-text text-transparent">
              Featured Projects
            </span>
          </h2>
          <p className="text-gray-600 text-lg max-w-2xl mx-auto">
            Innovative AI solutions and cutting-edge research projects
          </p>
        </motion.div>

        {/* Filter Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="flex flex-wrap justify-center gap-4 mb-12"
        >
          {categories.map((cat, index) => (
            <motion.button
              key={cat}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => setFilter(cat)}
              className={`px-6 py-2 rounded-full font-semibold transition-all ${
                filter === cat
                  ? 'bg-gradient-to-r from-purple-600 to-blue-500 text-white shadow-lg'
                  : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
              }`}
            >
              {cat.charAt(0).toUpperCase() + cat.slice(1)}
            </motion.button>
          ))}
        </motion.div>

        {/* Projects Grid */}
        <motion.div
          layout
          className="grid md:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          <AnimatePresence>
            {filteredProjects.map((project, index) => (
              <motion.div
                key={project.title}
                layout
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.8 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                whileHover={{ y: -10 }}
                className="group relative bg-white rounded-2xl overflow-hidden shadow-xl hover:shadow-2xl transition-all cursor-pointer"
                onClick={() => setSelectedProject(project)}
              >
                {/* Card Header with Gradient */}
                <div className={`h-48 bg-gradient-to-r ${project.color} p-6 relative overflow-hidden`}>
                  <div className="absolute inset-0 bg-black opacity-0 group-hover:opacity-10 transition-opacity"></div>
                  <div className="relative z-10">
                    <h3 className="text-xl font-bold text-white mb-2 line-clamp-2">
                      {project.title}
                    </h3>
                    <div className="flex gap-2">
                      {project.achievements.slice(0, 2).map((achievement, i) => (
                        <span key={i} className="px-2 py-1 bg-white/20 backdrop-blur-sm rounded-full text-white text-xs">
                          {achievement}
                        </span>
                      ))}
                    </div>
                  </div>
                  
                  {/* 3D-like floating elements */}
                  <div className="absolute -right-6 -bottom-6 w-24 h-24 bg-white/10 rounded-full blur-2xl"></div>
                  <div className="absolute -left-6 -top-6 w-16 h-16 bg-white/10 rounded-full blur-xl"></div>
                </div>

                {/* Card Content */}
                <div className="p-6">
                  <p className="text-gray-600 text-sm mb-4 line-clamp-3">
                    {project.description}
                  </p>

                  {/* Tech Stack */}
                  <div className="flex flex-wrap gap-2 mb-4">
                    {project.tech.slice(0, 4).map((tech, i) => (
                      <span
                        key={i}
                        className="px-3 py-1 bg-gray-100 text-gray-700 rounded-full text-xs font-medium"
                      >
                        {tech}
                      </span>
                    ))}
                    {project.tech.length > 4 && (
                      <span className="px-3 py-1 bg-gray-100 text-gray-700 rounded-full text-xs font-medium">
                        +{project.tech.length - 4}
                      </span>
                    )}
                  </div>

                  {/* Category Badge */}
                  <div className="flex justify-between items-center">
                    <span className="text-sm text-purple-600 font-semibold">
                      {project.category}
                    </span>
                    <motion.div
                      whileHover={{ x: 5 }}
                      className="text-purple-600 group-hover:text-purple-700"
                    >
                      <i className="fas fa-arrow-right"></i>
                    </motion.div>
                  </div>
                </div>

                {/* Hover Effect Border */}
                <div className="absolute inset-0 border-2 border-transparent group-hover:border-purple-400 rounded-2xl transition-colors pointer-events-none"></div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>

        {/* Achievements Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="mt-20"
        >
          <h3 className="text-3xl font-bold text-center mb-12">
            <span className="bg-gradient-to-r from-purple-600 to-blue-500 bg-clip-text text-transparent">
              Achievements & Recognition
            </span>
          </h3>

          <div className="grid md:grid-cols-2 gap-6 max-w-4xl mx-auto">
            {[
              {
                title: "Zenotrone Hackathon 2025",
                description: "Secured Runner-Up position in Zenotrone Hackathon 2025, organized by DevSomeware in collaboration with GeeksforGeeks",
                icon: "🏆",
                color: "from-yellow-400 to-orange-500"
              },
              {
                title: "Genesis 2.0 National Data Analytics",
                description: "Selected as a Finalist among national participants, demonstrating strong analytical and data-driven problem-solving skills",
                icon: "📊",
                color: "from-blue-400 to-cyan-500"
              },
              {
                title: "Amrit Pedhi Student Global Summit 2025",
                description: "Presented an innovative startup idea and participated in global entrepreneurship and innovation pitching sessions",
                icon: "🌍",
                color: "from-green-400 to-emerald-500"
              },
              {
                title: "GENAIExchange Hackathon 2025",
                description: "Participated in national-level Generative AI hackathon organized by Hack2Skill, collaborating on AI-based solutions",
                icon: "🤖",
                color: "from-purple-400 to-pink-500"
              },
              {
                title: "Research Publication",
                description: "Cardio Prognosis - ML Approaches to Heart Disease Prediction published in IEEE ODICON 2024",
                icon: "📚",
                color: "from-red-400 to-rose-500"
              },
              {
                title: "Core System Hackathon",
                description: "Successfully participated in competitive hackathon organized by Geeks of Gurukul",
                icon: "💻",
                color: "from-indigo-400 to-purple-500"
              }
            ].map((achievement, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: index % 2 === 0 ? -20 : 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                whileHover={{ scale: 1.05, rotate: 1 }}
                className={`bg-gradient-to-r ${achievement.color} p-6 rounded-xl text-white shadow-lg`}
              >
                <div className="text-4xl mb-3">{achievement.icon}</div>
                <h4 className="text-xl font-bold mb-2">{achievement.title}</h4>
                <p className="text-white/90 text-sm">{achievement.description}</p>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Publications Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="mt-20 text-center"
        >
          <h3 className="text-3xl font-bold mb-6">
            <span className="bg-gradient-to-r from-purple-600 to-blue-500 bg-clip-text text-transparent">
              Research Publication
            </span>
          </h3>
          <motion.a
            whileHover={{ scale: 1.05 }}
            href="https://ieeexplore.ieee.org/document/123456" // Replace with actual link
            target="_blank"
            rel="noopener noreferrer"
            className="inline-block bg-white p-6 rounded-xl shadow-lg hover:shadow-xl transition-all max-w-2xl"
          >
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 bg-gradient-to-r from-purple-600 to-blue-500 rounded-full flex items-center justify-center text-white text-xl">
                <i className="fas fa-file-alt"></i>
              </div>
              <div className="text-left">
                <h4 className="text-xl font-bold text-gray-800 mb-1">
                  Cardio Prognosis — Machine Learning Approaches to Heart Disease Prediction
                </h4>
                <p className="text-gray-600">
                  Published in the 3rd Odisha International Conference on Electrical Power Engineering, 
                  Communication and Computing Technology (ODICON), November 2024. Indexed in IEEE Xplore.
                </p>
                <span className="inline-block mt-2 text-purple-600 font-semibold">
                  View on IEEE Xplore <i className="fas fa-external-link-alt ml-1"></i>
                </span>
              </div>
            </div>
          </motion.a>
        </motion.div>
      </div>

      {/* Project Modal */}
      <AnimatePresence>
        {selectedProject && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedProject(null)}
            className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4"
          >
            <motion.div
              initial={{ scale: 0.9, y: 20 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.9, y: 20 }}
              onClick={(e) => e.stopPropagation()}
              className="bg-white rounded-2xl max-w-3xl w-full max-h-[90vh] overflow-y-auto"
            >
              <div className={`h-48 bg-gradient-to-r ${selectedProject.color} p-6 relative`}>
                <button
                  onClick={() => setSelectedProject(null)}
                  className="absolute top-4 right-4 w-10 h-10 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center text-white hover:bg-white/30 transition"
                >
                  <i className="fas fa-times"></i>
                </button>
                <h3 className="text-2xl font-bold text-white mt-8">{selectedProject.title}</h3>
              </div>
              
              <div className="p-6">
                <p className="text-gray-700 mb-4">{selectedProject.fullDescription}</p>
                
                <div className="mb-4">
                  <h4 className="font-semibold text-gray-800 mb-2">Technologies Used:</h4>
                  <div className="flex flex-wrap gap-2">
                    {selectedProject.tech.map((tech, i) => (
                      <span key={i} className="px-3 py-1 bg-gray-100 text-gray-700 rounded-full text-sm">
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="mb-4">
                  <h4 className="font-semibold text-gray-800 mb-2">Key Achievements:</h4>
                  <ul className="list-disc list-inside text-gray-600">
                    {selectedProject.achievements.map((achievement, i) => (
                      <li key={i}>{achievement}</li>
                    ))}
                  </ul>
                </div>

                <div className="flex gap-4">
                  <a
                    href={selectedProject.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="px-6 py-2 bg-gray-800 text-white rounded-lg hover:bg-gray-700 transition"
                  >
                    <i className="fab fa-github mr-2"></i>View Code
                  </a>
                  <a
                    href={selectedProject.demo}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="px-6 py-2 bg-gradient-to-r from-purple-600 to-blue-500 text-white rounded-lg hover:opacity-90 transition"
                  >
                    <i className="fas fa-external-link-alt mr-2"></i>Live Demo
                  </a>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  )
}