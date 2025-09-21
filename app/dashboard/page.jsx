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
      <div className="flex justify-center items-center min-h-[60vh] bg-gradient-to-br from-blue-50 via-white to-purple-100">
        <div className="animate-spin rounded-full h-12 w-12 border-b-4 border-blue-600 border-t-4 border-purple-400 shadow-lg"></div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-100 py-10 px-2 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        {/* Welcome Section */}
        <div className="mb-10">
          <h1 className="text-4xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-blue-700 via-purple-600 to-pink-500 drop-shadow-lg tracking-tight">
            Welcome back, {user?.firstName || 'there'}! <span className="align-middle">👋</span>
          </h1>
          <div className="h-1 w-28 bg-gradient-to-r from-blue-400 to-purple-400 rounded-full mt-3 mb-2" />
          <p className="text-gray-700 mt-2 text-lg font-medium">
            Build and manage your professional portfolio
          </p>
        </div>

        {/* Progress Overview */}
        <div className="bg-white/80 backdrop-blur-md rounded-2xl shadow-2xl border border-blue-100 p-8 mb-10 animate-fadeInUp">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-2xl font-bold text-blue-700">Portfolio Completion</h2>
            <span className="text-3xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-purple-600">{completionPercentage()}%</span>
          </div>
          <div className="w-full bg-gradient-to-r from-blue-100 to-purple-100 rounded-full h-4 mb-4">
            <div
              className="bg-gradient-to-r from-blue-600 to-purple-600 h-4 rounded-full shadow-lg transition-all duration-500 animate-growBar"
              style={{ width: `${completionPercentage()}%` }}
            ></div>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-base">
            <div className={`p-4 rounded-xl shadow-sm border ${stats.personalDetails ? 'bg-green-50/80 text-green-700 border-green-200' : 'bg-gray-50/80 text-gray-600 border-gray-200'} transition-all`}>
              <div className="font-semibold flex items-center gap-2">👤 Personal Details</div>
              <div className="text-xs mt-1">{stats.personalDetails ? 'Completed' : 'Pending'}</div>
            </div>
            <div className={`p-4 rounded-xl shadow-sm border ${stats.education > 0 ? 'bg-green-50/80 text-green-700 border-green-200' : 'bg-gray-50/80 text-gray-600 border-gray-200'} transition-all`}>
              <div className="font-semibold flex items-center gap-2">🎓 Education</div>
              <div className="text-xs mt-1">{stats.education} added</div>
            </div>
            <div className={`p-4 rounded-xl shadow-sm border ${stats.experience > 0 ? 'bg-green-50/80 text-green-700 border-green-200' : 'bg-gray-50/80 text-gray-600 border-gray-200'} transition-all`}>
              <div className="font-semibold flex items-center gap-2">💼 Experience</div>
              <div className="text-xs mt-1">{stats.experience} added</div>
            </div>
            <div className={`p-4 rounded-xl shadow-sm border ${stats.projects > 0 ? 'bg-green-50/80 text-green-700 border-green-200' : 'bg-gray-50/80 text-gray-600 border-gray-200'} transition-all`}>
              <div className="font-semibold flex items-center gap-2">🚀 Projects</div>
              <div className="text-xs mt-1">{stats.projects} added</div>
            </div>
          </div>
        </div>

        {/* Quick Actions */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-10">
          <Link href="/dashboard/personal" className="block group">
            <div className="bg-white/80 backdrop-blur-md rounded-2xl shadow-xl border border-blue-100 p-8 hover:shadow-blue-200/60 transition-shadow animate-fadeInUp">
              <div className="flex items-center mb-4">
                <div className="text-3xl mr-3">👤</div>
                <h3 className="text-xl font-bold text-gray-900 group-hover:text-blue-700 transition-colors">Personal Details</h3>
              </div>
              <p className="text-gray-600 text-base mb-3">
                Add your basic information and social links
              </p>
              <div className="text-blue-600 text-base font-semibold">
                {stats.personalDetails ? 'Update →' : 'Get Started →'}
              </div>
            </div>
          </Link>

          <Link href="/dashboard/education" className="block group">
            <div className="bg-white/80 backdrop-blur-md rounded-2xl shadow-xl border border-blue-100 p-8 hover:shadow-blue-200/60 transition-shadow animate-fadeInUp">
              <div className="flex items-center mb-4">
                <div className="text-3xl mr-3">🎓</div>
                <h3 className="text-xl font-bold text-gray-900 group-hover:text-blue-700 transition-colors">Education</h3>
              </div>
              <p className="text-gray-600 text-base mb-3">
                Add your educational background and qualifications
              </p>
              <div className="text-blue-600 text-base font-semibold">
                {stats.education > 0 ? `Manage (${stats.education}) →` : 'Add Education →'}
              </div>
            </div>
          </Link>

          <Link href="/dashboard/experience" className="block group">
            <div className="bg-white/80 backdrop-blur-md rounded-2xl shadow-xl border border-blue-100 p-8 hover:shadow-blue-200/60 transition-shadow animate-fadeInUp">
              <div className="flex items-center mb-4">
                <div className="text-3xl mr-3">💼</div>
                <h3 className="text-xl font-bold text-gray-900 group-hover:text-blue-700 transition-colors">Experience</h3>
              </div>
              <p className="text-gray-600 text-base mb-3">
                Add your work experience and achievements
              </p>
              <div className="text-blue-600 text-base font-semibold">
                {stats.experience > 0 ? `Manage (${stats.experience}) →` : 'Add Experience →'}
              </div>
            </div>
          </Link>

          <Link href="/dashboard/projects" className="block group">
            <div className="bg-white/80 backdrop-blur-md rounded-2xl shadow-xl border border-blue-100 p-8 hover:shadow-blue-200/60 transition-shadow animate-fadeInUp">
              <div className="flex items-center mb-4">
                <div className="text-3xl mr-3">🚀</div>
                <h3 className="text-xl font-bold text-gray-900 group-hover:text-blue-700 transition-colors">Projects</h3>
              </div>
              <p className="text-gray-600 text-base mb-3">
                Showcase your projects and technical work
              </p>
              <div className="text-blue-600 text-base font-semibold">
                {stats.projects > 0 ? `Manage (${stats.projects}) →` : 'Add Projects →'}
              </div>
            </div>
          </Link>

          <Link href="/dashboard/preview" className="block group">
            <div className="bg-white/80 backdrop-blur-md rounded-2xl shadow-xl border border-blue-100 p-8 hover:shadow-blue-200/60 transition-shadow animate-fadeInUp">
              <div className="flex items-center mb-4">
                <div className="text-3xl mr-3">👁️</div>
                <h3 className="text-xl font-bold text-gray-900 group-hover:text-blue-700 transition-colors">Preview</h3>
              </div>
              <p className="text-gray-600 text-base mb-3">
                Preview how your portfolio looks to visitors
              </p>
              <div className="text-blue-600 text-base font-semibold">
                View Preview →
              </div>
            </div>
          </Link>

          {user && (
            <Link href={`/portfolio/${user.id}`} target="_blank" className="block group">
              <div className="bg-gradient-to-r from-green-500 to-green-600 text-white rounded-2xl shadow-xl p-8 hover:shadow-green-200/60 transition-shadow animate-fadeInUp">
                <div className="flex items-center mb-4">
                  <div className="text-3xl mr-3">🌐</div>
                  <h3 className="text-xl font-bold group-hover:text-white">Live Portfolio</h3>
                </div>
                <p className="text-green-100 text-base mb-3">
                  View your live portfolio as others see it
                </p>
                <div className="text-white text-base font-semibold">
                  Open Live Site →
                </div>
              </div>
            </Link>
          )}
        </div>

        {/* Quick Tips / Recent Activity */}
        <div className="bg-white/80 backdrop-blur-md rounded-2xl shadow-2xl border border-blue-100 p-8 animate-fadeInUp">
          <h2 className="text-2xl font-bold text-blue-700 mb-4">Quick Tips</h2>
          <div className="space-y-4">
            {!stats.personalDetails && (
              <div className="flex items-start p-4 bg-blue-50/80 rounded-xl border border-blue-100 shadow-sm animate-fadeInUp">
                <div className="text-blue-600 mr-3 text-2xl">💡</div>
                <div>
                  <div className="font-semibold text-blue-900">Complete your personal details first</div>
                  <div className="text-blue-700 text-sm">Start with basic information to make your portfolio more professional</div>
                </div>
              </div>
            )}

            {stats.personalDetails && stats.projects === 0 && (
              <div className="flex items-start p-4 bg-yellow-50/80 rounded-xl border border-yellow-100 shadow-sm animate-fadeInUp">
                <div className="text-yellow-600 mr-3 text-2xl">🚀</div>
                <div>
                  <div className="font-semibold text-yellow-900">Add your first project</div>
                  <div className="text-yellow-700 text-sm">Projects help showcase your technical skills and experience</div>
                </div>
              </div>
            )}

            {stats.personalDetails && stats.experience === 0 && (
              <div className="flex items-start p-4 bg-purple-50/80 rounded-xl border border-purple-100 shadow-sm animate-fadeInUp">
                <div className="text-purple-600 mr-3 text-2xl">💼</div>
                <div>
                  <div className="font-semibold text-purple-900">Add your work experience</div>
                  <div className="text-purple-700 text-sm">Experience section helps employers understand your background</div>
                </div>
              </div>
            )}

            {completionPercentage() === 100 && (
              <div className="flex items-start p-4 bg-green-50/80 rounded-xl border border-green-100 shadow-sm animate-fadeInUp">
                <div className="text-green-600 mr-3 text-2xl">🎉</div>
                <div>
                  <div className="font-semibold text-green-900">Portfolio Complete!</div>
                  <div className="text-green-700 text-sm">Great job! Your portfolio is ready to impress employers</div>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}
