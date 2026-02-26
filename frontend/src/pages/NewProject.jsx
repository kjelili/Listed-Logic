import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { ArrowLeft, Save } from 'lucide-react'
import { Link } from 'react-router-dom'
import axios from 'axios'

const NewProject = () => {
  const navigate = useNavigate()
  const [loading, setLoading] = useState(false)
  const [formData, setFormData] = useState({
    author_name: '',
    author_role: 'Homeowner',
    author_org: '',
    contact_email: '',
    consent_type: 'Listed Building Consent',
    lpa_name: '',
    lpa_case_ref: '',
    address_full: '',
    postcode: '',
    uprn: '',
    nhle_list_entry_id: '',
    listing_grade: 'II',
    asset_type: 'Listed building',
    designation_ref: '',
    proposal_title: '',
    proposal_summary: '',
  })

  const handleChange = (e) => {
    const { name, value } = e.target
    setFormData((prev) => ({ ...prev, [name]: value }))
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setLoading(true)

    try {
      const response = await axios.post('/api/v1/projects/', formData)
      navigate(`/projects/${response.data.id}`)
    } catch (error) {
      console.error('Error creating project:', error)
      alert('Error creating project. Please try again.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      {/* Header */}
      <div className="flex items-center space-x-4 mb-8">
        <Link
          to="/"
          className="p-2 rounded-lg hover:bg-gray-100 transition-colors"
        >
          <ArrowLeft className="w-6 h-6 text-gray-600" />
        </Link>
        <div>
          <h1 className="text-3xl font-bold text-gray-900">New Project</h1>
          <p className="text-gray-500 mt-1">Create a new listed building consent application project</p>
        </div>
      </div>

      {/* Form */}
      <form onSubmit={handleSubmit} className="space-y-6">
        <div className="card">
          <h2 className="text-xl font-semibold text-gray-900 mb-6">Project Information</h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label htmlFor="proposal_title" className="label">
                Proposal Title *
              </label>
              <input
                type="text"
                id="proposal_title"
                name="proposal_title"
                value={formData.proposal_title}
                onChange={handleChange}
                required
                className="input-field"
                placeholder="e.g., Sash Window Restoration"
              />
            </div>

            <div>
              <label htmlFor="listing_grade" className="label">
                Listing Grade *
              </label>
              <select
                id="listing_grade"
                name="listing_grade"
                value={formData.listing_grade}
                onChange={handleChange}
                required
                className="input-field"
              >
                <option value="I">Grade I</option>
                <option value="II*">Grade II*</option>
                <option value="II">Grade II</option>
                <option value="Unknown">Unknown</option>
              </select>
            </div>

            <div className="md:col-span-2">
              <label htmlFor="proposal_summary" className="label">
                Proposal Summary *
              </label>
              <textarea
                id="proposal_summary"
                name="proposal_summary"
                value={formData.proposal_summary}
                onChange={handleChange}
                required
                rows={4}
                className="input-field"
                placeholder="Brief description of the proposed works..."
              />
            </div>
          </div>
        </div>

        <div className="card">
          <h2 className="text-xl font-semibold text-gray-900 mb-6">Site Information</h2>
          
          <div className="space-y-6">
            <div className="md:col-span-2">
              <label htmlFor="address_full" className="label">
                Full Address *
              </label>
              <input
                type="text"
                id="address_full"
                name="address_full"
                value={formData.address_full}
                onChange={handleChange}
                required
                className="input-field"
                placeholder="123 Heritage Street, City, County"
              />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label htmlFor="postcode" className="label">
                  Postcode *
                </label>
                <input
                  type="text"
                  id="postcode"
                  name="postcode"
                  value={formData.postcode}
                  onChange={handleChange}
                  required
                  className="input-field"
                  placeholder="SW1A 1AA"
                />
              </div>

              <div>
                <label htmlFor="uprn" className="label">
                  UPRN (Optional)
                </label>
                <input
                  type="text"
                  id="uprn"
                  name="uprn"
                  value={formData.uprn}
                  onChange={handleChange}
                  className="input-field"
                  placeholder="Unique Property Reference Number"
                />
              </div>

              <div>
                <label htmlFor="nhle_list_entry_id" className="label">
                  NHLE List Entry ID (Optional)
                </label>
                <input
                  type="text"
                  id="nhle_list_entry_id"
                  name="nhle_list_entry_id"
                  value={formData.nhle_list_entry_id}
                  onChange={handleChange}
                  className="input-field"
                  placeholder="National Heritage List for England ID"
                />
              </div>

              <div>
                <label htmlFor="asset_type" className="label">
                  Asset Type *
                </label>
                <input
                  type="text"
                  id="asset_type"
                  name="asset_type"
                  value={formData.asset_type}
                  onChange={handleChange}
                  required
                  className="input-field"
                  placeholder="e.g., Listed building"
                />
              </div>
            </div>
          </div>
        </div>

        <div className="card">
          <h2 className="text-xl font-semibold text-gray-900 mb-6">Application Details</h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label htmlFor="consent_type" className="label">
                Consent Type *
              </label>
              <select
                id="consent_type"
                name="consent_type"
                value={formData.consent_type}
                onChange={handleChange}
                required
                className="input-field"
              >
                <option value="Listed Building Consent">Listed Building Consent</option>
                <option value="Planning Permission">Planning Permission</option>
                <option value="Both">Both</option>
              </select>
            </div>

            <div>
              <label htmlFor="lpa_name" className="label">
                Local Planning Authority *
              </label>
              <input
                type="text"
                id="lpa_name"
                name="lpa_name"
                value={formData.lpa_name}
                onChange={handleChange}
                required
                className="input-field"
                placeholder="e.g., Westminster City Council"
              />
            </div>

            <div>
              <label htmlFor="lpa_case_ref" className="label">
                LPA Case Reference (Optional)
              </label>
              <input
                type="text"
                id="lpa_case_ref"
                name="lpa_case_ref"
                value={formData.lpa_case_ref}
                onChange={handleChange}
                className="input-field"
              />
            </div>
          </div>
        </div>

        <div className="card">
          <h2 className="text-xl font-semibold text-gray-900 mb-6">Author Information</h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label htmlFor="author_name" className="label">
                Name *
              </label>
              <input
                type="text"
                id="author_name"
                name="author_name"
                value={formData.author_name}
                onChange={handleChange}
                required
                className="input-field"
              />
            </div>

            <div>
              <label htmlFor="author_role" className="label">
                Role *
              </label>
              <select
                id="author_role"
                name="author_role"
                value={formData.author_role}
                onChange={handleChange}
                required
                className="input-field"
              >
                <option value="Homeowner">Homeowner</option>
                <option value="Architect">Architect</option>
                <option value="Agent">Agent</option>
              </select>
            </div>

            <div>
              <label htmlFor="author_org" className="label">
                Organization (Optional)
              </label>
              <input
                type="text"
                id="author_org"
                name="author_org"
                value={formData.author_org}
                onChange={handleChange}
                className="input-field"
              />
            </div>

            <div>
              <label htmlFor="contact_email" className="label">
                Contact Email (Optional)
              </label>
              <input
                type="email"
                id="contact_email"
                name="contact_email"
                value={formData.contact_email}
                onChange={handleChange}
                className="input-field"
              />
            </div>
          </div>
        </div>

        {/* Actions */}
        <div className="flex items-center justify-end space-x-4 pt-6">
          <Link to="/" className="btn-secondary">
            Cancel
          </Link>
          <button
            type="submit"
            disabled={loading}
            className="btn-primary flex items-center space-x-2"
          >
            {loading ? (
              <>
                <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                <span>Creating...</span>
              </>
            ) : (
              <>
                <Save className="w-5 h-5" />
                <span>Create Project</span>
              </>
            )}
          </button>
        </div>
      </form>
    </div>
  )
}

export default NewProject
