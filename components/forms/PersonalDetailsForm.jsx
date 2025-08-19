'use client'

import { useState } from 'react'
import { useForm } from 'react-hook-form'
import { portfolioService } from '@/services/portfolioService'
import Button from '@/components/ui/Button'
import Input from '@/components/ui/Input'
import TextArea from '@/components/ui/TextArea'
import toast from 'react-hot-toast'

export default function PersonalDetailsForm({ initialData, onSuccess }) {
  const [loading, setLoading] = useState(false)
  
  const { register, handleSubmit, formState: { errors } } = useForm({
    defaultValues: initialData || {}
  })

  const onSubmit = async (data) => {
    setLoading(true)
    try {
      await portfolioService.savePersonalDetails(data)
      toast.success('Personal details saved successfully!')
      onSuccess?.()
    } catch (error) {
      toast.error('Error saving details')
      console.error('Error:', error)
    } finally {
      setLoading(false)
    }
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <Input
          label="Full Name"
          {...register('fullName', { required: 'Full name is required' })}
          error={errors.fullName?.message}
        />

        <Input
          label="Email"
          type="email"
          {...register('email', { required: 'Email is required' })}
          error={errors.email?.message}
        />

        <Input
          label="Phone"
          {...register('phone')}
          error={errors.phone?.message}
        />

        <Input
          label="Location"
          {...register('location')}
          error={errors.location?.message}
        />
      </div>

      <TextArea
        label="Bio"
        rows={4}
        {...register('bio')}
        error={errors.bio?.message}
        placeholder="Tell us about yourself..."
      />

      {/* Social Links Section */}
      <div className="border-t pt-6">
        <h3 className="text-lg font-medium mb-4 text-gray-900">Social Links</h3>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <Input
            label="LinkedIn URL"
            {...register('socialLinks.linkedin')}
            placeholder="https://linkedin.com/in/username"
          />
          
          <Input
            label="GitHub URL"
            {...register('socialLinks.github')}
            placeholder="https://github.com/username"
          />
          
          <Input
            label="Personal Website"
            {...register('socialLinks.website')}
            placeholder="https://yourwebsite.com"
          />
          
          <Input
            label="Twitter URL"
            {...register('socialLinks.twitter')}
            placeholder="https://twitter.com/username"
          />
        </div>
      </div>

      <Button
        type="submit"
        loading={loading}
        className="w-full"
      >
        Save Personal Details
      </Button>
    </form>
  )
}
