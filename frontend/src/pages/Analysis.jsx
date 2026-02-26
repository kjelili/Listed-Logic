import React, { useState, useCallback } from 'react'
import { useParams, Link } from 'react-router-dom'
import { useDropzone } from 'react-dropzone'
import { Upload, X, CheckCircle, Clock, AlertCircle } from 'lucide-react'
import axios from 'axios'

const Analysis = () => {
  const { id } = useParams()
  const [photos, setPhotos] = useState([])
  const [analyzing, setAnalyzing] = useState(false)
  const [results, setResults] = useState({})

  const onDrop = useCallback(async (acceptedFiles) => {
    const newPhotos = acceptedFiles.map((file) => ({
      id: Date.now() + Math.random(),
      file,
      preview: URL.createObjectURL(file),
      status: 'pending',
    }))
    setPhotos((prev) => [...prev, ...newPhotos])

    // Auto-analyze each photo
    for (const photo of newPhotos) {
      await analyzePhoto(photo)
    }
  }, [])

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop,
    accept: {
      'image/*': ['.jpeg', '.jpg', '.png', '.webp'],
    },
    maxSize: 10 * 1024 * 1024, // 10MB
  })

  const analyzePhoto = async (photo) => {
    setAnalyzing(true)
    photo.status = 'analyzing'

    try {
      const formData = new FormData()
      formData.append('file', photo.file)
      formData.append('project_id', id)

      // Upload photo
      const uploadResponse = await axios.post('/api/v1/photos/upload', formData, {
        headers: { 'Content-Type': 'multipart/form-data' },
      })

      // Analyze photo
      const analysisResponse = await axios.post(
        `/api/v1/analysis/feature/${uploadResponse.data.photo_id}`
      )

      photo.status = 'completed'
      photo.analysis = analysisResponse.data
      setResults((prev) => ({ ...prev, [photo.id]: analysisResponse.data }))
    } catch (error) {
      console.error('Error analyzing photo:', error)
      photo.status = 'error'
      photo.error = error.message
    } finally {
      setAnalyzing(false)
      setPhotos((prev) => prev.map((p) => (p.id === photo.id ? photo : p)))
    }
  }

  const removePhoto = (photoId) => {
    setPhotos((prev) => prev.filter((p) => p.id !== photoId))
    setResults((prev) => {
      const newResults = { ...prev }
      delete newResults[photoId]
      return newResults
    })
  }

  const getStatusIcon = (status) => {
    switch (status) {
      case 'completed':
        return <CheckCircle className="w-5 h-5 text-green-600" />
      case 'analyzing':
        return <Clock className="w-5 h-5 text-primary-600 animate-spin" />
      case 'error':
        return <AlertCircle className="w-5 h-5 text-red-600" />
      default:
        return <Clock className="w-5 h-5 text-gray-400" />
    }
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Photo Analysis</h1>
          <p className="text-gray-500 mt-1">Upload photos to analyze architectural features</p>
        </div>
        <Link to={`/projects/${id}`} className="btn-secondary">
          Back to Project
        </Link>
      </div>

      {/* Upload Area */}
      <div
        {...getRootProps()}
        className={`card cursor-pointer border-2 border-dashed transition-all duration-200 ${
          isDragActive
            ? 'border-primary-500 bg-primary-50'
            : 'border-gray-300 hover:border-primary-400 hover:bg-gray-50'
        }`}
      >
        <input {...getInputProps()} />
        <div className="text-center py-12">
          <Upload className="w-16 h-16 text-gray-400 mx-auto mb-4" />
          <p className="text-lg font-semibold text-gray-900 mb-2">
            {isDragActive ? 'Drop photos here' : 'Drag & drop photos here'}
          </p>
          <p className="text-gray-500 mb-4">or click to select files</p>
          <p className="text-sm text-gray-400">
            Supports: JPEG, PNG, WebP (max 10MB per file)
          </p>
        </div>
      </div>

      {/* Photo Grid */}
      {photos.length > 0 && (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {photos.map((photo) => (
            <div key={photo.id} className="card">
              <div className="relative mb-4">
                <img
                  src={photo.preview}
                  alt="Upload preview"
                  className="w-full h-48 object-cover rounded-lg"
                />
                <button
                  onClick={() => removePhoto(photo.id)}
                  className="absolute top-2 right-2 p-2 bg-red-500 text-white rounded-full hover:bg-red-600 transition-colors"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <p className="text-sm font-medium text-gray-900 truncate">
                    {photo.file.name}
                  </p>
                  {getStatusIcon(photo.status)}
                </div>

                {photo.status === 'completed' && photo.analysis && (
                  <div className="space-y-2 pt-3 border-t border-gray-200">
                    <div>
                      <p className="text-xs text-gray-500">Feature Type</p>
                      <p className="text-sm font-semibold text-gray-900">
                        {photo.analysis.feature_type}
                      </p>
                    </div>
                    <div>
                      <p className="text-xs text-gray-500">Period/Style</p>
                      <p className="text-sm font-semibold text-gray-900">
                        {photo.analysis.period_style} ({Math.round(photo.analysis.confidence * 100)}%)
                      </p>
                    </div>
                  </div>
                )}

                {photo.status === 'error' && (
                  <p className="text-xs text-red-600">{photo.error}</p>
                )}
              </div>
            </div>
          ))}
        </div>
      )}

      {photos.length === 0 && (
        <div className="card text-center py-12">
          <p className="text-gray-500">No photos uploaded yet</p>
          <p className="text-sm text-gray-400 mt-2">
            Upload photos to get started with AI-powered feature analysis
          </p>
        </div>
      )}
    </div>
  )
}

export default Analysis
