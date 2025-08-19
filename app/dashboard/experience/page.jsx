'use client'

import { useState, useEffect } from 'react'
import { useUser } from '@clerk/nextjs'
import ExperienceForm from '@/components/forms/ExperienceForm'
import { portfolioService } from '@/services/portfolioService'
import { formatDateShort } from '@/lib/utils'

export default function ExperiencePage() {
  const { user } = useUser()
  const [experienceList, setExperienceList] = useState([])
  const [loading, setLoading] = useState(true)
  const [showForm, setShowForm] = useState(false)

  useEffect(() => {
    if (user) {
      loadExperience()
    }
  }, [user])

  const loadExperience = async () => {
    try {
      const data = await portfolioService.getExperience()
      setExperienceList(data.experience || [])
    } catch (error) {
      console.error('Error loading experience:', error)
    } finally {
      setLoading(false)
    }
  }

  const handleAddExperience = async (experienceData) => {
    try {
      await portfolioService.addExperience(experienceData)
      await loadExperience()
      setShowForm(false)
    } catch (error) {
      console.error('Error adding experience:', error)
    }
  }

  if (loading) {
    return (
      <div className="flex justify-center items-center h-64">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600"></div>
      </div>
    )
  }

  return (
    <div className="max-w-4xl mx-auto">
      <div className="mb-8 flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Work Experience</h1>
          <p className="text-gray-600 mt-2">
            Add your professional work experience and achievements.
          </p>
        </div>
        <button
          onClick={() => setShowForm(true)}
          className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors"
        >
          + Add Experience
        </button>
      </div>

      {/* Experience List */}
      <div className="space-y-6 mb-8">
        {experienceList.map((exp, index) => (
          <div key={index} className="bg-white rounded-lg shadow-sm border p-6">
            <div className="flex justify-between items-start mb-4">
              <div>
                <h3 className="text-xl font-semibold text-gray-900">{exp.position}</h3>
                <p className="text-lg text-blue-600 font-medium">{exp.company}</p>
                <p className="text-gray-600">{exp.location}</p>
              </div>
              <div className="text-right">
                <p className="text-sm text-gray-500">
                  {formatDateShort(exp.startDate)} - {exp.current ? 'Present' : formatDateShort(exp.endDate)}
                </p>
                {exp.current && (
                  <span className="inline-block bg-green-100 text-green-800 px-2 py-1 rounded-full text-xs font-medium mt-1">
                    Current
                  </span>
                )}
              </div>
            </div>
            
            {exp.description && (
              <p className="text-gray-700 mb-4">{exp.description}</p>
            )}
            
            {exp.achievements && exp.achievements.length > 0 && (
              <div>
                <h4 className="font-medium text-gray-900 mb-2">Key Achievements:</h4>
                <ul className="list-disc list-inside space-y-1 text-gray-700">
                  {exp.achievements.map((achievement, idx) => (
                    <li key={idx}>{achievement}</li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        ))}
        
        {experienceList.length === 0 && (
          <div className="text-center py-12">
            <div className="text-gray-400 text-6xl mb-4">💼</div>
            <h3 className="text-lg font-medium text-gray-900 mb-2">No experience added yet</h3>
            <p className="text-gray-600 mb-4">Start by adding your professional work experience.</p>
            <button
              onClick={() => setShowForm(true)}
              className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors"
            >
              Add Your First Experience
            </button>
          </div>
        )}
      </div>

      {/* Add Experience Form */}
      {showForm && (
        <div className="bg-white rounded-lg shadow-sm border p-6">
          <div className="flex justify-between items-center mb-6">
            <h2 className="text-xl font-semibold">Add Work Experience</h2>
            <button
              onClick={() => setShowForm(false)}
              className="text-gray-500 hover:text-gray-700"
            >
              ✕
            </button>
          </div>
          <ExperienceForm onSubmit={handleAddExperience} />
        </div>
      )}
    </div>
  )
}
