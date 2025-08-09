'use client'

import { motion } from 'framer-motion'
import { Star, ChevronLeft, ChevronRight, Quote } from 'lucide-react'
import { useState } from 'react'

export default function ReviewsSection() {
  const [currentIndex, setCurrentIndex] = useState(0)
  
  const reviews = [
    {
      name: "Alex Johnson",
      role: "Professional Athlete",
      avatar: "AJ",
      content: "HealthTrack has completely transformed my training regimen. The sleep analysis helped me optimize my recovery, and I've seen a 15% improvement in my performance metrics.",
      rating: 5
    },
    {
      name: "Sarah Williams",
      role: "Health Coach",
      avatar: "SW",
      content: "I recommend HealthTrack to all my clients. The stress management features are incredibly accurate, and the personalized insights help my clients make real progress.",
      rating: 5
    },
    {
      name: "Michael Chen",
      role: "Tech Entrepreneur",
      avatar: "MC",
      content: "As someone who works long hours, HealthTrack has been a game-changer. The AI-powered nutrition guidance helped me lose 12 pounds while gaining energy.",
      rating: 4
    },
    {
      name: "Emma Rodriguez",
      role: "Yoga Instructor",
      avatar: "ER",
      content: "The mindfulness features are exceptional. I love how it seamlessly integrates with my meditation practice and provides tangible data on my progress.",
      rating: 5
    },
    {
      name: "David Kim",
      role: "Medical Researcher",
      avatar: "DK",
      content: "The accuracy of the biometric data rivals clinical equipment. I'm impressed by how much insight I gain from such a comfortable wearable.",
      rating: 4
    }
  ]

  const stats = [
    { value: "4.9/5", label: "Average Rating" },
    { value: "94%", label: "Would Recommend" },
    { value: "12M+", label: "Health Insights" },
    { value: "98%", label: "Accuracy" }
  ]

  const nextReview = () => {
    setCurrentIndex((prev) => (prev === reviews.length - 1 ? 0 : prev + 1))
  }

  const prevReview = () => {
    setCurrentIndex((prev) => (prev === 0 ? reviews.length - 1 : prev - 1))
  }

  // For desktop grid, we'll show 3 reviews at a time
  const desktopReviews = [
    reviews[currentIndex % reviews.length],
    reviews[(currentIndex + 1) % reviews.length],
    reviews[(currentIndex + 2) % reviews.length]
  ]

  return (
    <section id="testimonials" className="relative py-24 bg-gradient-to-b from-gray-900 to-gray-950 overflow-hidden">
      {/* Decorative elements */}
      <div className="absolute top-10 left-10 w-64 h-64 bg-purple-900/20 rounded-full blur-3xl"></div>
      <div className="absolute bottom-10 right-10 w-80 h-80 bg-blue-900/20 rounded-full blur-3xl"></div>
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section header */}
        <div className="text-center max-w-3xl mx-auto mb-20">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="inline-flex items-center px-4 py-1 rounded-full bg-gradient-to-r from-blue-900/50 to-purple-900/50 border border-gray-700 mb-6"
          >
            <span className="h-2 w-2 bg-blue-500 rounded-full mr-2 animate-pulse"></span>
            <span className="text-sm font-medium text-blue-300">TRUSTED BY THOUSANDS</span>
          </motion.div>
          
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-3xl md:text-4xl lg:text-5xl font-bold mb-6"
          >
            <span className="bg-clip-text text-transparent bg-gradient-to-r from-blue-400 to-purple-400">
              Real Stories, 
            </span>
            <span className="text-gray-200"> Real Results</span>
          </motion.h2>
          
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="text-lg text-gray-400"
          >
            Don't just take our word for it. Hear from users who transformed their health with HealthTrack.
          </motion.p>
        </div>

        {/* Stats bar */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, delay: 0.3 }}
          className="mb-20 bg-gradient-to-r from-gray-800/50 to-gray-900/50 border border-gray-700 rounded-2xl backdrop-blur-sm p-8"
        >
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {stats.map((stat, index) => (
              <div key={index} className="text-center">
                <div className="text-3xl md:text-4xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-blue-400 to-purple-400 mb-2">
                  {stat.value}
                </div>
                <div className="text-gray-400 text-sm">{stat.label}</div>
              </div>
            ))}
          </div>
        </motion.div>

        {/* Reviews - Desktop (3-column grid) */}
        <div className="hidden md:grid grid-cols-1 lg:grid-cols-3 gap-8 mb-16">
          {desktopReviews.map((review, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.1 * index }}
              className="bg-gradient-to-br from-gray-800/50 to-gray-900/50 border border-gray-700 rounded-2xl overflow-hidden backdrop-blur-sm p-8 h-full"
            >
              <div className="flex items-center mb-6">
                <div className="w-16 h-16 rounded-full bg-gradient-to-r from-blue-600 to-purple-600 flex items-center justify-center text-white font-bold text-xl mr-4">
                  {review.avatar}
                </div>
                <div>
                  <h3 className="text-lg font-bold text-white">{review.name}</h3>
                  <p className="text-gray-400 text-sm">{review.role}</p>
                </div>
              </div>
              
              <div className="flex mb-4">
                {[...Array(5)].map((_, i) => (
                  <Star 
                    key={i} 
                    className={`h-5 w-5 ${i < review.rating ? 'text-yellow-400 fill-yellow-400' : 'text-gray-600'}`} 
                  />
                ))}
              </div>
              
              <p className="text-gray-300 mb-6 relative">
                <Quote className="absolute -top-4 -left-2 text-gray-700 w-8 h-8" />
                {review.content}
              </p>
              
              <div className="flex justify-end">
                <Quote className="text-gray-700 w-8 h-8 rotate-180" />
              </div>
            </motion.div>
          ))}
        </div>

        {/* Reviews - Mobile (carousel) */}
        <div className="md:hidden relative mb-16">
          <motion.div
            key={currentIndex}
            initial={{ opacity: 0, x: 100 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -100 }}
            transition={{ duration: 0.5 }}
            className="bg-gradient-to-br from-gray-800/50 to-gray-900/50 border border-gray-700 rounded-2xl backdrop-blur-sm p-8"
          >
            <div className="flex items-center mb-6">
              <div className="w-16 h-16 rounded-full bg-gradient-to-r from-blue-600 to-purple-600 flex items-center justify-center text-white font-bold text-xl mr-4">
                {reviews[currentIndex].avatar}
              </div>
              <div>
                <h3 className="text-lg font-bold text-white">{reviews[currentIndex].name}</h3>
                <p className="text-gray-400 text-sm">{reviews[currentIndex].role}</p>
              </div>
            </div>
            
            <div className="flex mb-4">
              {[...Array(5)].map((_, i) => (
                <Star 
                  key={i} 
                  className={`h-5 w-5 ${i < reviews[currentIndex].rating ? 'text-yellow-400 fill-yellow-400' : 'text-gray-600'}`} 
                />
              ))}
            </div>
            
            <p className="text-gray-300 mb-6 relative">
              <Quote className="absolute -top-4 -left-2 text-gray-700 w-8 h-8" />
              {reviews[currentIndex].content}
            </p>
            
            <div className="flex justify-end">
              <Quote className="text-gray-700 w-8 h-8 rotate-180" />
            </div>
          </motion.div>
          
          <div className="flex justify-center mt-6 space-x-4">
            <button 
              onClick={prevReview}
              className="p-2 rounded-full bg-gray-800 hover:bg-gray-700 border border-gray-700"
              aria-label="Previous review"
            >
              <ChevronLeft className="h-5 w-5 text-gray-300" />
            </button>
            
            <div className="flex items-center">
              {reviews.map((_, index) => (
                <button
                  key={index}
                  onClick={() => setCurrentIndex(index)}
                  className={`mx-1 w-2 h-2 rounded-full ${
                    currentIndex === index ? 'bg-blue-500' : 'bg-gray-600'
                  }`}
                  aria-label={`Go to review ${index + 1}`}
                />
              ))}
            </div>
            
            <button 
              onClick={nextReview}
              className="p-2 rounded-full bg-gray-800 hover:bg-gray-700 border border-gray-700"
              aria-label="Next review"
            >
              <ChevronRight className="h-5 w-5 text-gray-300" />
            </button>
          </div>
        </div>
      </div>
    </section>
  )
}