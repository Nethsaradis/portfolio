'use client'

import { useState } from 'react'
import { Upload, X, Image as ImageIcon, Video, Check } from 'lucide-react'
import { motion, AnimatePresence } from 'framer-motion'

interface ProjectMediaUploadProps {
  projectName: string
  onUploadComplete?: (url: string) => void
}

export default function ProjectMediaUpload({ projectName, onUploadComplete }: ProjectMediaUploadProps) {
  const [uploading, setUploading] = useState(false)
  const [uploadedFiles, setUploadedFiles] = useState<string[]>([])
  const [error, setError] = useState<string | null>(null)
  const [dragActive, setDragActive] = useState(false)

  const handleDrag = (e: React.DragEvent) => {
    e.preventDefault()
    e.stopPropagation()
    if (e.type === 'dragenter' || e.type === 'dragover') {
      setDragActive(true)
    } else if (e.type === 'dragleave') {
      setDragActive(false)
    }
  }

  const handleDrop = async (e: React.DragEvent) => {
    e.preventDefault()
    e.stopPropagation()
    setDragActive(false)

    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      await handleFiles(e.dataTransfer.files)
    }
  }

  const handleChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    e.preventDefault()
    if (e.target.files && e.target.files[0]) {
      await handleFiles(e.target.files)
    }
  }

  const handleFiles = async (files: FileList) => {
    setError(null)
    
    for (let i = 0; i < files.length; i++) {
      const file = files[i]
      
      // Validate file type
      const validTypes = ['image/jpeg', 'image/jpg', 'image/png', 'image/gif', 'image/webp', 'video/mp4', 'video/webm']
      if (!validTypes.includes(file.type)) {
        setError('Please upload only images (JPG, PNG, GIF, WebP) or videos (MP4, WebM)')
        continue
      }

      // Validate file size (max 10MB)
      if (file.size > 10 * 1024 * 1024) {
        setError('File size must be less than 10MB')
        continue
      }

      await uploadFile(file)
    }
  }

  const uploadFile = async (file: File) => {
    setUploading(true)
    
    try {
      const formData = new FormData()
      formData.append('file', file)
      formData.append('projectName', projectName)

      const response = await fetch('/api/upload', {
        method: 'POST',
        body: formData,
      })

      const data = await response.json()

      if (data.success) {
        setUploadedFiles(prev => [...prev, data.url])
        if (onUploadComplete) {
          onUploadComplete(data.url)
        }
      } else {
        setError(data.error || 'Upload failed')
      }
    } catch (err) {
      setError('Upload failed. Please try again.')
      console.error('Upload error:', err)
    } finally {
      setUploading(false)
    }
  }

  const removeFile = (url: string) => {
    setUploadedFiles(prev => prev.filter(f => f !== url))
  }

  return (
    <div className="space-y-4">
      {/* Upload Area */}
      <div
        onDragEnter={handleDrag}
        onDragLeave={handleDrag}
        onDragOver={handleDrag}
        onDrop={handleDrop}
        className={`relative border-2 border-dashed rounded-xl p-8 transition-all ${
          dragActive 
            ? 'border-primary bg-primary/5' 
            : 'border-gray-300 hover:border-primary/50'
        }`}
      >
        <input
          type="file"
          id="file-upload"
          multiple
          accept="image/*,video/*"
          onChange={handleChange}
          className="hidden"
        />
        
        <label
          htmlFor="file-upload"
          className="flex flex-col items-center justify-center cursor-pointer"
        >
          <motion.div
            animate={{ scale: dragActive ? 1.1 : 1 }}
            className="mb-4"
          >
            <Upload size={48} className={dragActive ? 'text-primary' : 'text-gray-400'} />
          </motion.div>
          
          <p className="text-lg font-semibold text-gray-700 mb-2">
            {dragActive ? 'Drop files here' : 'Upload Project Media'}
          </p>
          <p className="text-sm text-gray-500 mb-4">
            Drag and drop or click to browse
          </p>
          <p className="text-xs text-gray-400">
            Supports: JPG, PNG, GIF, WebP, MP4, WebM (Max 10MB)
          </p>
        </label>

        {uploading && (
          <div className="absolute inset-0 bg-white/80 backdrop-blur-sm rounded-xl flex items-center justify-center">
            <div className="flex flex-col items-center">
              <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary"></div>
              <p className="mt-4 text-sm text-gray-600">Uploading...</p>
            </div>
          </div>
        )}
      </div>

      {/* Error Message */}
      <AnimatePresence>
        {error && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-lg flex items-center justify-between"
          >
            <span className="text-sm">{error}</span>
            <button onClick={() => setError(null)} className="text-red-700 hover:text-red-900">
              <X size={18} />
            </button>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Uploaded Files */}
      {uploadedFiles.length > 0 && (
        <div className="space-y-2">
          <h4 className="text-sm font-semibold text-gray-700 flex items-center gap-2">
            <Check size={16} className="text-green-500" />
            Uploaded Files ({uploadedFiles.length})
          </h4>
          <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
            {uploadedFiles.map((url, index) => (
              <motion.div
                key={url}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                className="relative group"
              >
                <div className="aspect-video bg-gray-100 rounded-lg overflow-hidden">
                  {url.match(/\.(mp4|webm)$/i) ? (
                    <div className="w-full h-full flex items-center justify-center">
                      <Video size={32} className="text-gray-400" />
                    </div>
                  ) : (
                    <img
                      src={url}
                      alt={`Upload ${index + 1}`}
                      className="w-full h-full object-cover"
                    />
                  )}
                </div>
                <button
                  onClick={() => removeFile(url)}
                  className="absolute top-2 right-2 bg-red-500 text-white p-1 rounded-full opacity-0 group-hover:opacity-100 transition-opacity"
                >
                  <X size={16} />
                </button>
                <p className="text-xs text-gray-500 mt-1 truncate">{url}</p>
              </motion.div>
            ))}
          </div>
        </div>
      )}
    </div>
  )
}
