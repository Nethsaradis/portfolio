'use client'

import { motion } from 'framer-motion'
import { useInView } from 'framer-motion'
import { useRef } from 'react'

const skillCategories = [
  {
    title: 'Web Development',
    skills: [
      { name: 'React/Next.js', level: 95 },
      { name: 'TypeScript', level: 90 },
      { name: 'Node.js', level: 88 },
      { name: 'TailwindCSS', level: 92 },
      { name: 'HTML/CSS', level: 95 },
    ],
  },
  {
    title: 'Machine Learning',
    skills: [
      { name: 'Python', level: 93 },
      { name: 'TensorFlow', level: 85 },
      { name: 'PyTorch', level: 82 },
      { name: 'Scikit-learn', level: 88 },
      { name: 'Data Analysis', level: 90 },
    ],
  },
  {
    title: 'Automation & Tools',
    skills: [
      { name: 'Git/GitHub', level: 90 },
      { name: 'Docker', level: 85 },
      { name: 'CI/CD', level: 80 },
      { name: 'AWS', level: 78 },
      { name: 'Automation Scripts', level: 92 },
    ],
  },
]

export default function Skills() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-100px' })

  return (
    <section id="skills" className="py-20 relative" ref={ref}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            My <span className="gradient-text">Skills</span>
          </h2>
          <div className="w-20 h-1 bg-gradient-to-r from-primary to-secondary mx-auto"></div>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-8">
          {skillCategories.map((category, categoryIndex) => (
            <motion.div
              key={category.title}
              initial={{ opacity: 0, y: 50, scale: 0.9 }}
              animate={isInView ? { opacity: 1, y: 0, scale: 1 } : {}}
              transition={{ 
                duration: 0.8, 
                delay: categoryIndex * 0.2,
                type: "spring",
                stiffness: 100
              }}
              whileHover={{ 
                scale: 1.05, 
                y: -10,
                transition: { duration: 0.3 }
              }}
              className="glass p-6 rounded-2xl cursor-pointer"
            >
              <motion.h3 
                className="text-xl font-bold mb-6 gradient-text"
                initial={{ x: -20, opacity: 0 }}
                animate={isInView ? { x: 0, opacity: 1 } : {}}
                transition={{ delay: categoryIndex * 0.2 + 0.3 }}
              >
                {category.title}
              </motion.h3>
              <div className="space-y-4">
                {category.skills.map((skill, skillIndex) => (
                  <motion.div 
                    key={skill.name}
                    initial={{ x: -30, opacity: 0 }}
                    animate={isInView ? { x: 0, opacity: 1 } : {}}
                    transition={{ 
                      delay: categoryIndex * 0.2 + skillIndex * 0.1 + 0.4,
                      type: "spring",
                      stiffness: 120
                    }}
                    whileHover={{ x: 5 }}
                  >
                    <div className="flex justify-between mb-2">
                      <motion.span 
                        className="text-gray-900 font-medium"
                        whileHover={{ scale: 1.05, color: "#6366f1" }}
                      >
                        {skill.name}
                      </motion.span>
                      <motion.span 
                        className="text-gray-700"
                        initial={{ scale: 0 }}
                        animate={isInView ? { scale: 1 } : {}}
                        transition={{ 
                          delay: categoryIndex * 0.2 + skillIndex * 0.1 + 0.8,
                          type: "spring",
                          stiffness: 200
                        }}
                      >
                        {skill.level}%
                      </motion.span>
                    </div>
                    <div className="h-2 bg-gray-200 rounded-full overflow-hidden">
                      <motion.div
                        initial={{ width: 0, opacity: 0 }}
                        animate={isInView ? { 
                          width: `${skill.level}%`,
                          opacity: 1
                        } : {}}
                        transition={{ 
                          duration: 1.5, 
                          delay: categoryIndex * 0.2 + skillIndex * 0.1 + 0.5,
                          ease: "easeOut"
                        }}
                        whileHover={{ 
                          scale: 1.02,
                          transition: { duration: 0.2 }
                        }}
                        className="h-full bg-gradient-to-r from-primary to-secondary rounded-full relative"
                      >
                        <motion.div
                          className="absolute inset-0 bg-white rounded-full"
                          animate={{
                            opacity: [0.3, 0.6, 0.3],
                            x: ['-100%', '100%']
                          }}
                          transition={{
                            duration: 2,
                            repeat: Infinity,
                            ease: "linear",
                            delay: categoryIndex * 0.2 + skillIndex * 0.1 + 1.5
                          }}
                        />
                      </motion.div>
                    </div>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
