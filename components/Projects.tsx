'use client'

import { motion } from 'framer-motion'
import { useInView } from 'framer-motion'
import { useRef, useState } from 'react'
import { ExternalLink, Github } from 'lucide-react'
import ProjectDetails from './ProjectDetails'

const projects = [
  {
    title: 'AI Travel Agent for Sri Lanka',
    description: 'Intelligent AI-powered travel assistant that helps tourists plan and navigate their Sri Lankan adventures with personalized recommendations.',
    fullDescription: 'An advanced AI-powered travel assistant specifically designed for Sri Lanka tourism. This intelligent system leverages natural language processing and machine learning to provide personalized travel recommendations, itinerary planning, and real-time assistance for tourists exploring Sri Lanka.',
    tags: ['Python', 'AI', 'NLP', 'Machine Learning'],
    github: '#',
    demo: '#',
    gradient: 'from-blue-500 to-purple-500',
    duration: '4 months',
    team: 'Solo Project',
    features: [
      'Natural language understanding for travel queries',
      'Personalized itinerary generation based on preferences',
      'Real-time weather and traffic updates',
      'Cultural insights and local recommendations',
      'Multi-language support (English, Sinhala, Tamil)',
      'Integration with booking platforms'
    ],
    technologies: ['Python', 'TensorFlow', 'NLTK', 'FastAPI', 'MongoDB', 'React'],
    challenges: [
      'Implemented context-aware conversation handling for complex travel queries',
      'Developed custom NLP models trained on Sri Lankan tourism data',
      'Created efficient recommendation algorithm considering multiple factors'
    ],
    achievements: [
      'Successfully handled 1000+ test queries with 95% accuracy',
      'Reduced travel planning time by 70% compared to manual research'
    ],
    images: [
      '/projects/ai-travel-planner/1760806111334-WhatsApp-Image-2025-10-18-at-20.23.01.jpeg',
      '/projects/ai-travel-planner/1760806119225-WhatsApp-Image-2025-10-18-at-20.23.15.jpeg'
    ]
  },
  {
    title: 'AI Smart House Project',
    description: 'Automated smart home system with AI-driven controls for lighting, temperature, security, and energy management.',
    fullDescription: 'A comprehensive smart home automation system that uses artificial intelligence to learn user preferences and optimize home environment automatically. The system integrates various IoT devices and provides intelligent control over lighting, climate, security, and energy consumption.',
    tags: ['IoT', 'AI', 'Python', 'Automation'],
    github: '#',
    demo: '#',
    gradient: 'from-purple-500 to-pink-500',
    duration: '6 months',
    team: '4 members',
    features: [
      'AI-powered learning of user behavior patterns',
      'Automated lighting control based on occupancy and time',
      'Smart temperature regulation for energy efficiency',
      'Advanced security system with facial recognition',
      'Voice control integration (Alexa, Google Home)',
      'Real-time energy consumption monitoring and optimization'
    ],
    technologies: ['Python', 'Raspberry Pi', 'Arduino', 'MQTT', 'TensorFlow', 'Node.js', 'React Native'],
    challenges: [
      'Implemented robust device communication protocol handling network failures',
      'Developed predictive algorithms for energy optimization',
      'Ensured system security and privacy protection'
    ],
    achievements: [
      'Achieved 40% reduction in energy consumption',
      'Won Best IoT Project award at university tech fest'
    ],
    images: [
      '/projects/ai-smart-house/1760806175851-WhatsApp-Video-2025-10-18-at-21.44.47.mp4'
    ]
  },
  {
    title: 'Automated Fertilizing Drone',
    description: 'Agricultural drone system using image processing to detect crop health and automatically apply fertilizers with precision.',
    fullDescription: 'An innovative agricultural solution that combines drone technology with computer vision to revolutionize crop management. The system autonomously flies over farmland, analyzes crop health using image processing, and applies fertilizers precisely where needed, reducing waste and improving yields.',
    tags: ['Computer Vision', 'OpenCV', 'Python', 'Drone Tech'],
    github: '#',
    demo: '#',
    gradient: 'from-green-500 to-teal-500',
    duration: '5 months',
    team: '3 members',
    features: [
      'Autonomous flight path planning and navigation',
      'Real-time crop health analysis using computer vision',
      'Precision fertilizer application system',
      'NDVI (Normalized Difference Vegetation Index) calculation',
      'GPS-based field mapping and tracking',
      'Mobile app for monitoring and control'
    ],
    technologies: ['Python', 'OpenCV', 'TensorFlow', 'DroneKit', 'ArduPilot', 'Flask', 'React'],
    challenges: [
      'Developed accurate crop health detection algorithm with 92% accuracy',
      'Implemented precise fertilizer dispensing mechanism',
      'Optimized battery usage for extended flight time'
    ],
    achievements: [
      'Reduced fertilizer waste by 60% in test farms',
      'Increased crop yield by 25% through targeted treatment'
    ],
    images: [
      '/projects/fertilizing-drone/1760806266797-drone.jpeg',
      '/projects/fertilizing-drone/1760806271331-drone-2.jpeg',
      '/projects/fertilizing-drone/1760807264940-WhatsApp-Video-2025-10-18-at-22.37.03.mp4'
    ]
  },
  {
    title: 'Secure Full-Stack Banking Application',
    description: 'Comprehensive banking platform with advanced security features, transaction management, and real-time account monitoring.',
    fullDescription: 'A production-ready banking application built with enterprise-level security standards. Features include account management, secure transactions, real-time notifications, and comprehensive admin dashboard. Implements industry best practices for financial data protection and user authentication.',
    tags: ['React', 'Node.js', 'Security', 'MongoDB'],
    github: '#',
    demo: '#',
    gradient: 'from-indigo-500 to-blue-500',
    duration: '8 months',
    team: 'Solo Project',
    features: [
      'Multi-factor authentication (MFA) and biometric login',
      'Real-time transaction processing and notifications',
      'Secure fund transfers with encryption',
      'Account statement generation and export',
      'Bill payment and recurring payment setup',
      'Admin dashboard with analytics and fraud detection'
    ],
    technologies: ['React', 'TypeScript', 'Node.js', 'Express', 'MongoDB', 'Redis', 'JWT', 'Stripe API'],
    challenges: [
      'Implemented end-to-end encryption for sensitive data',
      'Developed real-time transaction validation system',
      'Created comprehensive audit logging for compliance'
    ],
    achievements: [
      'Passed security audit with zero critical vulnerabilities',
      'Handled 10,000+ concurrent users in load testing'
    ],
    images: [
      '/projects/banking-app/1760806219207-bank-application.png'
    ]
  },
  {
    title: 'Library Management System',
    description: 'Complete library management solution built in Java for book tracking, member management, and automated borrowing/return processes.',
    fullDescription: 'A comprehensive library management system designed to streamline library operations. Built with Java and JavaFX, it provides an intuitive interface for librarians and members to manage books, track borrowing history, handle fines, and generate reports.',
    tags: ['Java', 'MySQL', 'JavaFX', 'JDBC'],
    github: '#',
    demo: '#',
    gradient: 'from-yellow-500 to-orange-500',
    duration: '3 months',
    team: '2 members',
    features: [
      'Book cataloging with ISBN integration',
      'Member registration and management',
      'Automated borrowing and return processing',
      'Fine calculation and payment tracking',
      'Book reservation system',
      'Advanced search and filtering',
      'Report generation (circulation, overdue, popular books)'
    ],
    technologies: ['Java', 'JavaFX', 'MySQL', 'JDBC', 'JasperReports', 'Apache POI'],
    challenges: [
      'Designed normalized database schema for efficient data management',
      'Implemented concurrent transaction handling',
      'Created user-friendly GUI following UX best practices'
    ],
    achievements: [
      'Deployed in university library managing 5000+ books',
      'Reduced book checkout time by 80%'
    ],
    images: [
      '/projects/library-management/1760806238708-library-management.png'
    ]
  },
  {
    title: 'Rock Inscription Recognition System',
    description: 'Advanced image recognition system for identifying and translating ancient rock inscriptions using deep learning and OCR technology.',
    fullDescription: 'A cutting-edge system that preserves cultural heritage by digitizing and translating ancient rock inscriptions. Uses deep learning and custom OCR models to recognize weathered text on stone surfaces, making historical records accessible to researchers and the public.',
    tags: ['Deep Learning', 'OCR', 'TensorFlow', 'Python'],
    github: '#',
    demo: '#',
    gradient: 'from-pink-500 to-red-500',
    duration: '6 months',
    team: '5 members',
    features: [
      'Custom deep learning model for ancient script recognition',
      'Image preprocessing for weathered stone surfaces',
      'Multi-script support (Brahmi, Sinhala, Tamil)',
      'Translation engine with historical context',
      '3D reconstruction of inscription sites',
      'Web portal for researchers with searchable database'
    ],
    technologies: ['Python', 'TensorFlow', 'Keras', 'OpenCV', 'Tesseract', 'Flask', 'PostgreSQL'],
    challenges: [
      'Trained custom CNN model on limited historical data using data augmentation',
      'Developed preprocessing pipeline to handle various lighting and weathering conditions',
      'Implemented character segmentation for connected scripts'
    ],
    achievements: [
      'Achieved 87% accuracy on test inscriptions',
      'Digitized 200+ historical inscriptions for national museum',
      'Published research paper at international conference'
    ],
    images: [
      '/projects/rock-inscription/1760806251071-Rock-Inscription.png'
    ]
  },
  {
    title: 'Conversational RAG Application',
    description: 'Retrieval-Augmented Generation chatbot that provides accurate, context-aware responses by combining LLMs with document retrieval.',
    fullDescription: 'An advanced conversational AI system that combines the power of Large Language Models with retrieval-augmented generation to provide accurate, contextual responses. The system retrieves relevant information from a knowledge base before generating responses, ensuring factual accuracy and reducing hallucinations.',
    tags: ['LangChain', 'RAG', 'Python', 'AI'],
    github: '#',
    demo: '#',
    gradient: 'from-cyan-500 to-blue-500',
    duration: '3 months',
    team: 'Solo Project',
    features: [
      'Semantic search using vector embeddings',
      'Context-aware conversation with memory',
      'Multi-document support (PDF, DOCX, TXT, web pages)',
      'Source citation for transparency',
      'Customizable retrieval strategies',
      'Real-time document indexing and updates'
    ],
    technologies: ['Python', 'LangChain', 'OpenAI API', 'Pinecone', 'FastAPI', 'Streamlit', 'ChromaDB'],
    challenges: [
      'Optimized chunking strategy for better context retrieval',
      'Implemented hybrid search combining semantic and keyword matching',
      'Designed efficient caching system to reduce API costs'
    ],
    achievements: [
      'Reduced response hallucination rate by 85%',
      'Achieved 95% user satisfaction in testing phase'
    ],
    images: [
      '/projects/rag-application/1760806701355-Screenshot-2025-10-18-at-22.28.03.png'
    ]
  },
  {
    title: 'AI Meal Planner',
    description: 'Intelligent meal planning application that creates personalized nutrition plans using AI, considering dietary preferences, health goals, and ingredient availability.',
    fullDescription: 'An AI-powered meal planning system that revolutionizes how people approach nutrition and meal preparation. The application uses machine learning algorithms to generate personalized meal plans based on individual dietary requirements, health objectives, budget constraints, and food preferences. It includes smart grocery list generation, recipe recommendations, and nutritional tracking.',
    tags: ['AI', 'Python', 'Machine Learning', 'Nutrition'],
    github: '#',
    demo: '#',
    gradient: 'from-orange-500 to-red-500',
    duration: '4 months',
    team: 'Solo Project',
    features: [
      'AI-powered personalized meal plan generation',
      'Dietary restriction and allergy management',
      'Calorie and macro-nutrient tracking',
      'Smart grocery list with cost optimization',
      'Recipe recommendations based on available ingredients',
      'Weekly meal prep scheduling',
      'Integration with fitness tracking apps',
      'Nutritional goal progress monitoring'
    ],
    technologies: ['Python', 'TensorFlow', 'Flask', 'React', 'MongoDB', 'Scikit-learn', 'Spoonacular API'],
    challenges: [
      'Developed recommendation algorithm balancing nutrition, taste preferences, and budget',
      'Implemented constraint satisfaction for complex dietary requirements',
      'Created efficient meal combination generator considering nutritional balance'
    ],
    achievements: [
      'Helped users achieve 90% adherence to their meal plans',
      'Reduced meal planning time from 2 hours to 10 minutes',
      'Generated over 10,000 unique meal combinations'
    ],
    images: [
      '/projects/ai-meal-planner/1760807670155-meal-planner.png'
    ]
  },
]

export default function Projects() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-100px' })
  const [selectedProject, setSelectedProject] = useState<typeof projects[0] | null>(null)

  return (
    <section id="projects" className="py-20 relative" ref={ref}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            Featured <span className="gradient-text">Projects</span>
          </h2>
          <div className="w-20 h-1 bg-gradient-to-r from-primary to-secondary mx-auto"></div>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project, index) => (
            <motion.div
              key={project.title}
              initial={{ opacity: 0, y: 50 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.8, delay: index * 0.1 }}
              whileHover={{ y: -10 }}
              onClick={() => setSelectedProject(project)}
              className="glass rounded-2xl overflow-hidden group cursor-pointer"
            >
              <div className={`h-2 bg-gradient-to-r ${project.gradient}`}></div>
              <div className="p-6">
                <h3 className="text-xl font-bold mb-3 group-hover:text-primary transition-colors">
                  {project.title}
                </h3>
                <p className="text-gray-700 mb-4 text-sm leading-relaxed">
                  {project.description}
                </p>
                <div className="flex flex-wrap gap-2 mb-4">
                  {project.tags.map((tag) => (
                    <span
                      key={tag}
                      className="px-3 py-1 bg-gray-100 rounded-full text-xs text-gray-700 font-medium"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
                <div className="flex space-x-4">
                  <motion.a
                    href={project.github}
                    onClick={(e) => e.stopPropagation()}
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.95 }}
                    className="flex items-center space-x-2 text-gray-600 hover:text-primary transition-colors"
                  >
                    <Github size={18} />
                    <span className="text-sm">Code</span>
                  </motion.a>
                  <motion.a
                    href={project.demo}
                    onClick={(e) => e.stopPropagation()}
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.95 }}
                    className="flex items-center space-x-2 text-gray-600 hover:text-primary transition-colors"
                  >
                    <ExternalLink size={18} />
                    <span className="text-sm">Demo</span>
                  </motion.a>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      <ProjectDetails 
        project={selectedProject} 
        onClose={() => setSelectedProject(null)} 
      />
    </section>
  )
}
