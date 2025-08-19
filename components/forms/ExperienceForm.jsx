'use client'

import { useState } from 'react'
import { useForm } from 'react-hook-form'
import Button from '@/components/ui/Button'
import Input from '@/components/ui/Input'
import TextArea from '@/components/ui/TextArea'

export default function ExperienceForm({ onSubmit, initialData }) {
  const [loading, setLoading] = useState(false)
  const [isCurrent, setIsCurrent] = useState(initialData?.current || false)
  
  const { register, handleSubmit, formState: { errors }, watch } = useForm({
    defaultValues: initialData || {}
  })

  const handleFormSubmit = async (data) => {
    setLoading(true)
    try {
      await onSubmit({ ...data, current: isCurrent })
    } catch (error) {
      console.error('Error submitting experience:', error)
    } finally {
      setLoading(false)
    }
  }

  return (
    <form onSubmit={handleSubmit(handleFormSubmit)} className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <Input
          label="Company Name"
          {...register('company', { required: 'Company name is required' })}
          error={errors.company?.message}
          placeholder="Company/Organization name"
        />

        <Input
          label="Position/Role"
          {...register('position', { required: 'Position is required' })}
          error={errors.position?.message}
          placeholder="Software Engineer, Manager, etc."
        />

        <Input
          label="Location"
          {...register('location')}
          error={errors.location?.message}
          placeholder="City, Country"
        />

        <div className="flex items-center space-x-4">
          <Input
            label="Start Date"
            type="date"
            {...register('startDate', { required: 'Start date is required' })}
            error={errors.startDate?.message}
          />
        </div>

        {!isCurrent && (
          <Input
            label="End Date"
            type="date"
            {...register('endDate', { required: !isCurrent ? 'End date is required' : false })}
            error={errors.endDate?.message}
          />
        )}
      </div>

      <div className="flex items-center">
        <input
          type="checkbox"
          id="current"
          checked={isCurrent}
          onChange={(e) => setIsCurrent(e.target.checked)}
          className="mr-2"
        />
        <label htmlFor="current" className="text-sm text-gray-700">
          I currently work here
        </label>
      </div>

      <TextArea
        label="Job Description"
        rows={4}
        {...register('description')}
        error={errors.description?.message}
        placeholder="Describe your role and responsibilities..."
      />

      <Button
        type="submit"
        loading={loading}
        className="w-full"
      >
        Add Experience
      </Button>
    </form>
  )
}
