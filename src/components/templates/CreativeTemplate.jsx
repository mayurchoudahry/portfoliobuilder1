'use client'

import { motion } from 'framer-motion'
import { Github, Linkedin, Twitter, Instagram, Globe, ExternalLink, Play } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Card, CardContent } from '@/components/ui/card'

const socialIcons = {
  github: Github,
  linkedin: Linkedin,
  twitter: Twitter,
  instagram: Instagram,
  website: Globe
}

export default function CreativeTemplate({ data, isPreview = false }) {
  const previewData = {
    name: "Maya Rodriguez",
    bio: "Creative developer and digital artist who bridges the gap between technology and art. I create immersive experiences that captivate and inspire.",
    profile_photo_url: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=300&h=300&fit=crop&crop=face",
    github_url: "https://github.com/mayarodriguez",
    linkedin_url: "https://linkedin.com/in/mayarodriguez",
    instagram_url: "https://instagram.com/mayarodriguez",
    website_url: "https://mayarodriguez.art",
    skills: ["Three.js", "WebGL", "React", "Creative Coding", "Blender", "After Effects"],
    projects: [
      {
        title: "Interactive Art Installation",
        description: "A web-based interactive art piece that responds to user movement and creates generative visuals using WebGL and machine learning.",
        videoUrl: "https://youtube.com/watch?v=dQw4w9WgXcQ",
        githubUrl: "https://github.com/mayarodriguez/interactive-art"
      },
      {
        title: "3D Portfolio Website",
        description: "An immersive 3D portfolio experience built with Three.js, featuring custom shaders and physics-based animations.",
        videoUrl: "https://youtube.com/watch?v=dQw4w9WgXcQ",
        githubUrl: "https://github.com/mayarodriguez/3d-portfolio"
      }
    ],
    experience: [
      {
        title: "Creative Technologist",
        company: "Digital Arts Collective",
        duration: "Jun 2021 - Present",
        description: "Create cutting-edge digital experiences combining art, technology, and user interaction for museums and galleries."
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
    <div className="min-h-screen bg-gradient-to-br from-purple-900 via-blue-900 to-indigo-900 text-white">
      {/* Animated Background */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        {[...Array(20)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute w-2 h-2 bg-white rounded-full opacity-20"
            initial={{
              x: Math.random() * window.innerWidth,
              y: Math.random() * window.innerHeight,
            }}
            animate={{
              x: Math.random() * (typeof window !== 'undefined' ? window.innerWidth : 1000),
              y: Math.random() * (typeof window !== 'undefined' ? window.innerHeight : 1000),
            }}
            transition={{
              duration: Math.random() * 10 + 10,
              repeat: Infinity,
              repeatType: "reverse",
            }}
          />
        ))}
      </div>

      {/* Header */}
      <motion.section
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        className="relative z-10 min-h-screen flex items-center justify-center px-4"
      >
        <div className="text-center">
          <motion.div
            initial={{ scale: 0, rotate: -180 }}
            animate={{ scale: 1, rotate: 0 }}
            transition={{ duration: 1, type: "spring" }}
            className="mb-8"
          >
            <img
              src={profileData.profile_photo_url || '/api/placeholder/200/200'}
              alt={profileData.name}
              className="w-40 h-40 rounded-full mx-auto object-cover border-4 border-white/20 shadow-2xl"
            />
          </motion.div>
          
          <motion.h1
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5, duration: 0.8 }}
            className="text-6xl md:text-8xl font-bold mb-6 bg-gradient-to-r from-pink-400 via-purple-400 to-blue-400 bg-clip-text text-transparent"
          >
            {profileData.name}
          </motion.h1>
          
          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.7, duration: 0.8 }}
            className="text-xl md:text-2xl text-white/80 mb-8 max-w-3xl mx-auto leading-relaxed"
          >
            {profileData.bio}
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.9, duration: 0.8 }}
            className="flex justify-center space-x-6"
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
                  whileHover={{ scale: 1.2, rotate: 10 }}
                  whileTap={{ scale: 0.9 }}
                  className="p-4 bg-white/10 backdrop-blur-sm rounded-full hover:bg-white/20 transition-colors"
                >
                  <Icon className="w-6 h-6" />
                </motion.a>
              )
            })}
          </motion.div>
        </div>
      </motion.section>

      {/* Skills */}
      <motion.section
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        className="relative z-10 py-20 px-4"
      >
        <div className="max-w-6xl mx-auto">
          <motion.h2
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="text-4xl font-bold text-center mb-16 bg-gradient-to-r from-pink-400 to-purple-400 bg-clip-text text-transparent"
          >
            Creative Arsenal
          </motion.h2>
          <div className="grid grid-cols-2 md:grid-cols-3 gap-6">
            {profileData.skills?.map((skill, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0, rotate: -90 }}
                whileInView={{ opacity: 1, scale: 1, rotate: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1, type: "spring" }}
                whileHover={{ scale: 1.05, rotate: 5 }}
                className="bg-white/10 backdrop-blur-sm rounded-xl p-6 text-center border border-white/20 hover:border-white/40 transition-colors"
              >
                <span className="text-lg font-medium">
                  {typeof skill === 'string' ? skill : skill.name}
                </span>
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
        className="relative z-10 py-20 px-4"
      >
        <div className="max-w-7xl mx-auto">
          <motion.h2
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="text-4xl font-bold text-center mb-16 bg-gradient-to-r from-blue-400 to-green-400 bg-clip-text text-transparent"
          >
            Featured Creations
          </motion.h2>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {profileData.projects?.map((project, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 100 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.3, type: "spring" }}
                whileHover={{ y: -10 }}
                className="group"
              >
                <Card className="bg-white/5 backdrop-blur-sm border-white/20 hover:border-white/40 transition-all duration-300 overflow-hidden">
                  <CardContent className="p-0">
                    {/* Video Embed */}
                    {project.videoUrl && getVideoEmbedUrl(project.videoUrl) && (
                      <div className="relative aspect-video">
                        <iframe
                          src={getVideoEmbedUrl(project.videoUrl)}
                          className="w-full h-full"
                          frameBorder="0"
                          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                          allowFullScreen
                        ></iframe>
                        <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
                      </div>
                    )}
                    
                    <div className="p-8">
                      <h3 className="text-2xl font-bold mb-4 bg-gradient-to-r from-pink-400 to-purple-400 bg-clip-text text-transparent">
                        {project.title}
                      </h3>
                      <p className="text-white/80 mb-6 leading-relaxed">{project.description}</p>
                      
                      <div className="flex space-x-4">
                        {project.githubUrl && (
                          <Button variant="outline" size="sm" asChild className="border-white/20 text-white hover:bg-white/10">
                            <a href={project.githubUrl} target="_blank" rel="noopener noreferrer">
                              <Github className="w-4 h-4 mr-2" />
                              Code
                            </a>
                          </Button>
                        )}
                        {project.videoUrl && (
                          <Button variant="outline" size="sm" asChild className="border-white/20 text-white hover:bg-white/10">
                            <a href={project.videoUrl} target="_blank" rel="noopener noreferrer">
                              <Play className="w-4 h-4 mr-2" />
                              Experience
                            </a>
                          </Button>
                        )}
                      </div>
                    </div>
                  </CardContent>
                </Card>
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
          className="relative z-10 py-20 px-4"
        >
          <div className="max-w-4xl mx-auto">
            <motion.h2
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-4xl font-bold text-center mb-16 bg-gradient-to-r from-green-400 to-blue-400 bg-clip-text text-transparent"
            >
              Journey
            </motion.h2>
            <div className="space-y-12">
              {profileData.experience.map((exp, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, x: index % 2 === 0 ? -100 : 100 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.2, type: "spring" }}
                  className="bg-white/5 backdrop-blur-sm rounded-2xl p-8 border border-white/20"
                >
                  <h3 className="text-2xl font-bold text-white mb-2">{exp.title}</h3>
                  <p className="text-purple-300 font-medium text-lg">{exp.company}</p>
                  <p className="text-white/60 text-sm mb-4">{exp.duration}</p>
                  <p className="text-white/80 leading-relaxed">{exp.description}</p>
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
          className="relative z-10 py-20 px-4"
        >
          <div className="max-w-4xl mx-auto">
            <motion.h2
              initial={{ opacity: 0, scale: 0.5 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              className="text-4xl font-bold text-center mb-16 bg-gradient-to-r from-yellow-400 to-red-400 bg-clip-text text-transparent"
            >
              Learning Path
            </motion.h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {profileData.education.map((edu, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, rotate: -10, scale: 0.8 }}
                  whileInView={{ opacity: 1, rotate: 0, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.2, type: "spring" }}
                  whileHover={{ rotate: 2, scale: 1.05 }}
                  className="bg-white/5 backdrop-blur-sm rounded-xl p-6 border border-white/20 text-center"
                >
                  <h3 className="text-xl font-bold text-white mb-2">{edu.degree}</h3>
                  <p className="text-purple-300">{edu.institution}</p>
                  <p className="text-white/60 text-sm mt-2">{edu.year}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </motion.section>
      )}
    </div>
  )
}
