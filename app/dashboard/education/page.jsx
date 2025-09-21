'use client'

import { useState, useEffect } from 'react'
import { useUser } from '@clerk/nextjs'
import EducationForm from '@/components/forms/EducationForm'
import { portfolioService } from '@/services/portfolioService'
import { formatDateShort } from '@/lib/utils'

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
      <div className="flex justify-center items-center min-h-[60vh] bg-gradient-to-br from-blue-50 via-white to-purple-100">
        <div className="animate-spin rounded-full h-14 w-14 border-b-4 border-blue-600 border-t-4 border-purple-400 shadow-lg"></div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-100 py-12 px-2 sm:px-6 lg:px-8">
      <div className="max-w-5xl mx-auto">
        {/* Page Header */}
        <div className="mb-12 flex flex-col sm:flex-row justify-between items-center gap-6">
          <div>
            <h1 className="text-5xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-blue-700 via-purple-600 to-pink-500 drop-shadow-lg tracking-tight">🎓 Education</h1>
            <div className="h-1 w-24 bg-gradient-to-r from-blue-400 to-purple-400 rounded-full mt-3 mb-2" />
            <p className="text-gray-700 mt-2 text-lg font-medium">
              Showcase your academic background and achievements.
            </p>
          </div>

          <button
            onClick={() => setShowForm(true)}
            className="bg-gradient-to-r from-blue-600 to-purple-600 text-white px-7 py-3 rounded-xl shadow-xl hover:from-purple-700 hover:to-pink-600 transition-all duration-200 focus:ring-4 focus:ring-offset-2 focus:ring-blue-300 font-semibold text-lg flex items-center gap-2"
          >
            <span className="text-2xl">➕</span> Add Education
          </button>
        </div>

        {/* Education Timeline / Cards */}
        {educationList.length > 0 ? (
          <div className="relative border-l-4 border-blue-200 pl-8 space-y-12">
            {educationList.map((edu, index) => (
              <div
                key={index}
                className="relative bg-white/70 backdrop-blur-md rounded-2xl shadow-2xl hover:shadow-pink-200/60 transition-shadow border border-blue-100 p-8 group overflow-hidden animate-fadeInUp"
                style={{ animationDelay: `${index * 80}ms` }}
              >
                {/* Timeline Circle */}
                <div className="absolute -left-5 top-8 w-10 h-10 rounded-full bg-gradient-to-br from-blue-600 to-purple-500 ring-4 ring-blue-100 flex items-center justify-center text-white text-2xl shadow-lg">
                  🎓
                </div>

                {/* Content */}
                <h3 className="text-2xl font-bold text-gray-900 group-hover:text-blue-700 transition-colors">{edu.degree}</h3>
                <p className="text-lg font-semibold text-purple-600 mt-1">{edu.institution}</p>
                <p className="text-sm text-gray-500 mt-1">
                  {formatDateShort(edu.startDate)} - {formatDateShort(edu.endDate)}
                </p>

                {/* Extra Info */}
                {edu.grade && (
                  <span className="mt-3 inline-block bg-green-100/80 text-green-800 px-4 py-1 rounded-full text-sm font-semibold shadow-sm">
                    Grade: {edu.grade}
                  </span>
                )}

                {edu.description && (
                  <p className="mt-4 text-gray-700 leading-relaxed border-l-4 border-blue-200 pl-4 italic">{edu.description}</p>
                )}
              </div>
            ))}
          </div>
        ) : (
          <div className="bg-white/70 backdrop-blur-md border-2 border-dashed border-blue-200 rounded-2xl p-16 text-center shadow-xl animate-fadeInUp">
            <span className="text-7xl block mb-4">📘</span>
            <h2 className="text-3xl font-bold text-gray-900">
              No Education Added Yet
            </h2>
            <p className="text-gray-600 mt-2 text-lg">
              Add your first qualification to get started.
            </p>
            <button
              onClick={() => setShowForm(true)}
              className="mt-8 bg-gradient-to-r from-blue-600 to-purple-600 text-white px-8 py-3 rounded-xl shadow-lg hover:from-purple-700 hover:to-pink-600 transition-all text-lg font-semibold"
            >
              <span className="text-2xl">➕</span> Add Your First Education
            </button>
          </div>
        )}

        {/* Add Education Form Modal */}
        {showForm && (
          <div className="fixed inset-0 bg-black/50 flex justify-center items-center z-50 animate-fadeIn">
            <div className="bg-white/80 backdrop-blur-2xl rounded-2xl shadow-2xl w-full max-w-lg transform transition-all scale-100 animate-fadeInUp border border-blue-200">
              {/* Header */}
              <div className="flex justify-between items-center border-b px-8 py-5">
                <h2 className="text-2xl font-bold text-blue-700">Add Education</h2>
                <button
                  onClick={() => setShowForm(false)}
                  className="text-gray-500 hover:text-red-500 text-3xl font-bold transition-colors"
                  aria-label="Close modal"
                >
                  ✕
                </button>
              </div>

              {/* Form Content */}
              <div className="px-8 py-8">
                <EducationForm onSubmit={handleAddEducation} />
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
