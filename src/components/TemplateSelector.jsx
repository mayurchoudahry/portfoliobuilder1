'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { X } from 'lucide-react'
import { Eye, Check } from 'lucide-react'
import ModernTemplate from './templates/ModernTemplate'
import MinimalTemplate from './templates/MinimalTemplate'
import CreativeTemplate from './templates/CreativeTemplate'

const templates = [
  {
    id: 'modern',
    name: 'Modern',
    description: 'Clean and professional design with smooth animations and modern aesthetics',
    component: ModernTemplate,
    preview: '/api/placeholder/400/300',
    color: 'from-blue-500 to-purple-600'
  },
  {
    id: 'minimal',
    name: 'Minimal',
    description: 'Simple and elegant layout focusing on content with subtle interactions',
    component: MinimalTemplate,
    preview: '/api/placeholder/400/300',
    color: 'from-gray-500 to-gray-700'
  },
  {
    id: 'creative',
    name: 'Creative',
    description: 'Bold and artistic design with dynamic animations and creative elements',
    component: CreativeTemplate,
    preview: '/api/placeholder/400/300',
    color: 'from-purple-500 to-pink-600'
  }
]

export default function TemplateSelector({ onSelect, selectedTemplate }) {
  const [previewTemplate, setPreviewTemplate] = useState(null)

  const handlePreview = (template) => {
    setPreviewTemplate(template)
  }

  const handleSelect = (templateId) => {
    onSelect?.(templateId)
  }

  const closePreview = () => {
    setPreviewTemplate(null)
  }

  return (
    <div className="max-w-6xl mx-auto p-6">
      <div className="text-center mb-12">
        <h1 className="text-4xl font-bold text-gray-900 mb-4">Choose Your Template</h1>
        <p className="text-xl text-gray-600">Select a template that best represents your style</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {templates.map((template, index) => (
          <motion.div
            key={template.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
            whileHover={{ y: -5 }}
          >
            <Card className={`h-full border-2 transition-all duration-300 ${
              selectedTemplate === template.id 
                ? 'border-blue-500 shadow-lg' 
                : 'border-gray-200 hover:border-gray-300'
            }`}>
              <CardHeader>
                <div className={`h-48 rounded-lg bg-gradient-to-br ${template.color} mb-4 flex items-center justify-center`}>
                  <span className="text-white text-2xl font-bold">{template.name}</span>
                </div>
                <CardTitle className="flex items-center justify-between">
                  {template.name}
                  {selectedTemplate === template.id && (
                    <Check className="h-5 w-5 text-green-500" />
                  )}
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-gray-600 mb-6">{template.description}</p>
                
                <div className="flex space-x-3">
                  <Button 
                    variant="outline" 
                    size="sm" 
                    className="flex-1"
                    onClick={() => handlePreview(template)}
                  >
                    <Eye className="h-4 w-4 mr-2" />
                    Preview
                  </Button>
                  
                  <Button 
                    size="sm" 
                    className="flex-1"
                    variant={selectedTemplate === template.id ? "default" : "outline"}
                    onClick={() => handleSelect(template.id)}
                  >
                    {selectedTemplate === template.id ? 'Selected' : 'Select'}
                  </Button>
                </div>
              </CardContent>
            </Card>
          </motion.div>
        ))}
      </div>

      {selectedTemplate && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mt-12 text-center"
        >
          <div className="bg-green-50 border border-green-200 rounded-lg p-6">
            <Check className="h-8 w-8 text-green-500 mx-auto mb-2" />
            <h3 className="text-lg font-semibold text-green-800 mb-1">Template Selected!</h3>
            <p className="text-green-600">
              You've selected the <strong>{templates.find(t => t.id === selectedTemplate)?.name}</strong> template. 
              You can now proceed to fill out your details.
            </p>
          </div>
        </motion.div>
      )}

      {/* Preview Modal */}
      {previewTemplate && (
        <div className="fixed inset-0 z-50 flex items-center justify-center">
          <div 
            className="fixed inset-0 bg-black/80"
            onClick={closePreview}
          />
          <div className="relative bg-white rounded-lg max-w-7xl max-h-[90vh] overflow-y-auto w-full mx-4">
            <div className="sticky top-0 bg-white border-b p-4 flex justify-between items-center">
              <h2 className="text-lg font-semibold">{previewTemplate.name} Template Preview</h2>
              <button 
                onClick={closePreview}
                className="p-2 hover:bg-gray-100 rounded-full"
              >
                <X className="h-5 w-5" />
              </button>
            </div>
            <div className="p-4">
              <previewTemplate.component isPreview={true} />
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
