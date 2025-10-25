'use client'

import { motion } from 'framer-motion'
import { useInView } from 'framer-motion'
import { useRef } from 'react'
import { GraduationCap, Award, Code, Sparkles } from 'lucide-react'
import Image from 'next/image'

const highlights = [
  {
    icon: GraduationCap,
    title: 'Education',
    description: 'BSc Computer Science with AI - First Class Honours, Coventry University',
  },
  {
    icon: Award,
    title: 'Excellence',
    description: 'Committed to delivering high-quality solutions',
  },
  {
    icon: Code,
    title: 'Full Stack',
    description: 'Proficient in modern web technologies',
  },
  {
    icon: Sparkles,
    title: 'Innovation',
    description: 'Passionate about AI and automation',
  },
]

export default function About() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-100px' })

  return (
    <section id="about" className="py-20 relative" ref={ref}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            About <span className="gradient-text">Me</span>
          </h2>
          <div className="w-20 h-1 bg-gradient-to-r from-primary to-secondary mx-auto"></div>
        </motion.div>

        <div className="grid lg:grid-cols-3 gap-12 items-start mb-12">
          {/* Graduation Photo */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={isInView ? { opacity: 1, scale: 1 } : {}}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="lg:col-span-1"
          >
            <div className="glass p-6 rounded-2xl">
              <div className="relative w-full aspect-[3/4] rounded-xl overflow-hidden mb-4 shadow-2xl bg-gray-100">
                <Image
                  src="/projects/images/1760808181678-WhatsApp-Image-2025-10-18-at-22.49.49.jpeg"
                  alt="Graduation Photo"
                  fill
                  className="object-contain"
                  priority
                />
              </div>
              <div className="text-center">
                <h3 className="text-xl font-bold gradient-text mb-2">
                  Nethsara Dissanayaka
                </h3>
                <p className="text-sm text-gray-600">
                  BSc Computer Science with AI
                </p>
                <p className="text-sm text-gray-600">
                  First Class Honours
                </p>
                <p className="text-xs text-gray-500 mt-2">
                  Coventry University
                </p>
              </div>
            </div>
          </motion.div>

          {/* About Text */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="lg:col-span-2"
          >
            <div className="glass p-8 rounded-2xl">
              <h3 className="text-2xl font-bold mb-4 gradient-text">
                AI Engineer & Full Stack Developer
              </h3>
              <p className="text-gray-800 mb-4 leading-relaxed">
                I'm a passionate AI Engineer with a BSc in Computer Science with AI (First Class Honours) 
                from Coventry University. My expertise spans across multiple domains including web development, 
                machine learning, and intelligent automation systems.
              </p>
              <p className="text-gray-800 mb-4 leading-relaxed">
                I specialize in building scalable web applications, implementing machine learning models, 
                and creating automation solutions that streamline workflows and enhance productivity.
              </p>
              <p className="text-gray-800 leading-relaxed">
                My goal is to leverage cutting-edge technologies to solve complex problems and create 
                innovative solutions that make a real-world impact.
              </p>
            </div>
          </motion.div>
        </div>

        {/* Highlights Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">

          {highlights.map((item, index) => (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, scale: 0.8 }}
                animate={isInView ? { opacity: 1, scale: 1 } : {}}
                transition={{ duration: 0.5, delay: 0.6 + index * 0.1 }}
                whileHover={{ scale: 1.05, rotate: 2 }}
                className="glass p-6 rounded-xl text-center"
              >
                <div className="inline-block p-3 bg-gradient-to-br from-primary to-secondary rounded-lg mb-4">
                  <item.icon className="text-white" size={24} />
                </div>
                <h4 className="font-semibold mb-2 text-gray-900">{item.title}</h4>
                <p className="text-sm text-gray-700">{item.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
