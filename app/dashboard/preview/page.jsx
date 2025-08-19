'use client'

import { useState, useEffect } from 'react'
import { useUser } from '@clerk/nextjs'
import { portfolioService } from '@/services/portfolioService'
import { formatDateShort } from '@/lib/utils'
import Link from 'next/link'

export default function PreviewPage() {
  const { user } = useUser()
  const [portfolio, setPortfolio] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    if (user) {
      loadPortfolio()
    }
  }, [user])

  const loadPortfolio = async () => {
    try {
      const data = await portfolioService.getFullPortfolio()
      setPortfolio(data.portfolio)
    } catch (error) {
      console.error('Error loading portfolio:', error)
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

  if (!portfolio) {
    return (
      <div className="text-center py-12">
        <h2 className="text-2xl font-bold text-gray-900 mb-4">No Portfolio Data</h2>
        <p className="text-gray-600 mb-6">Please fill out your portfolio sections first.</p>
        <Link href="/dashboard/personal" className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700">
          Get Started
        </Link>
      </div>
    )
  }

  const { personalDetails, education, projects, experience } = portfolio

  return (
    <div className="max-w-4xl mx-auto">
      <div className="mb-8 flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Portfolio Preview</h1>
          <p className="text-gray-600 mt-2">
            This is how your portfolio will look to visitors.
          </p>
        </div>
        <div className="space-x-3">
          <Link 
            href={`/portfolio/${user.id}`}
            target="_blank"
            className="bg-green-600 text-white px-4 py-2 rounded-lg hover:bg-green-700 transition-colors"
          >
            View Live Portfolio →
          </Link>
        </div>
      </div>

      {/* Preview Container */}
      <div className="bg-white rounded-lg shadow-lg overflow-hidden">
        {/* Header Section */}
        <header className="bg-gradient-to-r from-blue-600 to-purple-600 text-white py-16">
          <div className="max-w-4xl mx-auto px-6 text-center">
            <h1 className="text-4xl font-bold mb-4">{personalDetails?.fullName || 'Your Name'}</h1>
            <p className="text-xl mb-6">{personalDetails?.bio || 'Your professional bio will appear here'}</p>
            <div className="flex justify-center space-x-6">
              {personalDetails?.socialLinks?.linkedin && (
                <div className="text-blue-200">LinkedIn</div>
              )}
              {personalDetails?.socialLinks?.github && (
                <div className="text-blue-200">GitHub</div>
              )}
              {personalDetails?.socialLinks?.website && (
                <div className="text-blue-200">Website</div>
              )}
            </div>
          </div>
        </header>

        <main className="max-w-4xl mx-auto px-6 py-12">
          {/* Experience Section */}
          {experience && experience.length > 0 && (
            <section className="mb-12">
              <h2 className="text-3xl font-bold mb-6 text-gray-900">Experience</h2>
              <div className="space-y-6">
                {experience.map((exp, index) => (
                  <div key={index} className="border-l-4 border-blue-500 pl-6">
                    <h3 className="text-xl font-semibold text-gray-900">{exp.position}</h3>
                    <p className="text-gray-600 font-medium">{exp.company} • {exp.location}</p>
                    <p className="text-sm text-gray-500 mb-2">
                      {formatDateShort(exp.startDate)} - {exp.current ? 'Present' : formatDateShort(exp.endDate)}
                    </p>
                    {exp.description && <p className="text-gray-700">{exp.description}</p>}
                  </div>
                ))}
              </div>
            </section>
          )}

          {/* Projects Section */}
          {projects && projects.length > 0 && (
            <section className="mb-12">
              <h2 className="text-3xl font-bold mb-6 text-gray-900">Projects</h2>
              <div className="grid md:grid-cols-2 gap-6">
                {projects.map((project, index) => (
                  <div key={index} className="border rounded-lg p-6 shadow-sm">
                    {project.image && (
                      <img 
                        src={project.image} 
                        alt={project.title}
                        className="w-full h-40 object-cover rounded mb-4"
                      />
                    )}
                    <h3 className="text-xl font-semibold mb-2 text-gray-900">{project.title}</h3>
                    <p className="text-gray-700 mb-4">{project.description}</p>
                    {project.technologies && (
                      <div className="flex flex-wrap gap-2 mb-4">
                        {project.technologies.map((tech, techIndex) => (
                          <span 
                            key={techIndex}
                            className="bg-blue-100 text-blue-800 px-2 py-1 rounded text-sm font-medium"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>
                    )}
                    <div className="flex space-x-4">
                      {project.liveUrl && (
                        <span className="text-blue-600 text-sm">Live Demo</span>
                      )}
                      {project.githubUrl && (
                        <span className="text-gray-600 text-sm">GitHub</span>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </section>
          )}

          {/* Education Section */}
          {education && education.length > 0 && (
            <section>
              <h2 className="text-3xl font-bold mb-6 text-gray-900">Education</h2>
              <div className="space-y-4">
                {education.map((edu, index) => (
                  <div key={index} className="border-l-4 border-green-500 pl-6">
                    <h3 className="text-xl font-semibold text-gray-900">{edu.degree}</h3>
                    <p className="text-gray-600">{edu.institution}</p>
                    <p className="text-sm text-gray-500">
                      {formatDateShort(edu.startDate)} - {formatDateShort(edu.endDate)}
                    </p>
                    {edu.grade && <p className="text-gray-700 mt-1">Grade: {edu.grade}</p>}
                  </div>
                ))}
              </div>
            </section>
          )}
        </main>
      </div>
    </div>
  )
}
