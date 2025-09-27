'use client'

// Removed framer-motion for compatibility
import Link from 'next/link'
import { Button } from '@/components/ui/button'
import { Code, Sparkles, Users, Zap } from 'lucide-react'
import Navbar from '@/components/Navbar'
import { motion } from 'framer-motion'

export default function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100">
      <Navbar />
      
      {/* Hero Section */}
      <section className="pt-32 pb-20 px-4">
        <div className="max-w-6xl mx-auto text-center">
          <div className="animate-fade-in">
            <h1 className="text-5xl md:text-7xl font-bold text-gray-900 mb-6">
              Build Your <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-purple-600">Dream Portfolio</span>
            </h1>
            <p className="text-xl md:text-2xl text-gray-600 mb-8 max-w-3xl mx-auto">
              Create stunning, professional portfolios in minutes. Choose from beautiful templates, 
              add your projects with video demos, and showcase your skills to the world.
            </p>
          </div>

          <div className="animate-fade-in-delay flex flex-col sm:flex-row gap-4 justify-center items-center">
            <Button asChild size="lg" className="text-lg px-8 py-6">
              <Link href="/build">
                <Sparkles className="mr-2 h-5 w-5" />
                Start Building
              </Link>
            </Button>
            <Button asChild variant="outline" size="lg" className="text-lg px-8 py-6">
              <Link href="/templates">
                <Code className="mr-2 h-5 w-5" />
                View Templates
              </Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 px-4 bg-white">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16 animate-fade-in">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Why Choose PortfolioBuilder?</h2>
            <p className="text-xl text-gray-600">Everything you need to create a professional online presence</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                icon: Code,
                title: "Multiple Templates",
                description: "Choose from Modern, Minimal, and Creative templates designed by professionals"
              },
              {
                icon: Zap,
                title: "Video Integration",
                description: "Showcase your projects with YouTube and Vimeo video demos for maximum impact"
              },
              {
                icon: Users,
                title: "Easy to Use",
                description: "No coding required. Fill out the form, select a template, and your portfolio is ready"
              }
            ].map((feature, index) => (
              <div
                key={index}
                className="text-center p-6 animate-fade-in"
              >
                <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <feature.icon className="h-8 w-8 text-blue-600" />
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-2">{feature.title}</h3>
                <p className="text-gray-600">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-4 bg-gradient-to-r from-blue-600 to-purple-600">
        <div className="max-w-4xl mx-auto text-center">
          <div className="animate-fade-in">
            <h2 className="text-4xl font-bold text-white mb-4">Ready to Get Started?</h2>
            <p className="text-xl text-blue-100 mb-8">
              Join thousands of professionals who have built their portfolios with us
            </p>
            <Button asChild size="lg" variant="secondary" className="text-lg px-8 py-6">
              <Link href="/build">
                <Sparkles className="mr-2 h-5 w-5" />
                Create Your Portfolio Now
              </Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 px-4 bg-gray-900 text-white">
        <div className="max-w-6xl mx-auto text-center">
          <div className="flex items-center justify-center space-x-2 mb-4">
            <Code className="h-8 w-8 text-blue-400" />
            <span className="text-2xl font-bold">PortfolioBuilder</span>
          </div>
          <p className="text-gray-400">
            Build stunning portfolios that showcase your best work
          </p>
        </div>
      </footer>
    </div>
  )
}
