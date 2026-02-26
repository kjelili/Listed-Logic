import React, { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { Plus, FileText, Camera, Clock, CheckCircle } from 'lucide-react'
import axios from 'axios'

const Dashboard = () => {
  const [projects, setProjects] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetchProjects()
  }, [])

  const fetchProjects = async () => {
    try {
      const response = await axios.get('/api/v1/projects/')
      setProjects(response.data)
    } catch (error) {
      console.error('Error fetching projects:', error)
      // Use mock data for now
      setProjects([
        {
          id: '1',
          proposal_title: 'Sash Window Restoration',
          address_full: '123 Heritage Street, London',
          status: 'draft',
          created_at: new Date().toISOString(),
        },
      ])
    } finally {
      setLoading(false)
    }
  }

  const getStatusBadge = (status) => {
    const styles = {
      draft: 'bg-gray-100 text-gray-700',
      review: 'bg-yellow-100 text-yellow-700',
      ready_to_submit: 'bg-green-100 text-green-700',
    }
    return styles[status] || styles.draft
  }

  const getStatusIcon = (status) => {
    if (status === 'ready_to_submit') return <CheckCircle className="w-4 h-4" />
    return <Clock className="w-4 h-4" />
  }

  return (
    <div className="space-y-8">
      {/* Hero Section */}
      <div className="bg-gradient-to-r from-primary-600 to-heritage-600 rounded-2xl shadow-xl p-8 text-white">
        <h1 className="text-4xl font-serif font-bold mb-4">
          Welcome to Listed Logic
        </h1>
        <p className="text-xl text-primary-50 mb-6 max-w-2xl">
          AI-powered heritage intelligence for listed building owners, architects, and planners.
          Generate planning-ready documentation with confidence.
        </p>
        <Link
          to="/projects/new"
          className="inline-flex items-center space-x-2 bg-white text-primary-600 font-semibold px-6 py-3 rounded-lg hover:bg-primary-50 transition-colors duration-200 shadow-lg"
        >
          <Plus className="w-5 h-5" />
          <span>Start New Project</span>
        </Link>
      </div>

      {/* Quick Stats */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="card">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-500 mb-1">Total Projects</p>
              <p className="text-3xl font-bold text-gray-900">{projects.length}</p>
            </div>
            <div className="w-12 h-12 bg-primary-100 rounded-lg flex items-center justify-center">
              <FileText className="w-6 h-6 text-primary-600" />
            </div>
          </div>
        </div>

        <div className="card">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-500 mb-1">In Review</p>
              <p className="text-3xl font-bold text-gray-900">
                {projects.filter(p => p.status === 'review').length}
              </p>
            </div>
            <div className="w-12 h-12 bg-yellow-100 rounded-lg flex items-center justify-center">
              <Clock className="w-6 h-6 text-yellow-600" />
            </div>
          </div>
        </div>

        <div className="card">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-500 mb-1">Ready to Submit</p>
              <p className="text-3xl font-bold text-gray-900">
                {projects.filter(p => p.status === 'ready_to_submit').length}
              </p>
            </div>
            <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center">
              <CheckCircle className="w-6 h-6 text-green-600" />
            </div>
          </div>
        </div>
      </div>

      {/* Projects List */}
      <div>
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-2xl font-bold text-gray-900">Your Projects</h2>
          <Link
            to="/projects/new"
            className="btn-primary flex items-center space-x-2"
          >
            <Plus className="w-5 h-5" />
            <span>New Project</span>
          </Link>
        </div>

        {loading ? (
          <div className="text-center py-12">
            <div className="inline-block animate-spin rounded-full h-8 w-8 border-b-2 border-primary-600"></div>
            <p className="mt-4 text-gray-500">Loading projects...</p>
          </div>
        ) : projects.length === 0 ? (
          <div className="card text-center py-12">
            <FileText className="w-16 h-16 text-gray-300 mx-auto mb-4" />
            <h3 className="text-xl font-semibold text-gray-900 mb-2">No projects yet</h3>
            <p className="text-gray-500 mb-6">Get started by creating your first listed building consent project.</p>
            <Link to="/projects/new" className="btn-primary inline-flex items-center space-x-2">
              <Plus className="w-5 h-5" />
              <span>Create Project</span>
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {projects.map((project) => (
              <Link
                key={project.id}
                to={`/projects/${project.id}`}
                className="card hover:shadow-lg transition-shadow duration-200 group"
              >
                <div className="flex items-start justify-between mb-4">
                  <div className="flex-1">
                    <h3 className="text-lg font-semibold text-gray-900 group-hover:text-primary-600 transition-colors mb-2">
                      {project.proposal_title}
                    </h3>
                    <p className="text-sm text-gray-500 mb-3">{project.address_full}</p>
                  </div>
                  <span
                    className={`px-3 py-1 rounded-full text-xs font-medium flex items-center space-x-1 ${getStatusBadge(
                      project.status
                    )}`}
                  >
                    {getStatusIcon(project.status)}
                    <span>{project.status.replace('_', ' ')}</span>
                  </span>
                </div>
                <div className="flex items-center justify-between text-sm text-gray-500 pt-4 border-t border-gray-100">
                  <span>
                    {new Date(project.created_at).toLocaleDateString()}
                  </span>
                  <div className="flex items-center space-x-4">
                    <button className="flex items-center space-x-1 text-primary-600 hover:text-primary-700">
                      <Camera className="w-4 h-4" />
                      <span>Analyze</span>
                    </button>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}

export default Dashboard
