import React, { useState, useEffect } from 'react'
import { useParams, Link } from 'react-router-dom'
import { Camera, FileText, Download, Edit } from 'lucide-react'
import axios from 'axios'

const ProjectDetail = () => {
  const { id } = useParams()
  const [project, setProject] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetchProject()
  }, [id])

  const fetchProject = async () => {
    try {
      const response = await axios.get(`/api/v1/projects/${id}`)
      setProject(response.data)
    } catch (error) {
      console.error('Error fetching project:', error)
    } finally {
      setLoading(false)
    }
  }

  if (loading) {
    return (
      <div className="text-center py-12">
        <div className="inline-block animate-spin rounded-full h-8 w-8 border-b-2 border-primary-600"></div>
        <p className="mt-4 text-gray-500">Loading project...</p>
      </div>
    )
  }

  if (!project) {
    return (
      <div className="card text-center py-12">
        <p className="text-gray-500">Project not found</p>
        <Link to="/" className="btn-primary mt-4 inline-block">
          Back to Dashboard
        </Link>
      </div>
    )
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">{project.proposal_title}</h1>
          <p className="text-gray-500 mt-1">{project.address_full}</p>
        </div>
        <div className="flex items-center space-x-3">
          <Link
            to={`/projects/${id}/analysis`}
            className="btn-primary flex items-center space-x-2"
          >
            <Camera className="w-5 h-5" />
            <span>Analyze Photos</span>
          </Link>
          <Link
            to={`/projects/${id}/documents`}
            className="btn-secondary flex items-center space-x-2"
          >
            <FileText className="w-5 h-5" />
            <span>Documents</span>
          </Link>
        </div>
      </div>

      {/* Project Info Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="card">
          <h3 className="text-sm font-medium text-gray-500 mb-2">Listing Grade</h3>
          <p className="text-2xl font-bold text-gray-900">Grade {project.listing_grade}</p>
        </div>

        <div className="card">
          <h3 className="text-sm font-medium text-gray-500 mb-2">Consent Type</h3>
          <p className="text-2xl font-bold text-gray-900">{project.consent_type}</p>
        </div>

        <div className="card">
          <h3 className="text-sm font-medium text-gray-500 mb-2">Status</h3>
          <p className="text-2xl font-bold text-gray-900">{project.status.replace('_', ' ')}</p>
        </div>
      </div>

      {/* Proposal Summary */}
      <div className="card">
        <h2 className="text-xl font-semibold text-gray-900 mb-4">Proposal Summary</h2>
        <p className="text-gray-700 leading-relaxed">{project.proposal_summary}</p>
      </div>

      {/* Quick Actions */}
      <div className="card">
        <h2 className="text-xl font-semibold text-gray-900 mb-4">Quick Actions</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <Link
            to={`/projects/${id}/analysis`}
            className="p-4 border-2 border-dashed border-gray-300 rounded-lg hover:border-primary-500 hover:bg-primary-50 transition-all duration-200 text-center"
          >
            <Camera className="w-8 h-8 text-gray-400 mx-auto mb-2" />
            <h3 className="font-semibold text-gray-900">Photo Analysis</h3>
            <p className="text-sm text-gray-500">Upload and analyze architectural features</p>
          </Link>

          <Link
            to={`/projects/${id}/documents`}
            className="p-4 border-2 border-dashed border-gray-300 rounded-lg hover:border-primary-500 hover:bg-primary-50 transition-all duration-200 text-center"
          >
            <FileText className="w-8 h-8 text-gray-400 mx-auto mb-2" />
            <h3 className="font-semibold text-gray-900">Generate Documents</h3>
            <p className="text-sm text-gray-500">Create Design & Access Statement</p>
          </Link>
        </div>
      </div>
    </div>
  )
}

export default ProjectDetail
