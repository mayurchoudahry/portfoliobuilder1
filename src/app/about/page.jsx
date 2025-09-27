'use client'

import { motion } from 'framer-motion'
import Navbar from '@/components/Navbar'
import { Code, Users, Zap, Heart } from 'lucide-react'

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />
      
      <div className="pt-32 pb-20 px-4">
        <div className="max-w-4xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center mb-16"
          >
            <h1 className="text-5xl font-bold text-gray-900 mb-6">About PortfolioBuilder</h1>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              We believe everyone deserves a beautiful, professional portfolio to showcase their work and skills.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 mb-16">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.2 }}
            >
              <h2 className="text-3xl font-bold text-gray-900 mb-4">Our Mission</h2>
              <p className="text-gray-600 leading-relaxed mb-6">
                PortfolioBuilder was created to democratize professional portfolio creation. We understand that not everyone has the time, resources, or technical skills to build a portfolio from scratch.
              </p>
              <p className="text-gray-600 leading-relaxed">
                Our platform bridges this gap by providing beautiful, responsive templates and an intuitive interface that anyone can use to create a stunning online presence.
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.4 }}
            >
              <h2 className="text-3xl font-bold text-gray-900 mb-4">Why We Built This</h2>
              <p className="text-gray-600 leading-relaxed mb-6">
                In today's digital world, having a professional online portfolio is essential. Whether you're a developer, designer, artist, or any creative professional, your portfolio is often the first impression you make.
              </p>
              <p className="text-gray-600 leading-relaxed">
                We wanted to create a tool that empowers everyone to build portfolios that truly represent their skills and personality, without the technical barriers.
              </p>
            </motion.div>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6 }}
            className="bg-white rounded-lg p-8 shadow-sm mb-16"
          >
            <h2 className="text-3xl font-bold text-gray-900 mb-8 text-center">What Makes Us Different</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
              {[
                {
                  icon: Code,
                  title: "No Coding Required",
                  description: "Build professional portfolios without writing a single line of code"
                },
                {
                  icon: Zap,
                  title: "Video Integration",
                  description: "Seamlessly embed YouTube and Vimeo videos to showcase your projects"
                },
                {
                  icon: Users,
                  title: "Multiple Templates",
                  description: "Choose from carefully designed templates that suit your style"
                },
                {
                  icon: Heart,
                  title: "Built with Care",
                  description: "Every feature is designed with user experience and performance in mind"
                }
              ].map((feature, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.8 + index * 0.1 }}
                  className="text-center"
                >
                  <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
                    <feature.icon className="h-8 w-8 text-blue-600" />
                  </div>
                  <h3 className="text-lg font-semibold text-gray-900 mb-2">{feature.title}</h3>
                  <p className="text-gray-600 text-sm">{feature.description}</p>
                </motion.div>
              ))}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1 }}
            className="text-center"
          >
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Ready to Get Started?</h2>
            <p className="text-xl text-gray-600 mb-8">
              Join thousands of professionals who have already built their portfolios with us.
            </p>
            <motion.a
              href="/build"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="inline-flex items-center px-8 py-4 bg-blue-600 text-white font-medium rounded-lg hover:bg-blue-700 transition-colors"
            >
              Start Building Your Portfolio
            </motion.a>
          </motion.div>
        </div>
      </div>
    </div>
  )
}
