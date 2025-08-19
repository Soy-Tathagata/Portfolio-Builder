'use client'

import { useState } from 'react'
import { useForm } from 'react-hook-form'
import Button from '@/components/ui/Button'
import Input from '@/components/ui/Input'
import TextArea from '@/components/ui/TextArea'

export default function ProjectsForm({ onSubmit, initialData }) {
  const [loading, setLoading] = useState(false)
  const [technologies, setTechnologies] = useState(initialData?.technologies || [])
  const [techInput, setTechInput] = useState('')
  
  const { register, handleSubmit, formState: { errors } } = useForm({
    defaultValues: initialData || {}
  })

  const addTechnology = () => {
    if (techInput.trim() && !technologies.includes(techInput.trim())) {
      setTechnologies([...technologies, techInput.trim()])
      setTechInput('')
    }
  }

  const removeTechnology = (tech) => {
    setTechnologies(technologies.filter(t => t !== tech))
  }

  const handleFormSubmit = async (data) => {
    setLoading(true)
    try {
      await onSubmit({ ...data, technologies })
    } catch (error) {
      console.error('Error submitting project:', error)
    } finally {
      setLoading(false)
    }
  }

  return (
    <form onSubmit={handleSubmit(handleFormSubmit)} className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <Input
          label="Project Title"
          {...register('title', { required: 'Project title is required' })}
          error={errors.title?.message}
          placeholder="My Awesome Project"
        />

        <Input
          label="Project Image URL"
          {...register('image')}
          error={errors.image?.message}
          placeholder="https://example.com/image.jpg"
        />

        <Input
          label="Live Demo URL"
          {...register('liveUrl')}
          error={errors.liveUrl?.message}
          placeholder="https://your-project.com"
        />

        <Input
          label="GitHub URL"
          {...register('githubUrl')}
          error={errors.githubUrl?.message}
          placeholder="https://github.com/username/project"
        />

        <Input
          label="Start Date"
          type="date"
          {...register('startDate')}
          error={errors.startDate?.message}
        />

        <Input
          label="End Date"
          type="date"
          {...register('endDate')}
          error={errors.endDate?.message}
        />
      </div>

      <TextArea
        label="Project Description"
        rows={4}
        {...register('description', { required: 'Project description is required' })}
        error={errors.description?.message}
        placeholder="Describe your project, its features, and impact..."
      />

      {/* Technologies Section */}
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-2">
          Technologies Used
        </label>
        <div className="flex space-x-2 mb-2">
          <input
            type="text"
            value={techInput}
            onChange={(e) => setTechInput(e.target.value)}
            onKeyPress={(e) => e.key === 'Enter' && (e.preventDefault(), addTechnology())}
            placeholder="Add technology (e.g., React, Node.js)"
            className="flex-1 border border-gray-300 rounded-md px-3 py-2"
          />
          <Button
            type="button"
            onClick={addTechnology}
            className="px-4"
          >
            Add
          </Button>
        </div>
        <div className="flex flex-wrap gap-2">
          {technologies.map((tech, index) => (
            <span
              key={index}
              className="bg-blue-100 text-blue-800 px-3 py-1 rounded-full text-sm flex items-center"
            >
              {tech}
              <button
                type="button"
                onClick={() => removeTechnology(tech)}
                className="ml-2 text-blue-600 hover:text-blue-800"
              >
                ×
              </button>
            </span>
          ))}
        </div>
      </div>

      <Button
        type="submit"
        loading={loading}
        className="w-full"
      >
        Add Project
      </Button>
    </form>
  )
}
