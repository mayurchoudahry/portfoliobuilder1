'use client'

import Navbar from '@/components/Navbar'
import TemplateSelector from '@/components/TemplateSelector'

export default function TemplatesPage() {
  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />
      <div className="pt-20">
        <TemplateSelector />
      </div>
    </div>
  )
}
