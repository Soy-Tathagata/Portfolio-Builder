'use client'

import { useState } from 'react'
import { useForm } from 'react-hook-form'
import Button from '@/components/ui/Button'
import Input from '@/components/ui/Input'
import TextArea from '@/components/ui/TextArea'

export default function EducationForm({ onSubmit, initialData }) {
  const [loading, setLoading] = useState(false)
  
  const { register, handleSubmit, formState: { errors } } = useForm({
    defaultValues: initialData || {}
  })

  const handleFormSubmit = async (data) => {
    setLoading(true)
    try {
      await onSubmit(data)
    } catch (error) {
      console.error('Error submitting education:', error)
    } finally {
      setLoading(false)
    }
  }

  return (
    <form onSubmit={handleSubmit(handleFormSubmit)} className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <Input
          label="Institution Name"
          {...register('institution', { required: 'Institution is required' })}
          error={errors.institution?.message}
          placeholder="University/College name"
        />

        <Input
          label="Degree"
          {...register('degree', { required: 'Degree is required' })}
          error={errors.degree?.message}
          placeholder="Bachelor's, Master's, etc."
        />

        <Input
          label="Field of Study"
          {...register('field')}
          error={errors.field?.message}
          placeholder="Computer Science, Engineering, etc."
        />

        <Input
          label="Grade/CGPA"
          {...register('grade')}
          error={errors.grade?.message}
          placeholder="3.8/4.0 or 85%"
        />

        <Input
          label="Start Date"
          type="date"
          {...register('startDate', { required: 'Start date is required' })}
          error={errors.startDate?.message}
        />

        <Input
          label="End Date"
          type="date"
          {...register('endDate', { required: 'End date is required' })}
          error={errors.endDate?.message}
        />
      </div>

      <TextArea
        label="Description"
        rows={4}
        {...register('description')}
        error={errors.description?.message}
        placeholder="Additional details about your education..."
      />

      <Button
        type="submit"
        loading={loading}
        className="w-full"
      >
        Add Education
      </Button>
    </form>
  )
}
