'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Textarea } from '@/components/ui/textarea'
import { Label } from '@/components/ui/label'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Plus, Trash2, AlertCircle, CheckCircle } from 'lucide-react'
import { createUserProfile } from '@/lib/supabase'

// Video URL validation function
const isValidVideoUrl = (url) => {
  if (!url) return true
  const youtubeRegex = /^(https?:\/\/)?(www\.)?(youtube\.com\/watch\?v=|youtu\.be\/|youtube\.com\/embed\/)/
  const vimeoRegex = /^(https?:\/\/)?(www\.)?vimeo\.com\/\d+/
  return youtubeRegex.test(url) || vimeoRegex.test(url)
}

// Simple URL validation
const isValidUrl = (url) => {
  if (!url) return true
  try {
    new URL(url)
    return true
  } catch {
    return false
  }
}

export default function UserForm({ onSubmit }) {
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [videoWarnings, setVideoWarnings] = useState({})
  const [errors, setErrors] = useState({})
  
  const [formData, setFormData] = useState({
    name: '',
    bio: '',
    profilePhoto: '',
    socialLinks: {
      github: '',
      linkedin: '',
      twitter: '',
      instagram: '',
      website: ''
    },
    skills: [{ name: '' }],
    projects: [{ title: '', description: '', videoUrl: '', githubUrl: '' }],
    experience: [{ title: '', company: '', duration: '', description: '' }],
    education: [{ degree: '', institution: '', year: '' }]
  })

  const updateField = (path, value) => {
    setFormData(prev => {
      const newData = { ...prev }
      const keys = path.split('.')
      let current = newData
      
      for (let i = 0; i < keys.length - 1; i++) {
        if (!current[keys[i]]) current[keys[i]] = {}
        current = current[keys[i]]
      }
      
      current[keys[keys.length - 1]] = value
      return newData
    })
  }

  const addArrayItem = (arrayName, item) => {
    setFormData(prev => ({
      ...prev,
      [arrayName]: [...prev[arrayName], item]
    }))
  }

  const removeArrayItem = (arrayName, index) => {
    setFormData(prev => ({
      ...prev,
      [arrayName]: prev[arrayName].filter((_, i) => i !== index)
    }))
  }

  const updateArrayItem = (arrayName, index, field, value) => {
    setFormData(prev => ({
      ...prev,
      [arrayName]: prev[arrayName].map((item, i) => 
        i === index ? { ...item, [field]: value } : item
      )
    }))
  }

  const handleVideoUrlChange = (index, url) => {
    updateArrayItem('projects', index, 'videoUrl', url)
    
    const newWarnings = { ...videoWarnings }
    
    if (url && !isValidVideoUrl(url)) {
      if (url.includes('drive.google.com') || url.includes('dropbox.com') || url.endsWith('.mp4') || url.endsWith('.mov')) {
        newWarnings[index] = 'Raw video files may cause performance issues. Consider uploading to YouTube or Vimeo instead.'
      } else {
        newWarnings[index] = 'Please provide a valid YouTube or Vimeo URL for optimal streaming.'
      }
    } else {
      delete newWarnings[index]
    }
    
    setVideoWarnings(newWarnings)
  }

  const validateForm = () => {
    const newErrors = {}
    
    if (!formData.name || formData.name.length < 2) {
      newErrors.name = 'Name must be at least 2 characters'
    }
    
    if (!formData.bio || formData.bio.length < 10) {
      newErrors.bio = 'Bio must be at least 10 characters'
    }
    
    if (formData.profilePhoto && !isValidUrl(formData.profilePhoto)) {
      newErrors.profilePhoto = 'Must be a valid URL'
    }
    
    // Validate social links
    Object.keys(formData.socialLinks).forEach(key => {
      if (formData.socialLinks[key] && !isValidUrl(formData.socialLinks[key])) {
        newErrors[`socialLinks.${key}`] = 'Must be a valid URL'
      }
    })
    
    // Validate skills
    if (!formData.skills.some(skill => skill.name.trim())) {
      newErrors.skills = 'At least one skill is required'
    }
    
    // Validate projects
    if (!formData.projects.some(project => project.title.trim() && project.description.trim())) {
      newErrors.projects = 'At least one project is required'
    }
    
    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  const onFormSubmit = async (e) => {
    e.preventDefault()
    
    if (!validateForm()) {
      return
    }
    
    setIsSubmitting(true)
    try {
      const slug = formData.name.toLowerCase().replace(/\s+/g, '-').replace(/[^a-z0-9-]/g, '') + '-' + Date.now()
      
      const profileData = {
        name: formData.name,
        bio: formData.bio,
        profile_photo_url: formData.profilePhoto || null,
        github_url: formData.socialLinks.github || null,
        linkedin_url: formData.socialLinks.linkedin || null,
        twitter_url: formData.socialLinks.twitter || null,
        instagram_url: formData.socialLinks.instagram || null,
        website_url: formData.socialLinks.website || null,
        skills: formData.skills.map(skill => skill.name).filter(name => name.trim()),
        projects: formData.projects.filter(p => p.title.trim() && p.description.trim()),
        experience: formData.experience.filter(e => e.title.trim()),
        education: formData.education.filter(e => e.degree.trim()),
        portfolio_slug: slug,
        is_published: true
      }

      const result = await createUserProfile(profileData)
      onSubmit?.(result)
    } catch (error) {
      console.error('Error creating profile:', error)
      alert('Error creating profile. Please try again.')
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="max-w-4xl mx-auto p-6 space-y-8"
    >
      <div className="text-center">
        <h1 className="text-3xl font-bold text-gray-900 mb-2">Build Your Portfolio</h1>
        <p className="text-gray-600">Fill in your details to create a stunning portfolio</p>
      </div>

      <form onSubmit={onFormSubmit} className="space-y-8">
        {/* Basic Information */}
        <Card>
          <CardHeader>
            <CardTitle>Basic Information</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div>
              <Label htmlFor="name">Full Name *</Label>
              <Input
                id="name"
                {...register('name')}
                placeholder="John Doe"
              />
              {errors.name && (
                <p className="text-red-500 text-sm mt-1">{errors.name.message}</p>
              )}
            </div>

            <div>
              <Label htmlFor="bio">Bio/Description *</Label>
              <Textarea
                id="bio"
                {...register('bio')}
                placeholder="Tell us about yourself..."
                rows={4}
              />
              {errors.bio && (
                <p className="text-red-500 text-sm mt-1">{errors.bio.message}</p>
              )}
            </div>

            <div>
              <Label htmlFor="profilePhoto">Profile Photo URL</Label>
              <Input
                id="profilePhoto"
                {...register('profilePhoto')}
                placeholder="https://example.com/photo.jpg"
              />
              {errors.profilePhoto && (
                <p className="text-red-500 text-sm mt-1">{errors.profilePhoto.message}</p>
              )}
            </div>
          </CardContent>
        </Card>

        {/* Social Media Links */}
        <Card>
          <CardHeader>
            <CardTitle>Social Media Links</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            {Object.entries({
              github: 'GitHub',
              linkedin: 'LinkedIn',
              twitter: 'Twitter',
              instagram: 'Instagram',
              website: 'Website'
            }).map(([key, label]) => (
              <div key={key}>
                <Label htmlFor={key}>{label}</Label>
                <Input
                  id={key}
                  {...register(`socialLinks.${key}`)}
                  placeholder={`https://${key === 'website' ? 'yourwebsite.com' : key + '.com/username'}`}
                />
                {errors.socialLinks?.[key] && (
                  <p className="text-red-500 text-sm mt-1">{errors.socialLinks[key].message}</p>
                )}
              </div>
            ))}
          </CardContent>
        </Card>

        {/* Skills */}
        <Card>
          <CardHeader>
            <CardTitle>Skills *</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            {skillFields.map((field, index) => (
              <div key={field.id} className="flex gap-2">
                <Input
                  {...register(`skills.${index}.name`)}
                  placeholder="e.g., React, Node.js, Python"
                />
                {skillFields.length > 1 && (
                  <Button
                    type="button"
                    variant="outline"
                    size="icon"
                    onClick={() => removeSkill(index)}
                  >
                    <Trash2 className="h-4 w-4" />
                  </Button>
                )}
              </div>
            ))}
            <Button
              type="button"
              variant="outline"
              onClick={() => appendSkill({ name: '' })}
              className="w-full"
            >
              <Plus className="h-4 w-4 mr-2" />
              Add Skill
            </Button>
            {errors.skills && (
              <p className="text-red-500 text-sm">{errors.skills.message}</p>
            )}
          </CardContent>
        </Card>

        {/* Projects */}
        <Card>
          <CardHeader>
            <CardTitle>Projects *</CardTitle>
          </CardHeader>
          <CardContent className="space-y-6">
            {projectFields.map((field, index) => (
              <div key={field.id} className="border rounded-lg p-4 space-y-4">
                <div className="flex justify-between items-center">
                  <h4 className="font-medium">Project {index + 1}</h4>
                  {projectFields.length > 1 && (
                    <Button
                      type="button"
                      variant="outline"
                      size="sm"
                      onClick={() => removeProject(index)}
                    >
                      <Trash2 className="h-4 w-4" />
                    </Button>
                  )}
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <Label>Project Title *</Label>
                    <Input
                      {...register(`projects.${index}.title`)}
                      placeholder="My Awesome Project"
                    />
                    {errors.projects?.[index]?.title && (
                      <p className="text-red-500 text-sm mt-1">{errors.projects[index].title.message}</p>
                    )}
                  </div>

                  <div>
                    <Label>GitHub URL</Label>
                    <Input
                      {...register(`projects.${index}.githubUrl`)}
                      placeholder="https://github.com/username/repo"
                    />
                    {errors.projects?.[index]?.githubUrl && (
                      <p className="text-red-500 text-sm mt-1">{errors.projects[index].githubUrl.message}</p>
                    )}
                  </div>
                </div>

                <div>
                  <Label>Description *</Label>
                  <Textarea
                    {...register(`projects.${index}.description`)}
                    placeholder="Describe your project..."
                    rows={3}
                  />
                  {errors.projects?.[index]?.description && (
                    <p className="text-red-500 text-sm mt-1">{errors.projects[index].description.message}</p>
                  )}
                </div>

                <div>
                  <Label>Video Demo URL (YouTube/Vimeo)</Label>
                  <Input
                    {...register(`projects.${index}.videoUrl`)}
                    placeholder="https://youtube.com/watch?v=..."
                    onChange={(e) => {
                      setValue(`projects.${index}.videoUrl`, e.target.value)
                      handleVideoUrlChange(index, e.target.value)
                    }}
                  />
                  {videoWarnings[index] && (
                    <div className="flex items-center gap-2 mt-2 p-2 bg-yellow-50 border border-yellow-200 rounded">
                      <AlertCircle className="h-4 w-4 text-yellow-600" />
                      <p className="text-yellow-700 text-sm">{videoWarnings[index]}</p>
                    </div>
                  )}
                  {errors.projects?.[index]?.videoUrl && (
                    <p className="text-red-500 text-sm mt-1">{errors.projects[index].videoUrl.message}</p>
                  )}
                </div>
              </div>
            ))}
            <Button
              type="button"
              variant="outline"
              onClick={() => appendProject({ title: '', description: '', videoUrl: '', githubUrl: '' })}
              className="w-full"
            >
              <Plus className="h-4 w-4 mr-2" />
              Add Project
            </Button>
            {errors.projects && (
              <p className="text-red-500 text-sm">{errors.projects.message}</p>
            )}
          </CardContent>
        </Card>

        {/* Experience */}
        <Card>
          <CardHeader>
            <CardTitle>Experience (Optional)</CardTitle>
          </CardHeader>
          <CardContent className="space-y-6">
            {experienceFields.map((field, index) => (
              <div key={field.id} className="border rounded-lg p-4 space-y-4">
                <div className="flex justify-between items-center">
                  <h4 className="font-medium">Experience {index + 1}</h4>
                  <Button
                    type="button"
                    variant="outline"
                    size="sm"
                    onClick={() => removeExperience(index)}
                  >
                    <Trash2 className="h-4 w-4" />
                  </Button>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div>
                    <Label>Job Title</Label>
                    <Input
                      {...register(`experience.${index}.title`)}
                      placeholder="Software Developer"
                    />
                  </div>
                  <div>
                    <Label>Company</Label>
                    <Input
                      {...register(`experience.${index}.company`)}
                      placeholder="Tech Corp"
                    />
                  </div>
                  <div>
                    <Label>Duration</Label>
                    <Input
                      {...register(`experience.${index}.duration`)}
                      placeholder="Jan 2020 - Present"
                    />
                  </div>
                </div>

                <div>
                  <Label>Description</Label>
                  <Textarea
                    {...register(`experience.${index}.description`)}
                    placeholder="Describe your role and achievements..."
                    rows={3}
                  />
                </div>
              </div>
            ))}
            <Button
              type="button"
              variant="outline"
              onClick={() => appendExperience({ title: '', company: '', duration: '', description: '' })}
              className="w-full"
            >
              <Plus className="h-4 w-4 mr-2" />
              Add Experience
            </Button>
          </CardContent>
        </Card>

        {/* Education */}
        <Card>
          <CardHeader>
            <CardTitle>Education (Optional)</CardTitle>
          </CardHeader>
          <CardContent className="space-y-6">
            {educationFields.map((field, index) => (
              <div key={field.id} className="border rounded-lg p-4 space-y-4">
                <div className="flex justify-between items-center">
                  <h4 className="font-medium">Education {index + 1}</h4>
                  <Button
                    type="button"
                    variant="outline"
                    size="sm"
                    onClick={() => removeEducation(index)}
                  >
                    <Trash2 className="h-4 w-4" />
                  </Button>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div>
                    <Label>Degree</Label>
                    <Input
                      {...register(`education.${index}.degree`)}
                      placeholder="Bachelor of Science"
                    />
                  </div>
                  <div>
                    <Label>Institution</Label>
                    <Input
                      {...register(`education.${index}.institution`)}
                      placeholder="University Name"
                    />
                  </div>
                  <div>
                    <Label>Year</Label>
                    <Input
                      {...register(`education.${index}.year`)}
                      placeholder="2020"
                    />
                  </div>
                </div>
              </div>
            ))}
            <Button
              type="button"
              variant="outline"
              onClick={() => appendEducation({ degree: '', institution: '', year: '' })}
              className="w-full"
            >
              <Plus className="h-4 w-4 mr-2" />
              Add Education
            </Button>
          </CardContent>
        </Card>

        {/* Submit Button */}
        <div className="flex justify-center">
          <Button
            type="submit"
            size="lg"
            disabled={isSubmitting}
            className="w-full md:w-auto px-8"
          >
            {isSubmitting ? (
              <>
                <motion.div
                  animate={{ rotate: 360 }}
                  transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
                  className="w-4 h-4 border-2 border-white border-t-transparent rounded-full mr-2"
                />
                Creating Portfolio...
              </>
            ) : (
              <>
                <CheckCircle className="h-4 w-4 mr-2" />
                Create Portfolio
              </>
            )}
          </Button>
        </div>
      </form>
    </motion.div>
  )
}
