'use client'

import { useState, useEffect } from 'react'
import { useUser } from '@clerk/nextjs'
import PersonalDetailsForm from '@/components/forms/PersonalDetailsForm'
import { portfolioService } from '@/services/portfolioService'

export default function PersonalDetailsPage() {
  const { user } = useUser()
  const [initialData, setInitialData] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    if (user) {
      loadPersonalDetails()
    }
  }, [user])

  const loadPersonalDetails = async () => {
    try {
      const data = await portfolioService.getPersonalDetails()
      setInitialData(data.personalDetails)
    } catch (error) {
      console.error('Error loading personal details:', error)
    } finally {
      setLoading(false)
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
    <div className="max-w-2xl mx-auto">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900">Personal Details</h1>
        <p className="text-gray-600 mt-2">
          Add your personal information and social links to create your professional profile.
        </p>
      </div>

      <div className="bg-white rounded-lg shadow-sm border p-6">
        <PersonalDetailsForm 
          initialData={initialData}
          onSuccess={() => {
            // Optionally redirect or show success message
          }}
        />
      </div>
    </div>
  )
}
