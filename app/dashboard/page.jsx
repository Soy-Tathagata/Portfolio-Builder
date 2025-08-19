'use client'

import { useState, useEffect } from 'react'
import { useUser } from '@clerk/nextjs'
import { portfolioService } from '@/services/portfolioService'
import Link from 'next/link'

export default function DashboardPage() {
  const { user } = useUser()
  const [portfolio, setPortfolio] = useState(null)
  const [loading, setLoading] = useState(true)
  const [stats, setStats] = useState({
    personalDetails: false,
    education: 0,
    experience: 0,
    projects: 0
  })

  useEffect(() => {
    if (user) {
      loadDashboardData()
    }
  }, [user])

  const loadDashboardData = async () => {
    try {
      const data = await portfolioService.getFullPortfolio()
      setPortfolio(data.portfolio)
      
      // Calculate completion stats
      if (data.portfolio) {
        setStats({
          personalDetails: !!data.portfolio.personalDetails?.fullName,
          education: data.portfolio.education?.length || 0,
          experience: data.portfolio.experience?.length || 0,
          projects: data.portfolio.projects?.length || 0
        })
      }
    } catch (error) {
      console.error('Error loading dashboard data:', error)
    } finally {
      setLoading(false)
    }
  }

  const completionPercentage = () => {
    let completed = 0
    let total = 4

    if (stats.personalDetails) completed++
    if (stats.education > 0) completed++
    if (stats.experience > 0) completed++
    if (stats.projects > 0) completed++

    return Math.round((completed / total) * 100)
  }

  if (loading) {
    return (
      <div className="flex justify-center items-center h-64">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600"></div>
      </div>
    )
  }

  return (
    <div className="max-w-7xl mx-auto">
      {/* Welcome Section */}
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900">
          Welcome back, {user?.firstName || 'there'}! 👋
        </h1>
        <p className="text-gray-600 mt-2">
          Build and manage your professional portfolio
        </p>
      </div>

      {/* Progress Overview */}
      <div className="bg-white rounded-lg shadow-sm border p-6 mb-8">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-xl font-semibold text-gray-900">Portfolio Completion</h2>
          <span className="text-2xl font-bold text-blue-600">{completionPercentage()}%</span>
        </div>
        
        <div className="w-full bg-gray-200 rounded-full h-3 mb-4">
          <div 
            className="bg-blue-600 h-3 rounded-full transition-all duration-300"
            style={{ width: `${completionPercentage()}%` }}
          ></div>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm">
          <div className={`p-3 rounded-lg ${stats.personalDetails ? 'bg-green-50 text-green-700' : 'bg-gray-50 text-gray-600'}`}>
            <div className="font-medium">Personal Details</div>
            <div className="text-xs mt-1">{stats.personalDetails ? 'Completed' : 'Pending'}</div>
          </div>
          <div className={`p-3 rounded-lg ${stats.education > 0 ? 'bg-green-50 text-green-700' : 'bg-gray-50 text-gray-600'}`}>
            <div className="font-medium">Education</div>
            <div className="text-xs mt-1">{stats.education} added</div>
          </div>
          <div className={`p-3 rounded-lg ${stats.experience > 0 ? 'bg-green-50 text-green-700' : 'bg-gray-50 text-gray-600'}`}>
            <div className="font-medium">Experience</div>
            <div className="text-xs mt-1">{stats.experience} added</div>
          </div>
          <div className={`p-3 rounded-lg ${stats.projects > 0 ? 'bg-green-50 text-green-700' : 'bg-gray-50 text-gray-600'}`}>
            <div className="font-medium">Projects</div>
            <div className="text-xs mt-1">{stats.projects} added</div>
          </div>
        </div>
      </div>

      {/* Quick Actions */}
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
        <Link href="/dashboard/personal" className="block">
          <div className="bg-white rounded-lg shadow-sm border p-6 hover:shadow-md transition-shadow">
            <div className="flex items-center mb-4">
              <div className="text-2xl mr-3">👤</div>
              <h3 className="text-lg font-semibold text-gray-900">Personal Details</h3>
            </div>
            <p className="text-gray-600 text-sm mb-3">
              Add your basic information and social links
            </p>
            <div className="text-blue-600 text-sm font-medium">
              {stats.personalDetails ? 'Update →' : 'Get Started →'}
            </div>
          </div>
        </Link>

        <Link href="/dashboard/education" className="block">
          <div className="bg-white rounded-lg shadow-sm border p-6 hover:shadow-md transition-shadow">
            <div className="flex items-center mb-4">
              <div className="text-2xl mr-3">🎓</div>
              <h3 className="text-lg font-semibold text-gray-900">Education</h3>
            </div>
            <p className="text-gray-600 text-sm mb-3">
              Add your educational background and qualifications
            </p>
            <div className="text-blue-600 text-sm font-medium">
              {stats.education > 0 ? `Manage (${stats.education}) →` : 'Add Education →'}
            </div>
          </div>
        </Link>

        <Link href="/dashboard/experience" className="block">
          <div className="bg-white rounded-lg shadow-sm border p-6 hover:shadow-md transition-shadow">
            <div className="flex items-center mb-4">
              <div className="text-2xl mr-3">💼</div>
              <h3 className="text-lg font-semibold text-gray-900">Experience</h3>
            </div>
            <p className="text-gray-600 text-sm mb-3">
              Add your work experience and achievements
            </p>
            <div className="text-blue-600 text-sm font-medium">
              {stats.experience > 0 ? `Manage (${stats.experience}) →` : 'Add Experience →'}
            </div>
          </div>
        </Link>

        <Link href="/dashboard/projects" className="block">
          <div className="bg-white rounded-lg shadow-sm border p-6 hover:shadow-md transition-shadow">
            <div className="flex items-center mb-4">
              <div className="text-2xl mr-3">🚀</div>
              <h3 className="text-lg font-semibold text-gray-900">Projects</h3>
            </div>
            <p className="text-gray-600 text-sm mb-3">
              Showcase your projects and technical work
            </p>
            <div className="text-blue-600 text-sm font-medium">
              {stats.projects > 0 ? `Manage (${stats.projects}) →` : 'Add Projects →'}
            </div>
          </div>
        </Link>

        <Link href="/dashboard/preview" className="block">
          <div className="bg-white rounded-lg shadow-sm border p-6 hover:shadow-md transition-shadow">
            <div className="flex items-center mb-4">
              <div className="text-2xl mr-3">👁️</div>
              <h3 className="text-lg font-semibold text-gray-900">Preview</h3>
            </div>
            <p className="text-gray-600 text-sm mb-3">
              Preview how your portfolio looks to visitors
            </p>
            <div className="text-blue-600 text-sm font-medium">
              View Preview →
            </div>
          </div>
        </Link>

        {user && (
          <Link href={`/portfolio/${user.id}`} target="_blank" className="block">
            <div className="bg-gradient-to-r from-green-500 to-green-600 text-white rounded-lg shadow-sm p-6 hover:shadow-md transition-shadow">
              <div className="flex items-center mb-4">
                <div className="text-2xl mr-3">🌐</div>
                <h3 className="text-lg font-semibold">Live Portfolio</h3>
              </div>
              <p className="text-green-100 text-sm mb-3">
                View your live portfolio as others see it
              </p>
              <div className="text-white text-sm font-medium">
                Open Live Site →
              </div>
            </div>
          </Link>
        )}
      </div>

      {/* Recent Activity */}
      <div className="bg-white rounded-lg shadow-sm border p-6">
        <h2 className="text-xl font-semibold text-gray-900 mb-4">Quick Tips</h2>
        <div className="space-y-3">
          {!stats.personalDetails && (
            <div className="flex items-start p-3 bg-blue-50 rounded-lg">
              <div className="text-blue-600 mr-3">💡</div>
              <div>
                <div className="font-medium text-blue-900">Complete your personal details first</div>
                <div className="text-blue-700 text-sm">Start with basic information to make your portfolio more professional</div>
              </div>
            </div>
          )}
          
          {stats.personalDetails && stats.projects === 0 && (
            <div className="flex items-start p-3 bg-yellow-50 rounded-lg">
              <div className="text-yellow-600 mr-3">🚀</div>
              <div>
                <div className="font-medium text-yellow-900">Add your first project</div>
                <div className="text-yellow-700 text-sm">Projects help showcase your technical skills and experience</div>
              </div>
            </div>
          )}

          {stats.personalDetails && stats.experience === 0 && (
            <div className="flex items-start p-3 bg-purple-50 rounded-lg">
              <div className="text-purple-600 mr-3">💼</div>
              <div>
                <div className="font-medium text-purple-900">Add your work experience</div>
                <div className="text-purple-700 text-sm">Experience section helps employers understand your background</div>
              </div>
            </div>
          )}

          {completionPercentage() === 100 && (
            <div className="flex items-start p-3 bg-green-50 rounded-lg">
              <div className="text-green-600 mr-3">🎉</div>
              <div>
                <div className="font-medium text-green-900">Portfolio Complete!</div>
                <div className="text-green-700 text-sm">Great job! Your portfolio is ready to impress employers</div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
