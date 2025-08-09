'use client'

import { motion } from 'framer-motion'
import { section } from 'framer-motion/client'
import { ArrowRight, Check, Play } from 'lucide-react'

export default function HomeSection() {
  return (
    <section className="min-h-screen w-full bg-gradient-to-br from-gray-900 via-purple-900 to-gray-900 pt-24 pb-32">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          {/* Left Column - Content */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center lg:text-left"
          >
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.3, duration: 0.5 }}
              className="inline-flex items-center px-4 py-1 rounded-full bg-gradient-to-r from-blue-900/50 to-purple-900/50 border border-gray-700 mb-6"
            >
              <span className="h-2 w-2 bg-blue-500 rounded-full mr-2 animate-pulse"></span>
              <span className="text-sm font-medium text-blue-300">NEW GENERATION RELEASED</span>
            </motion.div>
            
            <motion.h1 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.4, duration: 0.5 }}
              className="text-4xl md:text-5xl lg:text-6xl font-bold leading-tight mb-6"
            >
              <span className="bg-clip-text text-transparent bg-gradient-to-r from-blue-400 to-purple-400">
                Revolutionize Your Health
              </span> 
              <br />
              <span className="text-gray-200">With AI-Powered Insights</span>
            </motion.h1>
            
            <motion.p 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.5, duration: 0.5 }}
              className="text-lg text-gray-300 mb-10 max-w-xl mx-auto lg:mx-0"
            >
              HealthTrack combines advanced biometric sensors with machine learning to provide personalized health recommendations and predictive insights.
            </motion.p>
            
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6, duration: 0.5 }}
              className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start"
            >
              <button className="px-8 py-4 bg-gradient-to-r from-blue-600 to-purple-600 text-white font-medium rounded-lg flex items-center justify-center hover:from-blue-700 hover:to-purple-700 transition-all shadow-lg shadow-blue-900/30 group">
                Get Started
                <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />
              </button>
              
              <button className="px-8 py-4 bg-gray-800 text-white font-medium rounded-lg flex items-center justify-center border border-gray-700 hover:bg-gray-700 transition-all">
                <Play className="mr-2 h-5 w-5 text-purple-400" />
                Watch Demo
              </button>
            </motion.div>
            
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.8, duration: 0.5 }}
              className="mt-12 p-6 rounded-xl bg-gradient-to-br from-gray-800/50 to-gray-900/50 border border-gray-700 backdrop-blur-sm max-w-md mx-auto lg:mx-0"
            >
              <div className="flex flex-col gap-3">
                {[
                  "24/7 Heart Rate Monitoring",
                  "Sleep Quality Analysis",
                  "Personalized Fitness Plans",
                  "Stress Level Tracking",
                  "Nutrition Recommendations"
                ].map((feature, index) => (
                  <div key={index} className="flex items-center">
                    <div className="flex-shrink-0 w-6 h-6 rounded-full bg-gradient-to-r from-blue-600 to-purple-600 flex items-center justify-center mr-3">
                      <Check className="h-4 w-4 text-white" />
                    </div>
                    <span className="text-gray-200">{feature}</span>
                  </div>
                ))}
              </div>
            </motion.div>
          </motion.div>
          
          {/* Right Column - Product Showcase */}
          <motion.div 
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.7 }}
            className="relative"
          >
            {/* Floating watch device */}
            <div className="relative z-10">
              <div className="bg-gradient-to-br from-gray-800 to-gray-900 border border-gray-700 rounded-3xl w-80 h-96 mx-auto shadow-2xl shadow-purple-900/20">
                <div className="absolute top-6 left-1/2 transform -translate-x-1/2 w-64 h-80 bg-gradient-to-b from-gray-900 to-black rounded-3xl border border-gray-700 overflow-hidden">
                  {/* Watch screen content */}
                  <div className="h-full flex flex-col">
                    <div className="bg-gradient-to-r from-blue-900/30 to-purple-900/30 p-4">
                      <div className="flex justify-between items-center">
                        <span className="text-xs text-blue-300">HealthTrack Pro</span>
                        <span className="text-xs text-gray-300">9:41 AM</span>
                      </div>
                    </div>
                    
                    <div className="flex-1 flex flex-col items-center justify-center p-6">
                      <div className="bg-gradient-to-r from-blue-600/20 to-purple-600/20 rounded-full p-4 mb-6">
                        <div className="bg-gradient-to-r from-blue-500 to-purple-500 rounded-full w-16 h-16 flex items-center justify-center">
                          <div className="w-8 h-8 rounded-full border-2 border-white animate-pulse"></div>
                        </div>
                      </div>
                      
                      <h3 className="text-xl font-bold text-white mb-1">Heart Rate</h3>
                      <div className="text-4xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-blue-400 to-purple-400">72</div>
                      <p className="text-xs text-gray-400 mt-2">bpm • Normal</p>
                      
                      <div className="mt-8 w-full">
                        <div className="flex justify-between text-xs text-gray-400 mb-1">
                          <span>Steps: 8,234</span>
                          <span>Calories: 412</span>
                        </div>
                        <div className="h-2 bg-gray-800 rounded-full overflow-hidden">
                          <div className="h-full bg-gradient-to-r from-blue-500 to-purple-500 w-3/4"></div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
                
                {/* Watch crown */}
                <div className="absolute right-4 top-1/2 transform -translate-y-1/2">
                  <div className="w-2 h-10 bg-gray-700 rounded-full"></div>
                </div>
                
                {/* Watch strap connectors */}
                <div className="absolute top-0 left-0 w-full h-16 flex justify-between px-8 pt-4">
                  <div className="w-6 h-1 bg-gray-700 rounded-full"></div>
                  <div className="w-6 h-1 bg-gray-700 rounded-full"></div>
                </div>
                <div className="absolute bottom-0 left-0 w-full h-16 flex justify-between px-8 pb-4">
                  <div className="w-6 h-1 bg-gray-700 rounded-full"></div>
                  <div className="w-6 h-1 bg-gray-700 rounded-full"></div>
                </div>
              </div>
            </div>
            
            {/* Floating elements */}
            <motion.div 
              animate={{ 
                y: [0, -15, 0],
              }}
              transition={{ 
                duration: 4,
                repeat: Infinity,
                ease: "easeInOut"
              }}
              className="absolute top-10 left-10 w-16 h-16 rounded-full bg-gradient-to-r from-blue-700/20 to-purple-700/20 border border-blue-500/20 backdrop-blur-sm z-0"
            ></motion.div>
            
            <motion.div 
              animate={{ 
                y: [0, 15, 0],
              }}
              transition={{ 
                duration: 5,
                repeat: Infinity,
                ease: "easeInOut",
                delay: 0.5
              }}
              className="absolute bottom-16 right-10 w-24 h-24 rounded-full bg-gradient-to-r from-blue-800/20 to-purple-800/20 border border-purple-500/20 backdrop-blur-sm z-0"
            ></motion.div>
            
            {/* Stats cards */}
            <div className="absolute -bottom-10 left-0 z-20">
              <div className="bg-gradient-to-br from-gray-800 to-gray-900 border border-gray-700 rounded-xl p-4 w-48 shadow-xl backdrop-blur-sm">
                <div className="text-xs text-gray-400 mb-1">Active Users</div>
                <div className="flex items-end">
                  <span className="text-2xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-blue-400 to-purple-400">1.2M+</span>
                  <span className="ml-2 text-xs text-green-400">↑24%</span>
                </div>
              </div>
            </div>
            
            <div className="absolute -top-10 right-0 z-20">
              <div className="bg-gradient-to-br from-gray-800 to-gray-900 border border-gray-700 rounded-xl p-4 w-48 shadow-xl backdrop-blur-sm">
                <div className="text-xs text-gray-400 mb-1">Avg. Health Improvement</div>
                <div className="text-2xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-blue-400 to-purple-400">32%</div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
      
      {/* Wave divider */}
      <div className="absolute bottom-0 left-0 w-full overflow-hidden">
        <svg 
          viewBox="0 0 1200 120" 
          preserveAspectRatio="none" 
          className="fill-current text-gray-900 w-full h-16"
        >
          <path d="M0,0V46.29c47.79,22.2,103.59,32.17,158,28,70.36-5.37,136.33-33.31,206.8-37.5C438.64,32.43,512.34,53.67,583,72.05c69.27,18,138.3,24.88,209.4,13.08,36.15-6,69.85-17.84,104.45-29.34C989.49,25,1113-14.29,1200,52.47V0Z" opacity=".25" />
          <path d="M0,0V15.81C13,36.92,27.64,56.86,47.69,72.05,99.41,111.27,165,111,224.58,91.58c31.15-10.15,60.09-26.07,89.67-39.8,40.92-19,84.73-46,130.83-49.67,36.26-2.85,70.9,9.42,98.6,31.56,31.77,25.39,62.32,62,103.63,73,40.44,10.79,81.35-6.69,119.13-24.28s75.16-39,116.92-43.05c59.73-5.85,113.28,22.88,168.9,38.84,30.2,8.66,59,6.17,87.09-7.5,22.43-10.89,48-26.93,60.65-49.24V0Z" opacity=".5" />
          <path d="M0,0V5.63C149.93,59,314.09,71.32,475.83,42.57c43-7.64,84.23-20.12,127.61-26.46,59-8.63,112.48,12.24,165.56,35.4C827.93,77.22,886,95.24,951.2,90c86.53-7,172.46-45.71,248.8-84.81V0Z" />
        </svg>
      </div>
    </section>
  )
}