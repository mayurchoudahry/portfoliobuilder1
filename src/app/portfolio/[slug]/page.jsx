'use client'

import { useState, useEffect } from 'react'
import { useParams } from 'next/navigation'
import { motion } from 'framer-motion'
import { supabase, getUserProfile } from '@/lib/supabase'
import ModernTemplate from '@/components/templates/ModernTemplate'
import MinimalTemplate from '@/components/templates/MinimalTemplate'
import CreativeTemplate from '@/components/templates/CreativeTemplate'
import { Loader2, AlertCircle } from 'lucide-react'
import { Button } from '@/components/ui/button'
import Link from 'next/link'

const templates = {
  modern: ModernTemplate,
  minimal: MinimalTemplate,
  creative: CreativeTemplate
}

export default function PortfolioPage() {
  const params = useParams()
  const [portfolioData, setPortfolioData] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    const fetchPortfolio = async () => {
      try {
        setLoading(true)
        
        // In a real implementation, you would fetch by slug
        // For now, we'll simulate fetching portfolio data
        const { data, error } = await supabase
          .from('user_profiles')
          .select('*')
          .eq('portfolio_slug', params.slug)
          .eq('is_published', true)
          .single()

        if (error) {
          throw error
        }

        setPortfolioData(data)
      } catch (err) {
        console.error('Error fetching portfolio:', err)
        setError(err.message)
      } finally {
        setLoading(false)
      }
    }

    if (params.slug) {
      fetchPortfolio()
    }
  }, [params.slug])

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="text-center"
        >
          <Loader2 className="w-12 h-12 animate-spin text-blue-600 mx-auto mb-4" />
          <p className="text-gray-600">Loading portfolio...</p>
        </motion.div>
      </div>
    )
  }

  if (error || !portfolioData) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center max-w-md mx-auto p-6"
        >
          <AlertCircle className="w-16 h-16 text-red-500 mx-auto mb-4" />
          <h1 className="text-2xl font-bold text-gray-900 mb-2">Portfolio Not Found</h1>
          <p className="text-gray-600 mb-6">
            The portfolio you're looking for doesn't exist or has been removed.
          </p>
          <Button asChild>
            <Link href="/">
              Go Back Home
            </Link>
          </Button>
        </motion.div>
      </div>
    )
  }

  const TemplateComponent = templates[portfolioData.selected_template] || ModernTemplate

  return (
    <div>
      <TemplateComponent data={portfolioData} />
    </div>
  )
}
