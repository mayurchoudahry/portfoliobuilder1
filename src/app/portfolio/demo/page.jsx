'use client'

import ModernTemplate from '@/components/templates/ModernTemplate'

const demoData = {
  name: "Alex Johnson",
  bio: "Full-stack developer passionate about creating innovative web solutions. I love working with modern technologies and building user-centric applications that make a difference in people's lives.",
  profile_photo_url: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=300&h=300&fit=crop&crop=face",
  github_url: "https://github.com/alexjohnson",
  linkedin_url: "https://linkedin.com/in/alexjohnson",
  twitter_url: "https://twitter.com/alexjohnson",
  website_url: "https://alexjohnson.dev",
  skills: ["React", "Node.js", "TypeScript", "Python", "AWS", "MongoDB", "GraphQL", "Docker"],
  projects: [
    {
      title: "E-commerce Platform",
      description: "A full-stack e-commerce solution built with React and Node.js, featuring real-time inventory management, secure payment processing with Stripe, and an admin dashboard for order management.",
      videoUrl: "https://www.youtube.com/watch?v=dQw4w9WgXcQ",
      githubUrl: "https://github.com/alexjohnson/ecommerce"
    },
    {
      title: "Task Management App",
      description: "A collaborative task management application with real-time updates, built using React, Socket.io, and MongoDB. Features include team collaboration, file attachments, and progress tracking.",
      videoUrl: "https://www.youtube.com/watch?v=dQw4w9WgXcQ",
      githubUrl: "https://github.com/alexjohnson/taskmanager"
    },
    {
      title: "Weather Dashboard",
      description: "A responsive weather dashboard that provides detailed weather information and forecasts. Built with React and integrated with multiple weather APIs for accurate data.",
      videoUrl: "https://www.youtube.com/watch?v=dQw4w9WgXcQ",
      githubUrl: "https://github.com/alexjohnson/weather-dashboard"
    }
  ],
  experience: [
    {
      title: "Senior Full Stack Developer",
      company: "TechCorp Inc.",
      duration: "Jan 2022 - Present",
      description: "Lead development of web applications serving 100k+ users. Mentored junior developers and implemented CI/CD pipelines that reduced deployment time by 60%."
    },
    {
      title: "Frontend Developer",
      company: "StartupXYZ",
      duration: "Jun 2020 - Dec 2021",
      description: "Developed responsive web applications using React and TypeScript. Collaborated with design team to implement pixel-perfect UI components."
    }
  ],
  education: [
    {
      degree: "Bachelor of Computer Science",
      institution: "Tech University",
      year: "2020"
    }
  ],
  selected_template: "modern"
}

export default function DemoPortfolioPage() {
  return <ModernTemplate data={demoData} />
}
