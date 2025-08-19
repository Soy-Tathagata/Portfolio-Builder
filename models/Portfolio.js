import mongoose from 'mongoose'

const SocialLinksSchema = new mongoose.Schema({
  linkedin: String,
  github: String,
  twitter: String,
  website: String,
  instagram: String
}, { _id: false })

const PersonalDetailsSchema = new mongoose.Schema({
  fullName: { type: String, required: true },
  email: { type: String, required: true },
  phone: String,
  location: String,
  bio: String,
  profileImage: String,
  socialLinks: SocialLinksSchema
}, { _id: false })

const EducationSchema = new mongoose.Schema({
  institution: { type: String, required: true },
  degree: { type: String, required: true },
  field: String,
  startDate: { type: Date, required: true },
  endDate: { type: Date, required: true },
  grade: String,
  description: String
})

const ProjectSchema = new mongoose.Schema({
  title: { type: String, required: true },
  description: { type: String, required: true },
  technologies: [String],
  liveUrl: String,
  githubUrl: String,
  image: String,
  startDate: Date,
  endDate: Date
})

const ExperienceSchema = new mongoose.Schema({
  company: { type: String, required: true },
  position: { type: String, required: true },
  location: String,
  startDate: { type: Date, required: true },
  endDate: Date,
  current: { type: Boolean, default: false },
  description: String,
  achievements: [String]
})

const PortfolioSchema = new mongoose.Schema({
  userId: { type: String, required: true, unique: true },
  personalDetails: PersonalDetailsSchema,
  education: [EducationSchema],
  projects: [ProjectSchema],
  experience: [ExperienceSchema],
  isPublic: { type: Boolean, default: true },
  customUrl: String,
  theme: { type: String, default: 'default' },
  createdAt: { type: Date, default: Date.now },
  updatedAt: { type: Date, default: Date.now }
})

PortfolioSchema.pre('save', function(next) {
  this.updatedAt = new Date()
  next()
})

export default mongoose.models.Portfolio || mongoose.model('Portfolio', PortfolioSchema)
