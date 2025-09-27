'use client'

import { motion } from 'framer-motion'
import { Github, Linkedin, Twitter, Instagram, Globe, ExternalLink } from 'lucide-react'
import { Button } from '@/components/ui/button'

const socialIcons = {
  github: Github,
  linkedin: Linkedin,
  twitter: Twitter,
  instagram: Instagram,
  website: Globe
}

export default function MinimalTemplate({ data, isPreview = false }) {
  const previewData = {
    name: "Sarah Chen",
    bio: "UX/UI Designer with a passion for creating beautiful, functional interfaces. I believe in design that tells a story and creates meaningful connections between users and products.",
    profile_photo_url: "https://images.unsplash.com/photo-1494790108755-2616b612b786?w=300&h=300&fit=crop&crop=face",
    github_url: "https://github.com/sarahchen",
    linkedin_url: "https://linkedin.com/in/sarahchen",
    website_url: "https://sarahchen.design",
    skills: ["Figma", "Adobe Creative Suite", "React", "CSS", "User Research", "Prototyping"],
    projects: [
      {
        title: "Banking App Redesign",
        description: "Complete UX/UI redesign of a mobile banking application, focusing on accessibility and user experience improvements.",
        videoUrl: "https://youtube.com/watch?v=dQw4w9WgXcQ",
        githubUrl: "https://github.com/sarahchen/banking-redesign"
      },
      {
        title: "E-learning Platform",
        description: "Design system and interface for an online learning platform, emphasizing clean aesthetics and intuitive navigation.",
        videoUrl: "https://youtube.com/watch?v=dQw4w9WgXcQ",
        githubUrl: "https://github.com/sarahchen/elearning"
      }
    ],
    experience: [
      {
        title: "Senior UX Designer",
        company: "Design Studio Co.",
        duration: "Mar 2021 - Present",
        description: "Lead design for multiple client projects, conduct user research, and create comprehensive design systems."
      }
    ]
  }

  const profileData = isPreview ? previewData : data

  const getVideoEmbedUrl = (url) => {
    if (!url) return null
    
    const youtubeMatch = url.match(/(?:youtube\.com\/watch\?v=|youtu\.be\/|youtube\.com\/embed\/)([^&\n?#]+)/)
    if (youtubeMatch) {
      return `https://www.youtube.com/embed/${youtubeMatch[1]}`
    }
    
    const vimeoMatch = url.match(/vimeo\.com\/(\d+)/)
    if (vimeoMatch) {
      return `https://player.vimeo.com/video/${vimeoMatch[1]}`
    }
    
    return null
  }

  return (
    <div className="min-h-screen bg-white">
      {/* Header */}
      <motion.section
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        className="py-20 px-4 border-b border-gray-100"
      >
        <div className="max-w-3xl mx-auto">
          <div className="flex flex-col md:flex-row items-center md:items-start gap-8">
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ delay: 0.2 }}
            >
              <img
                src={profileData.profile_photo_url || '/api/placeholder/150/150'}
                alt={profileData.name}
                className="w-32 h-32 rounded-full object-cover"
              />
            </motion.div>
            
            <div className="flex-1 text-center md:text-left">
              <motion.h1
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 }}
                className="text-4xl font-light text-gray-900 mb-4"
              >
                {profileData.name}
              </motion.h1>
              
              <motion.p
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4 }}
                className="text-lg text-gray-600 mb-6 leading-relaxed"
              >
                {profileData.bio}
              </motion.p>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.5 }}
                className="flex justify-center md:justify-start space-x-4"
              >
                {Object.entries(socialIcons).map(([key, Icon]) => {
                  const url = profileData[`${key}_url`] || profileData.socialLinks?.[key]
                  if (!url) return null
                  
                  return (
                    <motion.a
                      key={key}
                      href={url}
                      target="_blank"
                      rel="noopener noreferrer"
                      whileHover={{ y: -2 }}
                      className="p-2 text-gray-600 hover:text-gray-900 transition-colors"
                    >
                      <Icon className="w-5 h-5" />
                    </motion.a>
                  )
                })}
              </motion.div>
            </div>
          </div>
        </div>
      </motion.section>

      {/* Skills */}
      <motion.section
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        className="py-16 px-4"
      >
        <div className="max-w-3xl mx-auto">
          <h2 className="text-2xl font-light text-gray-900 mb-8">Skills</h2>
          <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
            {profileData.skills?.map((skill, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="text-gray-700"
              >
                {typeof skill === 'string' ? skill : skill.name}
              </motion.div>
            ))}
          </div>
        </div>
      </motion.section>

      {/* Projects */}
      <motion.section
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        className="py-16 px-4 bg-gray-50"
      >
        <div className="max-w-4xl mx-auto">
          <h2 className="text-2xl font-light text-gray-900 mb-12">Selected Work</h2>
          <div className="space-y-16">
            {profileData.projects?.map((project, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.2 }}
                className="bg-white rounded-lg overflow-hidden shadow-sm"
              >
                {/* Video Embed */}
                {project.videoUrl && getVideoEmbedUrl(project.videoUrl) && (
                  <div className="aspect-video">
                    <iframe
                      src={getVideoEmbedUrl(project.videoUrl)}
                      className="w-full h-full"
                      frameBorder="0"
                      allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                      allowFullScreen
                    ></iframe>
                  </div>
                )}
                
                <div className="p-8">
                  <h3 className="text-xl font-light text-gray-900 mb-3">{project.title}</h3>
                  <p className="text-gray-600 mb-6 leading-relaxed">{project.description}</p>
                  
                  <div className="flex space-x-4">
                    {project.githubUrl && (
                      <Button variant="outline" size="sm" asChild>
                        <a href={project.githubUrl} target="_blank" rel="noopener noreferrer">
                          <Github className="w-4 h-4 mr-2" />
                          View Code
                        </a>
                      </Button>
                    )}
                    {project.videoUrl && (
                      <Button variant="outline" size="sm" asChild>
                        <a href={project.videoUrl} target="_blank" rel="noopener noreferrer">
                          <ExternalLink className="w-4 h-4 mr-2" />
                          Watch Demo
                        </a>
                      </Button>
                    )}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </motion.section>

      {/* Experience */}
      {profileData.experience && profileData.experience.length > 0 && (
        <motion.section
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="py-16 px-4"
        >
          <div className="max-w-3xl mx-auto">
            <h2 className="text-2xl font-light text-gray-900 mb-8">Experience</h2>
            <div className="space-y-8">
              {profileData.experience.map((exp, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  className="border-l-2 border-gray-200 pl-6"
                >
                  <h3 className="text-lg font-medium text-gray-900">{exp.title}</h3>
                  <p className="text-gray-600">{exp.company}</p>
                  <p className="text-sm text-gray-500 mb-3">{exp.duration}</p>
                  <p className="text-gray-600 leading-relaxed">{exp.description}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </motion.section>
      )}

      {/* Education */}
      {profileData.education && profileData.education.length > 0 && (
        <motion.section
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="py-16 px-4 bg-gray-50"
        >
          <div className="max-w-3xl mx-auto">
            <h2 className="text-2xl font-light text-gray-900 mb-8">Education</h2>
            <div className="space-y-4">
              {profileData.education.map((edu, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  className="flex justify-between items-center"
                >
                  <div>
                    <h3 className="font-medium text-gray-900">{edu.degree}</h3>
                    <p className="text-gray-600">{edu.institution}</p>
                  </div>
                  <p className="text-gray-500">{edu.year}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </motion.section>
      )}
    </div>
  )
}
