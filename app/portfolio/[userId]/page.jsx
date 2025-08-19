import dbConnect from '@/lib/mongodb'
import Portfolio from '@/models/Portfolio'
import { notFound } from 'next/navigation'
import { formatDateShort } from '@/lib/utils'

export default async function PublicPortfolio({ params }) {
  await dbConnect()
  
  const portfolio = await Portfolio.findOne({ 
    userId: params.userId,
    isPublic: true 
  }).lean()

  if (!portfolio) {
    notFound()
  }

  const { personalDetails, education, projects, experience } = portfolio

  return (
    <div className="min-h-screen bg-white">
      {/* Header Section */}
      <header className="bg-gradient-to-r from-blue-600 to-purple-600 text-white py-16">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <h1 className="text-4xl font-bold mb-4">{personalDetails?.fullName}</h1>
          <p className="text-xl mb-6">{personalDetails?.bio}</p>
          <div className="flex justify-center space-x-6">
            {personalDetails?.socialLinks?.linkedin && (
              <a 
                href={personalDetails.socialLinks.linkedin} 
                className="hover:text-blue-200 transition-colors"
                target="_blank"
                rel="noopener noreferrer"
              >
                LinkedIn
              </a>
            )}
            {personalDetails?.socialLinks?.github && (
              <a 
                href={personalDetails.socialLinks.github} 
                className="hover:text-blue-200 transition-colors"
                target="_blank"
                rel="noopener noreferrer"
              >
                GitHub
              </a>
            )}
            {personalDetails?.socialLinks?.website && (
              <a 
                href={personalDetails.socialLinks.website} 
                className="hover:text-blue-200 transition-colors"
                target="_blank"
                rel="noopener noreferrer"
              >
                Website
              </a>
            )}
          </div>
        </div>
      </header>

      <main className="max-w-4xl mx-auto px-4 py-12">
        {/* Contact Info */}
        {(personalDetails?.email || personalDetails?.phone || personalDetails?.location) && (
          <section className="mb-12">
            <div className="bg-gray-50 rounded-lg p-6">
              <h2 className="text-xl font-semibold mb-4 text-gray-900">Contact Information</h2>
              <div className="grid md:grid-cols-3 gap-4 text-gray-700">
                {personalDetails.email && (
                  <div>
                    <span className="font-medium">Email:</span> {personalDetails.email}
                  </div>
                )}
                {personalDetails.phone && (
                  <div>
                    <span className="font-medium">Phone:</span> {personalDetails.phone}
                  </div>
                )}
                {personalDetails.location && (
                  <div>
                    <span className="font-medium">Location:</span> {personalDetails.location}
                  </div>
                )}
              </div>
            </div>
          </section>
        )}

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
                  {exp.description && <p className="text-gray-700 mb-2">{exp.description}</p>}
                  {exp.achievements && exp.achievements.length > 0 && (
                    <ul className="list-disc list-inside text-gray-700 space-y-1">
                      {exp.achievements.map((achievement, idx) => (
                        <li key={idx}>{achievement}</li>
                      ))}
                    </ul>
                  )}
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
                <div key={index} className="border rounded-lg p-6 shadow-sm hover:shadow-md transition-shadow">
                  {project.image && (
                    <img 
                      src={project.image} 
                      alt={project.title}
                      className="w-full h-48 object-cover rounded mb-4"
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
                      <a 
                        href={project.liveUrl} 
                        className="text-blue-600 hover:text-blue-800 font-medium"
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        Live Demo →
                      </a>
                    )}
                    {project.githubUrl && (
                      <a 
                        href={project.githubUrl} 
                        className="text-gray-600 hover:text-gray-800 font-medium"
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        GitHub →
                      </a>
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
                  <p className="text-gray-600 font-medium">{edu.institution}</p>
                  <p className="text-sm text-gray-500 mb-1">
                    {formatDateShort(edu.startDate)} - {formatDateShort(edu.endDate)}
                  </p>
                  {edu.grade && <p className="text-gray-700">Grade: {edu.grade}</p>}
                  {edu.description && <p className="text-gray-700 mt-2">{edu.description}</p>}
                </div>
              ))}
            </div>
          </section>
        )}
      </main>
    </div>
  )
}
