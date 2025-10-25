'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import ProjectMediaUpload from '@/components/ProjectMediaUpload'
import { ChevronDown, ChevronUp } from 'lucide-react'

const projects = [
  { id: 'ai-travel-planner', name: 'AI Travel Agent for Sri Lanka' },
  { id: 'ai-smart-house', name: 'AI Smart House Project' },
  { id: 'fertilizing-drone', name: 'Automated Fertilizing Drone' },
  { id: 'banking-app', name: 'Secure Full-Stack Banking Application' },
  { id: 'library-management', name: 'Library Management System' },
  { id: 'rock-inscription', name: 'Rock Inscription Recognition System' },
  { id: 'rag-application', name: 'Conversational RAG Application' },
  { id: 'ai-meal-planner', name: 'AI Meal Planner' },
]

export default function AdminPage() {
  const [expandedProject, setExpandedProject] = useState<string | null>(null)
  const [uploadedUrls, setUploadedUrls] = useState<Record<string, string[]>>({})

  const toggleProject = (projectId: string) => {
    setExpandedProject(expandedProject === projectId ? null : projectId)
  }

  const handleUploadComplete = (projectId: string, url: string) => {
    setUploadedUrls(prev => ({
      ...prev,
      [projectId]: [...(prev[projectId] || []), url]
    }))
  }

  const copyToClipboard = (text: string) => {
    navigator.clipboard.writeText(text)
    alert('Copied to clipboard!')
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 py-12 px-4">
      <div className="max-w-5xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-12"
        >
          <h1 className="text-4xl md:text-5xl font-bold mb-4">
            Project Media <span className="gradient-text">Manager</span>
          </h1>
          <p className="text-gray-600">Upload images and videos for your portfolio projects</p>
          <div className="w-20 h-1 bg-gradient-to-r from-primary to-secondary mx-auto mt-4"></div>
        </motion.div>

        {/* Profile Images Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="glass rounded-2xl p-6 mb-8"
        >
          <h2 className="text-2xl font-bold mb-4 gradient-text">📸 Profile Images</h2>
          <p className="text-gray-600 mb-6">Upload your graduation photo or profile picture</p>
          
          <ProjectMediaUpload
            projectName="images"
            onUploadComplete={(url) => handleUploadComplete('profile', url)}
          />

          {uploadedUrls['profile'] && uploadedUrls['profile'].length > 0 && (
            <div className="mt-6 p-4 bg-blue-50 border border-blue-200 rounded-lg">
              <h4 className="font-semibold text-blue-800 mb-3">
                ✓ Profile Image URL - Update About.tsx
              </h4>
              <div className="space-y-2">
                {uploadedUrls['profile'].map((url, idx) => (
                  <div key={idx} className="flex items-center gap-2">
                    <code className="flex-1 bg-white px-3 py-2 rounded text-sm text-gray-700 border border-blue-300">
                      {url}
                    </code>
                    <button
                      onClick={() => copyToClipboard(url)}
                      className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors text-sm font-medium"
                    >
                      Copy
                    </button>
                  </div>
                ))}
              </div>
              <div className="mt-4 p-3 bg-white rounded border border-blue-300">
                <p className="text-sm text-gray-700 mb-2 font-semibold">
                  Update the image path in components/About.tsx:
                </p>
                <code className="block bg-gray-50 p-3 rounded text-xs text-gray-800 overflow-x-auto">
                  src="{uploadedUrls['profile'][uploadedUrls['profile'].length - 1]}"
                </code>
              </div>
            </div>
          )}
        </motion.div>

        {/* Instructions */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.15 }}
          className="glass rounded-2xl p-6 mb-8"
        >
          <h2 className="text-xl font-bold mb-3 text-gray-800">How to Use</h2>
          <ol className="list-decimal list-inside space-y-2 text-gray-700">
            <li>Upload your profile image in the section above</li>
            <li>Click on a project below to expand the upload section</li>
            <li>Drag and drop your images/videos or click to browse</li>
            <li>After upload, copy the generated URLs</li>
            <li>Add the URLs to your project data in <code className="bg-gray-100 px-2 py-1 rounded text-sm">components/Projects.tsx</code></li>
          </ol>
        </motion.div>

        {/* Projects List */}
        <div className="space-y-4">
          {projects.map((project, index) => (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 * index }}
              className="glass rounded-2xl overflow-hidden"
            >
              {/* Project Header */}
              <button
                onClick={() => toggleProject(project.id)}
                className="w-full px-6 py-4 flex items-center justify-between hover:bg-gray-50 transition-colors"
              >
                <div className="flex items-center gap-4">
                  <div className="w-10 h-10 bg-gradient-to-r from-primary to-secondary rounded-lg flex items-center justify-center text-white font-bold">
                    {index + 1}
                  </div>
                  <h3 className="text-lg font-semibold text-gray-800">{project.name}</h3>
                </div>
                {expandedProject === project.id ? (
                  <ChevronUp className="text-gray-600" />
                ) : (
                  <ChevronDown className="text-gray-600" />
                )}
              </button>

              {/* Upload Section */}
              {expandedProject === project.id && (
                <motion.div
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: 'auto', opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  className="border-t border-gray-200 px-6 py-6"
                >
                  <ProjectMediaUpload
                    projectName={project.id}
                    onUploadComplete={(url) => handleUploadComplete(project.id, url)}
                  />

                  {/* Show uploaded URLs for this project */}
                  {uploadedUrls[project.id] && uploadedUrls[project.id].length > 0 && (
                    <div className="mt-6 p-4 bg-green-50 border border-green-200 rounded-lg">
                      <h4 className="font-semibold text-green-800 mb-3">
                        ✓ Uploaded URLs - Copy and add to Projects.tsx
                      </h4>
                      <div className="space-y-2">
                        {uploadedUrls[project.id].map((url, idx) => (
                          <div key={idx} className="flex items-center gap-2">
                            <code className="flex-1 bg-white px-3 py-2 rounded text-sm text-gray-700 border border-green-300">
                              '{url}'
                            </code>
                            <button
                              onClick={() => copyToClipboard(url)}
                              className="px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors text-sm font-medium"
                            >
                              Copy
                            </button>
                          </div>
                        ))}
                      </div>
                      <div className="mt-4 p-3 bg-white rounded border border-green-300">
                        <p className="text-sm text-gray-700 mb-2 font-semibold">
                          Add this array to your project:
                        </p>
                        <code className="block bg-gray-50 p-3 rounded text-xs text-gray-800 overflow-x-auto">
                          images: [{uploadedUrls[project.id].map(url => `'${url}'`).join(', ')}]
                        </code>
                      </div>
                    </div>
                  )}
                </motion.div>
              )}
            </motion.div>
          ))}
        </div>

        {/* Footer Note */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
          className="mt-8 text-center text-sm text-gray-500"
        >
          <p>Files are saved to <code className="bg-gray-200 px-2 py-1 rounded">/public/projects/[project-id]/</code></p>
        </motion.div>
      </div>
    </div>
  )
}
