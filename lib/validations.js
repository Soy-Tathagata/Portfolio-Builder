import * as yup from 'yup'

export const personalDetailsSchema = yup.object({
  fullName: yup.string().required('Full name is required'),
  email: yup.string().email('Invalid email').required('Email is required'),
  phone: yup.string(),
  location: yup.string(),
  bio: yup.string(),
  socialLinks: yup.object({
    linkedin: yup.string().url('Invalid URL'),
    github: yup.string().url('Invalid URL'),
    twitter: yup.string().url('Invalid URL'),
    website: yup.string().url('Invalid URL'),
    instagram: yup.string().url('Invalid URL')
  })
})

export const educationSchema = yup.object({
  institution: yup.string().required('Institution is required'),
  degree: yup.string().required('Degree is required'),
  field: yup.string(),
  startDate: yup.date().required('Start date is required'),
  endDate: yup.date().required('End date is required').min(yup.ref('startDate'), 'End date must be after start date'),
  grade: yup.string(),
  description: yup.string()
})

export const projectSchema = yup.object({
  title: yup.string().required('Project title is required'),
  description: yup.string().required('Project description is required'),
  technologies: yup.array().of(yup.string()),
  liveUrl: yup.string().url('Invalid URL'),
  githubUrl: yup.string().url('Invalid URL'),
  image: yup.string().url('Invalid URL'),
  startDate: yup.date(),
  endDate: yup.date().min(yup.ref('startDate'), 'End date must be after start date')
})

export const experienceSchema = yup.object({
  company: yup.string().required('Company name is required'),
  position: yup.string().required('Position is required'),
  location: yup.string(),
  startDate: yup.date().required('Start date is required'),
  endDate: yup.date().when('current', {
    is: false,
    then: yup.date().required('End date is required').min(yup.ref('startDate'), 'End date must be after start date')
  }),
  current: yup.boolean(),
  description: yup.string(),
  achievements: yup.array().of(yup.string())
})
