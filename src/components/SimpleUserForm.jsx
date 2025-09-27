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

export default function SimpleUserForm({ onSubmit }) {
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [videoWarnings, setVideoWarnings] = useState({})
  const [errors, setErrors] = useState({})
  
  const [formData, setFormData] = useState({
    name: '',
    bio: '',
    profilePhoto: '',
    github: '',
    linkedin: '',
    twitter: '',
    instagram: '',
    website: '',
    skills: [''],
    projects: [{ title: '', description: '', videoUrl: '', githubUrl: '' }],
    experience: [{ title: '', company: '', duration: '', description: '' }],
    education: [{ degree: '', institution: '', year: '' }]
  })

  const updateField = (field, value) => {
    setFormData(prev => ({ ...prev, [field]: value }))
  }

  const updateArrayItem = (arrayName, index, field, value) => {
    setFormData(prev => ({
      ...prev,
      [arrayName]: prev[arrayName].map((item, i) => 
        i === index ? (typeof item === 'string' ? value : { ...item, [field]: value }) : item
      )
    }))
  }

  const addArrayItem = (arrayName, item) => {
    setFormData(prev => ({
      ...prev,
      [arrayName]: [...prev[arrayName], item]
    }))
  }

  const removeArrayItem = (arrayName, index) => {
    if (formData[arrayName].length > 1) {
      setFormData(prev => ({
        ...prev,
        [arrayName]: prev[arrayName].filter((_, i) => i !== index)
      }))
    }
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
    const socialLinks = ['github', 'linkedin', 'twitter', 'instagram', 'website']
    socialLinks.forEach(link => {
      if (formData[link] && !isValidUrl(formData[link])) {
        newErrors[link] = 'Must be a valid URL'
      }
    })
    
    // Validate skills
    if (!formData.skills.some(skill => skill.trim())) {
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
        github_url: formData.github || null,
        linkedin_url: formData.linkedin || null,
        twitter_url: formData.twitter || null,
        instagram_url: formData.instagram || null,
        website_url: formData.website || null,
        skills: formData.skills.filter(skill => skill.trim()),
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
                value={formData.name}
                onChange={(e) => updateField('name', e.target.value)}
                placeholder="John Doe"
              />
              {errors.name && (
                <p className="text-red-500 text-sm mt-1">{errors.name}</p>
              )}
            </div>

            <div>
              <Label htmlFor="bio">Bio/Description *</Label>
              <Textarea
                id="bio"
                value={formData.bio}
                onChange={(e) => updateField('bio', e.target.value)}
                placeholder="Tell us about yourself..."
                rows={4}
              />
              {errors.bio && (
                <p className="text-red-500 text-sm mt-1">{errors.bio}</p>
              )}
            </div>

            <div>
              <Label htmlFor="profilePhoto">Profile Photo URL</Label>
              <Input
                id="profilePhoto"
                value={formData.profilePhoto}
                onChange={(e) => updateField('profilePhoto', e.target.value)}
                placeholder="https://example.com/photo.jpg"
              />
              {errors.profilePhoto && (
                <p className="text-red-500 text-sm mt-1">{errors.profilePhoto}</p>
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
            {[
              { key: 'github', label: 'GitHub', placeholder: 'https://github.com/username' },
              { key: 'linkedin', label: 'LinkedIn', placeholder: 'https://linkedin.com/in/username' },
              { key: 'twitter', label: 'Twitter', placeholder: 'https://twitter.com/username' },
              { key: 'instagram', label: 'Instagram', placeholder: 'https://instagram.com/username' },
              { key: 'website', label: 'Website', placeholder: 'https://yourwebsite.com' }
            ].map(({ key, label, placeholder }) => (
              <div key={key}>
                <Label htmlFor={key}>{label}</Label>
                <Input
                  id={key}
                  value={formData[key]}
                  onChange={(e) => updateField(key, e.target.value)}
                  placeholder={placeholder}
                />
                {errors[key] && (
                  <p className="text-red-500 text-sm mt-1">{errors[key]}</p>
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
            {formData.skills.map((skill, index) => (
              <div key={index} className="flex gap-2">
                <Input
                  value={skill}
                  onChange={(e) => updateArrayItem('skills', index, null, e.target.value)}
                  placeholder="e.g., React, Node.js, Python"
                />
                {formData.skills.length > 1 && (
                  <Button
                    type="button"
                    variant="outline"
                    size="icon"
                    onClick={() => removeArrayItem('skills', index)}
                  >
                    <Trash2 className="h-4 w-4" />
                  </Button>
                )}
              </div>
            ))}
            <Button
              type="button"
              variant="outline"
              onClick={() => addArrayItem('skills', '')}
              className="w-full"
            >
              <Plus className="h-4 w-4 mr-2" />
              Add Skill
            </Button>
            {errors.skills && (
              <p className="text-red-500 text-sm">{errors.skills}</p>
            )}
          </CardContent>
        </Card>

        {/* Projects */}
        <Card>
          <CardHeader>
            <CardTitle>Projects *</CardTitle>
          </CardHeader>
          <CardContent className="space-y-6">
            {formData.projects.map((project, index) => (
              <div key={index} className="border rounded-lg p-4 space-y-4">
                <div className="flex justify-between items-center">
                  <h4 className="font-medium">Project {index + 1}</h4>
                  {formData.projects.length > 1 && (
                    <Button
                      type="button"
                      variant="outline"
                      size="sm"
                      onClick={() => removeArrayItem('projects', index)}
                    >
                      <Trash2 className="h-4 w-4" />
                    </Button>
                  )}
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <Label>Project Title *</Label>
                    <Input
                      value={project.title}
                      onChange={(e) => updateArrayItem('projects', index, 'title', e.target.value)}
                      placeholder="My Awesome Project"
                    />
                  </div>

                  <div>
                    <Label>GitHub URL</Label>
                    <Input
                      value={project.githubUrl}
                      onChange={(e) => updateArrayItem('projects', index, 'githubUrl', e.target.value)}
                      placeholder="https://github.com/username/repo"
                    />
                  </div>
                </div>

                <div>
                  <Label>Description *</Label>
                  <Textarea
                    value={project.description}
                    onChange={(e) => updateArrayItem('projects', index, 'description', e.target.value)}
                    placeholder="Describe your project..."
                    rows={3}
                  />
                </div>

                <div>
                  <Label>Video Demo URL (YouTube/Vimeo)</Label>
                  <Input
                    value={project.videoUrl}
                    onChange={(e) => handleVideoUrlChange(index, e.target.value)}
                    placeholder="https://youtube.com/watch?v=..."
                  />
                  {videoWarnings[index] && (
                    <div className="flex items-center gap-2 mt-2 p-2 bg-yellow-50 border border-yellow-200 rounded">
                      <AlertCircle className="h-4 w-4 text-yellow-600" />
                      <p className="text-yellow-700 text-sm">{videoWarnings[index]}</p>
                    </div>
                  )}
                </div>
              </div>
            ))}
            <Button
              type="button"
              variant="outline"
              onClick={() => addArrayItem('projects', { title: '', description: '', videoUrl: '', githubUrl: '' })}
              className="w-full"
            >
              <Plus className="h-4 w-4 mr-2" />
              Add Project
            </Button>
            {errors.projects && (
              <p className="text-red-500 text-sm">{errors.projects}</p>
            )}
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
