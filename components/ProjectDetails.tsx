'use client'

import { motion, AnimatePresence } from 'framer-motion'
import { X, Github, ExternalLink, Calendar, Users, Award } from 'lucide-react'
import { useEffect, useState } from 'react'
import Image from 'next/image'

interface ProjectDetailsProps {
  project: {
    title: string
    description: string
    tags: string[]
    github: string
    demo: string
    gradient: string
    fullDescription?: string
    features?: string[]
    challenges?: string[]
    technologies?: string[]
    duration?: string
    team?: string
    achievements?: string[]
    images?: string[]
  } | null
  onClose: () => void
}

export default function ProjectDetails({ project, onClose }: ProjectDetailsProps) {
  useEffect(() => {
    if (project) {
      document.body.style.overflow = 'hidden'
    } else {
      document.body.style.overflow = 'unset'
    }
    return () => {
      document.body.style.overflow = 'unset'
    }
  }, [project])

  if (!project) return null

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={onClose}
        className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 flex items-center justify-center p-4 overflow-y-auto"
      >
        <motion.div
          initial={{ scale: 0.9, opacity: 0, y: 20 }}
          animate={{ scale: 1, opacity: 1, y: 0 }}
          exit={{ scale: 0.9, opacity: 0, y: 20 }}
          transition={{ type: 'spring', damping: 25, stiffness: 300 }}
          onClick={(e) => e.stopPropagation()}
          className="glass rounded-3xl max-w-4xl w-full my-8 overflow-hidden relative"
        >
          {/* Header with gradient */}
          <div className={`h-32 bg-gradient-to-r ${project.gradient} relative`}>
            <button
              onClick={onClose}
              className="absolute top-4 right-4 p-2 bg-white/20 hover:bg-white/30 rounded-full transition-colors backdrop-blur-sm"
            >
              <X size={24} className="text-white" />
            </button>
          </div>

          {/* Content */}
          <div className="p-8 max-h-[calc(100vh-12rem)] overflow-y-auto">
            {/* Title and Tags */}
            <div className="mb-6">
              <h2 className="text-3xl md:text-4xl font-bold mb-4 gradient-text">
                {project.title}
              </h2>
              <div className="flex flex-wrap gap-2 mb-4">
                {project.tags.map((tag) => (
                  <span
                    key={tag}
                    className="px-4 py-2 bg-gradient-to-r from-primary/10 to-secondary/10 rounded-full text-sm font-medium text-gray-700"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>

            {/* Meta Information */}
            <div className="grid md:grid-cols-3 gap-4 mb-6">
              {project.duration && (
                <div className="flex items-center space-x-3 p-4 bg-gray-50 rounded-xl">
                  <Calendar className="text-primary" size={20} />
                  <div>
                    <p className="text-xs text-gray-500">Duration</p>
                    <p className="font-semibold text-gray-700">{project.duration}</p>
                  </div>
                </div>
              )}
              {project.team && (
                <div className="flex items-center space-x-3 p-4 bg-gray-50 rounded-xl">
                  <Users className="text-primary" size={20} />
                  <div>
                    <p className="text-xs text-gray-500">Team</p>
                    <p className="font-semibold text-gray-700">{project.team}</p>
                  </div>
                </div>
              )}
              {project.achievements && project.achievements.length > 0 && (
                <div className="flex items-center space-x-3 p-4 bg-gray-50 rounded-xl">
                  <Award className="text-primary" size={20} />
                  <div>
                    <p className="text-xs text-gray-500">Recognition</p>
                    <p className="font-semibold text-gray-700">
                      {project.achievements.length} Achievement{project.achievements.length > 1 ? 's' : ''}
                    </p>
                  </div>
                </div>
              )}
            </div>

            {/* Description */}
            <div className="mb-6">
              <h3 className="text-xl font-bold mb-3 text-gray-800">Overview</h3>
              <p className="text-gray-700 leading-relaxed">
                {project.fullDescription || project.description}
              </p>
            </div>

            {/* Project Images */}
            {project.images && project.images.length > 0 && (
              <div className="mb-6">
                <h3 className="text-xl font-bold mb-3 text-gray-800">Project Screenshots</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {project.images.map((image, index) => (
                    <motion.div
                      key={index}
                      initial={{ opacity: 0, scale: 0.95 }}
                      animate={{ opacity: 1, scale: 1 }}
                      transition={{ delay: index * 0.1 }}
                      className="relative rounded-xl overflow-hidden shadow-lg hover:shadow-xl transition-shadow group"
                    >
                      {image.match(/\.(mp4|webm|ogg)$/i) ? (
                        <video
                          controls
                          className="w-full h-64 object-cover"
                          preload="metadata"
                        >
                          <source src={image} type={`video/${image.split('.').pop()}`} />
                          Your browser does not support the video tag.
                        </video>
                      ) : (
                        <div className="relative w-full h-64">
                          <Image
                            src={image}
                            alt={`${project.title} screenshot ${index + 1}`}
                            fill
                            className="object-cover group-hover:scale-105 transition-transform duration-300"
                          />
                        </div>
                      )}
                    </motion.div>
                  ))}
                </div>
              </div>
            )}

            {/* Features */}
            {project.features && project.features.length > 0 && (
              <div className="mb-6">
                <h3 className="text-xl font-bold mb-3 text-gray-800">Key Features</h3>
                <ul className="space-y-2">
                  {project.features.map((feature, index) => (
                    <motion.li
                      key={index}
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: index * 0.1 }}
                      className="flex items-start space-x-3"
                    >
                      <span className="text-primary mt-1">▸</span>
                      <span className="text-gray-700">{feature}</span>
                    </motion.li>
                  ))}
                </ul>
              </div>
            )}

            {/* Technologies */}
            {project.technologies && project.technologies.length > 0 && (
              <div className="mb-6">
                <h3 className="text-xl font-bold mb-3 text-gray-800">Technologies Used</h3>
                <div className="flex flex-wrap gap-2">
                  {project.technologies.map((tech) => (
                    <span
                      key={tech}
                      className="px-3 py-1 bg-gray-100 rounded-lg text-sm text-gray-700"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            )}

            {/* Challenges */}
            {project.challenges && project.challenges.length > 0 && (
              <div className="mb-6">
                <h3 className="text-xl font-bold mb-3 text-gray-800">Challenges & Solutions</h3>
                <ul className="space-y-2">
                  {project.challenges.map((challenge, index) => (
                    <motion.li
                      key={index}
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: index * 0.1 }}
                      className="flex items-start space-x-3"
                    >
                      <span className="text-secondary mt-1">✓</span>
                      <span className="text-gray-700">{challenge}</span>
                    </motion.li>
                  ))}
                </ul>
              </div>
            )}

            {/* Achievements */}
            {project.achievements && project.achievements.length > 0 && (
              <div className="mb-6">
                <h3 className="text-xl font-bold mb-3 text-gray-800">Achievements</h3>
                <ul className="space-y-2">
                  {project.achievements.map((achievement, index) => (
                    <motion.li
                      key={index}
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: index * 0.1 }}
                      className="flex items-start space-x-3"
                    >
                      <span className="text-yellow-500 mt-1">★</span>
                      <span className="text-gray-700">{achievement}</span>
                    </motion.li>
                  ))}
                </ul>
              </div>
            )}

            {/* Action Buttons */}
            <div className="flex flex-wrap gap-4 pt-6 border-t border-gray-200">
              <motion.a
                href={project.github}
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="flex items-center space-x-2 px-6 py-3 bg-gradient-to-r from-gray-800 to-gray-900 text-white rounded-xl font-medium hover:shadow-lg transition-shadow"
              >
                <Github size={20} />
                <span>View Source Code</span>
              </motion.a>
              <motion.a
                href={project.demo}
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="flex items-center space-x-2 px-6 py-3 bg-gradient-to-r from-primary to-secondary text-white rounded-xl font-medium hover:shadow-lg transition-shadow"
              >
                <ExternalLink size={20} />
                <span>Live Demo</span>
              </motion.a>
            </div>
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  )
}
