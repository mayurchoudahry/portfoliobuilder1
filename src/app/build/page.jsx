'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { motion } from 'framer-motion'
// Removed framer-motion for compatibility
import Navbar from '@/components/Navbar'
import TemplateSelector from '@/components/TemplateSelector'
import SimpleUserForm from '@/components/SimpleUserForm'
import { Button } from '@/components/ui/button'
import { ArrowLeft, ArrowRight, CheckCircle } from 'lucide-react'

export default function BuildPage() {
  const [currentStep, setCurrentStep] = useState(1)
  const [selectedTemplate, setSelectedTemplate] = useState('')
  const [userData, setUserData] = useState(null)
  const router = useRouter()

  const steps = [
    { id: 1, name: 'Choose Template', component: 'template' },
    { id: 2, name: 'Fill Details', component: 'form' },
    { id: 3, name: 'Review & Generate', component: 'review' }
  ]

  const handleTemplateSelect = (templateId) => {
    setSelectedTemplate(templateId)
  }

  const handleFormSubmit = (data) => {
    setUserData(data)
    setCurrentStep(3)
  }

  const handleGenerate = () => {
    if (userData && userData.portfolio_slug) {
      router.push(`/portfolio/${userData.portfolio_slug}`)
    }
  }

  const nextStep = () => {
    if (currentStep === 1 && selectedTemplate) {
      setCurrentStep(2)
    } else if (currentStep === 2 && userData) {
      setCurrentStep(3)
    }
  }

  const prevStep = () => {
    if (currentStep > 1) {
      setCurrentStep(currentStep - 1)
    }
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />
      
      <div className="pt-20">
        {/* Progress Bar */}
        <div className="bg-white border-b border-gray-200 px-4 py-6">
          <div className="max-w-4xl mx-auto">
            <div className="flex items-center justify-between">
              {steps.map((step, index) => (
                <div key={step.id} className="flex items-center">
                  <div className={`flex items-center justify-center w-10 h-10 rounded-full border-2 ${
                    currentStep >= step.id 
                      ? 'bg-blue-600 border-blue-600 text-white' 
                      : 'border-gray-300 text-gray-500'
                  }`}>
                    {currentStep > step.id ? (
                      <CheckCircle className="w-6 h-6" />
                    ) : (
                      <span className="text-sm font-medium">{step.id}</span>
                    )}
                  </div>
                  <span className={`ml-2 text-sm font-medium ${
                    currentStep >= step.id ? 'text-blue-600' : 'text-gray-500'
                  }`}>
                    {step.name}
                  </span>
                  {index < steps.length - 1 && (
                    <div className={`w-16 h-0.5 mx-4 ${
                      currentStep > step.id ? 'bg-blue-600' : 'bg-gray-300'
                    }`} />
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Step Content */}
        <div className="py-8">
          <motion.div
            key={currentStep}
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            transition={{ duration: 0.3 }}
          >
            {currentStep === 1 && (
              <TemplateSelector 
                onSelect={handleTemplateSelect}
                selectedTemplate={selectedTemplate}
              />
            )}

            {currentStep === 2 && (
              <SimpleUserForm onSubmit={handleFormSubmit} />
            )}

            {currentStep === 3 && userData && (
              <div className="max-w-4xl mx-auto p-6">
                <div className="text-center">
                  <motion.div
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={{ type: "spring", duration: 0.5 }}
                  >
                    <CheckCircle className="w-20 h-20 text-green-500 mx-auto mb-6" />
                  </motion.div>
                  <h1 className="text-4xl font-bold text-gray-900 mb-4">
                    Portfolio Created Successfully!
                  </h1>
                  <p className="text-xl text-gray-600 mb-8">
                    Your portfolio has been generated and is ready to view. 
                    You can access it anytime using the link below.
                  </p>

                  <div className="bg-white rounded-lg p-6 border border-gray-200 mb-8">
                    <h3 className="text-lg font-semibold text-gray-900 mb-2">Portfolio Details</h3>
                    <div className="text-left space-y-2">
                      <p><strong>Name:</strong> {userData.name}</p>
                      <p><strong>Template:</strong> {selectedTemplate}</p>
                      <p><strong>Portfolio URL:</strong> <code className="bg-gray-100 px-2 py-1 rounded">/portfolio/{userData.portfolio_slug}</code></p>
                    </div>
                  </div>

                  <Button 
                    size="lg" 
                    onClick={handleGenerate}
                    className="text-lg px-8 py-6"
                  >
                    <ArrowRight className="mr-2 h-5 w-5" />
                    View Your Portfolio
                  </Button>
                </div>
              </div>
            )}
          </motion.div>
        </div>

        {/* Navigation Buttons */}
        {currentStep < 3 && (
          <div className="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 px-4 py-4">
            <div className="max-w-4xl mx-auto flex justify-between">
              <Button 
                variant="outline" 
                onClick={prevStep}
                disabled={currentStep === 1}
              >
                <ArrowLeft className="mr-2 h-4 w-4" />
                Previous
              </Button>
              
              <Button 
                onClick={nextStep}
                disabled={
                  (currentStep === 1 && !selectedTemplate) ||
                  (currentStep === 2 && !userData)
                }
              >
                Next
                <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
