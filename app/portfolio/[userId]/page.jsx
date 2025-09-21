import dbConnect from '@/lib/mongodb'
import Portfolio from '@/models/Portfolio'
import { notFound } from 'next/navigation'
import { formatDateShort } from '@/lib/utils'

export default async function PublicPortfolio({ params }) {
  await dbConnect()
  
  const { userId } = await params
  
  const portfolio = await Portfolio.findOne({ 
    userId: userId,
    isPublic: true 
  }).lean()

  if (!portfolio) {
    notFound()
  }

  const { personalDetails, education, projects, experience } = portfolio

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-100">
      {/* Header Section */}
      <header className="bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 text-white py-20 relative overflow-hidden">
        <div className="absolute inset-0 bg-black/10"></div>
        <div className="max-w-4xl mx-auto px-4 text-center relative z-10">
          <div className="mb-6">
            <div className="w-24 h-24 mx-auto mb-6 bg-white/20 rounded-full flex items-center justify-center backdrop-blur-sm">
              <span className="text-4xl">👤</span>
            </div>
            <h1 className="text-5xl font-extrabold mb-4 bg-gradient-to-r from-white to-blue-100 bg-clip-text text-transparent drop-shadow-lg">
              {personalDetails?.fullName}
            </h1>
            <p className="text-xl mb-8 text-blue-100 max-w-2xl mx-auto leading-relaxed">
              {personalDetails?.bio}
            </p>
          </div>
          
          {/* Social Links as Gradient Chips */}
          <div className="flex flex-wrap justify-center gap-4">
            {personalDetails?.socialLinks?.linkedin && (
              <a 
                href={personalDetails.socialLinks.linkedin} 
                className="group bg-gradient-to-r from-blue-500 to-blue-600 hover:from-blue-600 hover:to-blue-700 text-white px-6 py-3 rounded-full font-semibold shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-105 flex items-center gap-2"
                target="_blank"
                rel="noopener noreferrer"
              >
                <span className="text-lg">💼</span>
                LinkedIn
              </a>
            )}
            {personalDetails?.socialLinks?.github && (
              <a 
                href={personalDetails.socialLinks.github} 
                className="group bg-gradient-to-r from-gray-700 to-gray-800 hover:from-gray-800 hover:to-gray-900 text-white px-6 py-3 rounded-full font-semibold shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-105 flex items-center gap-2"
                target="_blank"
                rel="noopener noreferrer"
              >
                <span className="text-lg">🐙</span>
                GitHub
              </a>
            )}
            {personalDetails?.socialLinks?.website && (
              <a 
                href={personalDetails.socialLinks.website} 
                className="group bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600 text-white px-6 py-3 rounded-full font-semibold shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-105 flex items-center gap-2"
                target="_blank"
                rel="noopener noreferrer"
              >
                <span className="text-lg">🌐</span>
                Website
              </a>
            )}
          </div>
        </div>
      </header>

      <main className="max-w-4xl mx-auto px-4 py-12">
        {/* Contact Info */}
        {(personalDetails?.email || personalDetails?.phone || personalDetails?.location) && (
          <section className="mb-16">
            <div className="bg-white/80 backdrop-blur-sm rounded-2xl p-8 shadow-xl border border-white/20">
              <h2 className="text-2xl font-bold mb-6 text-gray-900 flex items-center gap-3">
                <span className="text-3xl">📧</span>
                Contact Information
              </h2>
              <div className="flex flex-wrap gap-4">
                {personalDetails.email && (
                  <div className="bg-gradient-to-r from-blue-100 to-blue-200 hover:from-blue-200 hover:to-blue-300 text-blue-800 px-6 py-3 rounded-full font-semibold shadow-md hover:shadow-lg transition-all duration-300 flex items-center gap-2">
                    <span className="text-lg">✉️</span>
                    {personalDetails.email}
                  </div>
                )}
                {personalDetails.phone && (
                  <div className="bg-gradient-to-r from-green-100 to-green-200 hover:from-green-200 hover:to-green-300 text-green-800 px-6 py-3 rounded-full font-semibold shadow-md hover:shadow-lg transition-all duration-300 flex items-center gap-2">
                    <span className="text-lg">📱</span>
                    {personalDetails.phone}
                  </div>
                )}
                {personalDetails.location && (
                  <div className="bg-gradient-to-r from-purple-100 to-purple-200 hover:from-purple-200 hover:to-purple-300 text-purple-800 px-6 py-3 rounded-full font-semibold shadow-md hover:shadow-lg transition-all duration-300 flex items-center gap-2">
                    <span className="text-lg">📍</span>
                    {personalDetails.location}
                  </div>
                )}
              </div>
            </div>
          </section>
        )}

        {/* Experience Section */}
        {experience && experience.length > 0 && (
          <section className="mb-16">
            <h2 className="text-4xl font-bold mb-8 text-gray-900 flex items-center gap-3">
              <span className="text-4xl">💼</span>
              Professional Experience
            </h2>
            <div className="space-y-8">
              {experience.map((exp, index) => (
                <div key={index} className="bg-white/80 backdrop-blur-sm rounded-2xl p-8 shadow-xl border border-white/20 hover:shadow-2xl transition-all duration-300 relative overflow-hidden">
                  <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-blue-500 to-purple-500"></div>
                  
                  <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-4 mb-6">
                    <div className="flex-1">
                      <h3 className="text-2xl font-bold text-gray-900 mb-2">{exp.position}</h3>
                      <div className="flex flex-wrap items-center gap-4 mb-3">
                        <div className="bg-gradient-to-r from-blue-100 to-blue-200 text-blue-800 px-4 py-2 rounded-full font-semibold flex items-center gap-2">
                          <span className="text-lg">🏢</span>
                          {exp.company}
                        </div>
                        {exp.location && (
                          <div className="bg-gradient-to-r from-gray-100 to-gray-200 text-gray-700 px-4 py-2 rounded-full font-medium flex items-center gap-2">
                            <span className="text-lg">📍</span>
                            {exp.location}
                          </div>
                        )}
                      </div>
                      <div className="bg-gradient-to-r from-green-100 to-green-200 text-green-800 px-4 py-2 rounded-full font-semibold inline-flex items-center gap-2">
                        <span className="text-lg">📅</span>
                        {formatDateShort(exp.startDate)} - {exp.current ? 'Present' : formatDateShort(exp.endDate)}
                        {exp.current && (
                          <span className="bg-green-500 text-white px-2 py-1 rounded-full text-xs font-bold ml-2">
                            Current
                          </span>
                        )}
                      </div>
                    </div>
                  </div>
                  
                  {exp.description && (
                    <div className="mb-6">
                      <p className="text-gray-700 leading-relaxed text-lg">{exp.description}</p>
                    </div>
                  )}
                  
                  {exp.achievements && exp.achievements.length > 0 && (
                    <div>
                      <h4 className="text-lg font-semibold text-gray-900 mb-4 flex items-center gap-2">
                        <span className="text-xl">🏆</span>
                        Key Achievements
                      </h4>
                      <div className="grid gap-3">
                        {exp.achievements.map((achievement, idx) => (
                          <div key={idx} className="bg-gradient-to-r from-yellow-50 to-orange-50 border-l-4 border-yellow-400 p-4 rounded-r-lg">
                            <p className="text-gray-700 font-medium">• {achievement}</p>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              ))}
            </div>
          </section>
        )}

        {/* Projects Section */}
        {projects && projects.length > 0 && (
          <section className="mb-16">
            <h2 className="text-4xl font-bold mb-8 text-gray-900 flex items-center gap-3">
              <span className="text-4xl">🚀</span>
              Featured Projects
            </h2>
            <div className="grid md:grid-cols-2 gap-8">
              {projects.map((project, index) => (
                <div key={index} className="bg-white/80 backdrop-blur-sm rounded-2xl overflow-hidden shadow-xl border border-white/20 hover:shadow-2xl transition-all duration-300 group">
                  {project.image && (
                    <div className="relative overflow-hidden">
                      <img 
                        src={project.image} 
                        alt={project.title}
                        className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-300"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent"></div>
                    </div>
                  )}
                  <div className="p-8">
                    <h3 className="text-2xl font-bold mb-4 text-gray-900 group-hover:text-blue-600 transition-colors">
                      {project.title}
                    </h3>
                    <p className="text-gray-700 mb-6 leading-relaxed">{project.description}</p>
                    
                    {project.technologies && (
                      <div className="mb-6">
                        <h4 className="text-sm font-semibold text-gray-600 mb-3 flex items-center gap-2">
                          <span className="text-lg">🛠️</span>
                          Technologies Used
                        </h4>
                        <div className="flex flex-wrap gap-2">
                          {project.technologies.map((tech, techIndex) => (
                            <span 
                              key={techIndex}
                              className="bg-gradient-to-r from-blue-100 to-purple-100 text-blue-800 px-3 py-1 rounded-full text-sm font-semibold border border-blue-200"
                            >
                              {tech}
                            </span>
                          ))}
                        </div>
                      </div>
                    )}
                    
                    <div className="flex flex-wrap gap-3">
                      {project.liveUrl && (
                        <a 
                          href={project.liveUrl} 
                          className="bg-gradient-to-r from-green-500 to-green-600 hover:from-green-600 hover:to-green-700 text-white px-6 py-3 rounded-full font-semibold shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-105 flex items-center gap-2"
                          target="_blank"
                          rel="noopener noreferrer"
                        >
                          <span className="text-lg">🌐</span>
                          Live Demo
                        </a>
                      )}
                      {project.githubUrl && (
                        <a 
                          href={project.githubUrl} 
                          className="bg-gradient-to-r from-gray-700 to-gray-800 hover:from-gray-800 hover:to-gray-900 text-white px-6 py-3 rounded-full font-semibold shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-105 flex items-center gap-2"
                          target="_blank"
                          rel="noopener noreferrer"
                        >
                          <span className="text-lg">🐙</span>
                          View Code
                        </a>
                      )}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* Education Section */}
        {education && education.length > 0 && (
          <section className="mb-16">
            <h2 className="text-4xl font-bold mb-8 text-gray-900 flex items-center gap-3">
              <span className="text-4xl">🎓</span>
              Education & Qualifications
            </h2>
            <div className="space-y-6">
              {education.map((edu, index) => (
                <div key={index} className="bg-white/80 backdrop-blur-sm rounded-2xl p-8 shadow-xl border border-white/20 hover:shadow-2xl transition-all duration-300 relative overflow-hidden">
                  <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-green-500 to-emerald-500"></div>
                  
                  <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-4 mb-6">
                    <div className="flex-1">
                      <h3 className="text-2xl font-bold text-gray-900 mb-2">{edu.degree}</h3>
                      <div className="flex flex-wrap items-center gap-4 mb-3">
                        <div className="bg-gradient-to-r from-green-100 to-green-200 text-green-800 px-4 py-2 rounded-full font-semibold flex items-center gap-2">
                          <span className="text-lg">🏫</span>
                          {edu.institution}
                        </div>
                        {edu.field && (
                          <div className="bg-gradient-to-r from-blue-100 to-blue-200 text-blue-800 px-4 py-2 rounded-full font-medium flex items-center gap-2">
                            <span className="text-lg">📚</span>
                            {edu.field}
                          </div>
                        )}
                      </div>
                      <div className="flex flex-wrap items-center gap-4">
                        <div className="bg-gradient-to-r from-purple-100 to-purple-200 text-purple-800 px-4 py-2 rounded-full font-semibold flex items-center gap-2">
                          <span className="text-lg">📅</span>
                          {formatDateShort(edu.startDate)} - {formatDateShort(edu.endDate)}
                        </div>
                        {edu.grade && (
                          <div className="bg-gradient-to-r from-yellow-100 to-yellow-200 text-yellow-800 px-4 py-2 rounded-full font-semibold flex items-center gap-2">
                            <span className="text-lg">🏆</span>
                            Grade: {edu.grade}
                          </div>
                        )}
                      </div>
                    </div>
                  </div>
                  
                  {edu.description && (
                    <div className="bg-gradient-to-r from-gray-50 to-blue-50 border-l-4 border-blue-400 p-4 rounded-r-lg">
                      <p className="text-gray-700 leading-relaxed">{edu.description}</p>
                    </div>
                  )}
                </div>
              ))}
            </div>
          </section>
        )}
      </main>
    </div>
  )
}
