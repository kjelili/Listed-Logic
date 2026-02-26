import React, { useState, useEffect } from 'react'
import { useParams, Link } from 'react-router-dom'
import { FileText, Download, RefreshCw, CheckCircle, AlertCircle } from 'lucide-react'
import axios from 'axios'

const Documents = () => {
  const { id } = useParams()
  const [das, setDas] = useState(null)
  const [generating, setGenerating] = useState(false)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetchDas()
  }, [id])

  const fetchDas = async () => {
    try {
      const response = await axios.get(`/api/v1/documents/das/${id}`)
      setDas(response.data.das_sections || {})
    } catch (error) {
      console.error('Error fetching DAS:', error)
      // Use empty object if no DAS exists yet
      setDas({})
    } finally {
      setLoading(false)
    }
  }

  const generateDas = async () => {
    setGenerating(true)
    try {
      await axios.post(`/api/v1/documents/das/generate/${id}`)
      await fetchDas() // Refresh after generation
    } catch (error) {
      console.error('Error generating DAS:', error)
      alert('Error generating document. Please try again.')
    } finally {
      setGenerating(false)
    }
  }

  const exportDocx = async () => {
    try {
      const response = await axios.post(
        `/api/v1/documents/das/${id}/export/docx`,
        {},
        { responseType: 'blob' }
      )
      const url = window.URL.createObjectURL(new Blob([response.data]))
      const link = document.createElement('a')
      link.href = url
      link.setAttribute('download', `das-${id}.docx`)
      document.body.appendChild(link)
      link.click()
      link.remove()
    } catch (error) {
      console.error('Error exporting DOCX:', error)
      alert('Export not available yet. This feature is under development.')
    }
  }

  const exportPdf = async () => {
    try {
      const response = await axios.post(
        `/api/v1/documents/das/${id}/export/pdf`,
        {},
        { responseType: 'blob' }
      )
      const url = window.URL.createObjectURL(new Blob([response.data]))
      const link = document.createElement('a')
      link.href = url
      link.setAttribute('download', `das-${id}.pdf`)
      document.body.appendChild(link)
      link.click()
      link.remove()
    } catch (error) {
      console.error('Error exporting PDF:', error)
      alert('Export not available yet. This feature is under development.')
    }
  }

  const hasContent = das && Object.keys(das).length > 0

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Design & Access Statement</h1>
          <p className="text-gray-500 mt-1">Generate and export planning-ready documentation</p>
        </div>
        <div className="flex items-center space-x-3">
          {!hasContent ? (
            <button
              onClick={generateDas}
              disabled={generating}
              className="btn-primary flex items-center space-x-2"
            >
              {generating ? (
                <>
                  <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                  <span>Generating...</span>
                </>
              ) : (
                <>
                  <RefreshCw className="w-5 h-5" />
                  <span>Generate DAS</span>
                </>
              )}
            </button>
          ) : (
            <>
              <button
                onClick={exportDocx}
                className="btn-secondary flex items-center space-x-2"
              >
                <Download className="w-5 h-5" />
                <span>Export DOCX</span>
              </button>
              <button
                onClick={exportPdf}
                className="btn-secondary flex items-center space-x-2"
              >
                <Download className="w-5 h-5" />
                <span>Export PDF</span>
              </button>
            </>
          )}
          <Link to={`/projects/${id}`} className="btn-secondary">
            Back to Project
          </Link>
        </div>
      </div>

      {loading ? (
        <div className="text-center py-12">
          <div className="inline-block animate-spin rounded-full h-8 w-8 border-b-2 border-primary-600"></div>
          <p className="mt-4 text-gray-500">Loading document...</p>
        </div>
      ) : !hasContent ? (
        <div className="card text-center py-12">
          <FileText className="w-16 h-16 text-gray-300 mx-auto mb-4" />
          <h3 className="text-xl font-semibold text-gray-900 mb-2">No document generated yet</h3>
          <p className="text-gray-500 mb-6">
            Generate a Design & Access Statement based on your project information and photo analyses.
          </p>
          <button onClick={generateDas} className="btn-primary flex items-center space-x-2 mx-auto">
            <RefreshCw className="w-5 h-5" />
            <span>Generate DAS</span>
          </button>
        </div>
      ) : (
        <div className="space-y-6">
          {/* Document Preview */}
          <div className="card">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-xl font-semibold text-gray-900">Document Preview</h2>
              <button
                onClick={generateDas}
                disabled={generating}
                className="btn-secondary flex items-center space-x-2 text-sm"
              >
                <RefreshCw className={`w-4 h-4 ${generating ? 'animate-spin' : ''}`} />
                <span>Regenerate</span>
              </button>
            </div>

            <div className="prose max-w-none space-y-6">
              {Object.entries(das).map(([section, content]) => (
                content && (
                  <div key={section} className="border-b border-gray-200 pb-6 last:border-0">
                    <h3 className="text-lg font-semibold text-gray-900 mb-3 capitalize">
                      {section.replace(/_/g, ' ')}
                    </h3>
                    <p className="text-gray-700 leading-relaxed whitespace-pre-wrap">
                      {content}
                    </p>
                  </div>
                )
              ))}
            </div>
          </div>

          {/* Info Card */}
          <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
            <div className="flex items-start space-x-3">
              <AlertCircle className="w-5 h-5 text-blue-600 mt-0.5" />
              <div className="flex-1">
                <h3 className="font-semibold text-blue-900 mb-1">Document Notice</h3>
                <p className="text-sm text-blue-700">
                  This document is AI-assisted and should be reviewed before submission. Ensure all information
                  is accurate and complete. The applicant is responsible for the final document.
                </p>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

export default Documents
