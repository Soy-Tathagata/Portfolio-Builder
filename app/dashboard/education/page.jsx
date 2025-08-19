'use client'

import { useState, useEffect } from 'react'
import { useUser } from '@clerk/nextjs'
import EducationForm from '@/components/forms/EducationForm'
import { portfolioService } from '@/services/portfolioService'

export default function EducationPage() {
  const { user } = useUser()
  const [educationList, setEducationList] = useState([])
  const [loading, setLoading] = useState(true)
  const [showForm, setShowForm] = useState(false)

  useEffect(() => {
    if (user) {
      loadEducation()
    }
  }, [user])

  const loadEducation = async () => {
    try {
      const data = await portfolioService.getEducation()
      setEducationList(data.education || [])
    } catch (error) {
      console.error('Error loading education:', error)
    } finally {
      setLoading(false)
    }
  }

  const handleAddEducation = async (educationData) => {
    try {
      await portfolioService.addEducation(educationData)
      await loadEducation()
      setShowForm(false)
    } catch (error) {
      console.error('Error adding education:', error)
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
          <h1 className="text-3xl font-bold text-gray-900">Education</h1>
          <p className="text-gray-600 mt-2">
            Add your educational background and qualifications.
          </p>
        </div>
        <button
          onClick={() => setShowForm(true)}
          className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors"
        >
          + Add Education
        </button>
      </div>

      {/* Education List */}
      <div className="space-y-4 mb-8">
        {educationList.map((edu, index) => (
          <div key={index} className="bg-white rounded-lg shadow-sm border p-6">
            <h3 className="text-xl font-semibold text-gray-900">{edu.degree}</h3>
            <p className="text-gray-600">{edu.institution}</p>
            <p className="text-sm text-gray-500 mt-1">
              {new Date(edu.startDate).getFullYear()} - {new Date(edu.endDate).getFullYear()}
            </p>
            {edu.grade && <p className="text-sm text-gray-600 mt-2">Grade: {edu.grade}</p>}
          </div>
        ))}
      </div>

      {/* Add Education Form */}
      {showForm && (
        <div className="bg-white rounded-lg shadow-sm border p-6">
          <div className="flex justify-between items-center mb-6">
            <h2 className="text-xl font-semibold">Add Education</h2>
            <button
              onClick={() => setShowForm(false)}
              className="text-gray-500 hover:text-gray-700"
            >
              ✕
            </button>
          </div>
          <EducationForm onSubmit={handleAddEducation} />
        </div>
      )}
    </div>
  )
}
