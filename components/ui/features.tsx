'use client'

import { motion } from 'framer-motion'
import { HeartPulse, MoonStar, Activity, Brain, Utensils, Dumbbell, Check } from 'lucide-react'

export default function FeaturesSection() {
  const features = [
    {
      icon: HeartPulse,
      title: "Heart Rate Monitoring",
      description: "24/7 continuous monitoring with AI-powered anomaly detection and real-time alerts for irregular patterns.",
      color: "from-red-500 to-pink-500"
    },
    {
      icon: MoonStar,
      title: "Sleep Analysis",
      description: "Comprehensive sleep stage tracking with personalized recommendations to improve sleep quality.",
      color: "from-blue-500 to-indigo-500"
    },
    {
      icon: Activity,
      title: "Activity Tracking",
      description: "Automatically detects and records over 100 activities with GPS mapping and calorie burn estimates.",
      color: "from-green-500 to-teal-500"
    },
    {
      icon: Brain,
      title: "Stress Management",
      description: "Measures stress levels through HRV analysis and provides guided breathing exercises for relaxation.",
      color: "from-purple-500 to-fuchsia-500"
    },
    {
      icon: Utensils,
      title: "Nutrition Guidance",
      description: "AI-powered meal planning with macro tracking and personalized nutrition recommendations.",
      color: "from-yellow-500 to-orange-500"
    },
    {
      icon: Dumbbell,
      title: "Workout Plans",
      description: "Customized training programs with video demonstrations and real-time form feedback.",
      color: "from-cyan-500 to-blue-500"
    }
  ]

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2
      }
    }
  }

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.5 } }
  }

 

  return (
    <section id="features" className="relative py-24 bg-gradient-to-b from-gray-900 to-gray-950 overflow-hidden">
      {/* Decorative elements */}
      <div className="absolute top-20 left-0 w-72 h-72 bg-purple-900/20 rounded-full blur-3xl"></div>
      <div className="absolute bottom-20 right-0 w-96 h-96 bg-blue-900/20 rounded-full blur-3xl"></div>
      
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
            <span className="text-sm font-medium text-blue-300">COMPREHENSIVE HEALTH MONITORING</span>
          </motion.div>
          
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-3xl md:text-4xl lg:text-5xl font-bold mb-6"
          >
            <span className="bg-clip-text text-transparent bg-gradient-to-r from-blue-400 to-purple-400">
              Advanced Health Insights
            </span>
            <br />
            <span className="text-gray-200">At Your Fingertips</span>
          </motion.h2>
          
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="text-lg text-gray-400"
          >
            HealthTrack combines cutting-edge sensors with AI analytics to provide actionable insights that help you optimize your health and wellness.
          </motion.p>
        </div>

        {/* Features grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          {features.map((feature, index) => (
            <motion.div
              key={index}
              variants={itemVariants}
              whileHover={{ y: -10 }}
              className="bg-gradient-to-br from-gray-800/50 to-gray-900/50 border border-gray-700 rounded-2xl overflow-hidden backdrop-blur-sm transition-all duration-300 hover:shadow-xl hover:shadow-purple-900/20"
            >
              <div className="p-8 h-full flex flex-col">
                <div className={`w-16 h-16 rounded-xl bg-gradient-to-r ${feature.color} flex items-center justify-center mb-6`}>
                  <feature.icon className="h-8 w-8 text-white" />
                </div>
                
                <h3 className="text-xl font-bold text-white mb-3">{feature.title}</h3>
                <p className="text-gray-400 mb-6 flex-grow">{feature.description}</p>
                
                <div className="flex justify-between items-center">
                  <span className="text-sm text-gray-500">Learn more →</span>
                  <div className="flex space-x-1">
                    {[1, 2, 3, 4, 5].map((star) => (
                      <svg key={star} className="w-4 h-4 text-yellow-400" fill="currentColor" viewBox="0 0 20 20">
                        <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                      </svg>
                    ))}
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* Stats section */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, delay: 0.3 }}
          className="mt-24 bg-gradient-to-r from-gray-800/50 to-gray-900/50 border border-gray-700 rounded-2xl backdrop-blur-sm p-8 md:p-12"
        >
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {[
              { value: "98%", label: "Accuracy Rate" },
              { value: "24/7", label: "Real-time Monitoring" },
              { value: "1.2M+", label: "Active Users" },
              { value: "94%", label: "User Satisfaction" }
            ].map((stat, index) => (
              <div key={index} className="text-center">
                <div className="text-3xl md:text-4xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-blue-400 to-purple-400 mb-2">
                  {stat.value}
                </div>
                <div className="text-gray-400">{stat.label}</div>
              </div>
            ))}
          </div>
        </motion.div>

        {/* Technology showcase */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, delay: 0.5 }}
          className="mt-24 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center"
        >
          <div>
            <div className="inline-flex items-center px-4 py-1 rounded-full bg-gradient-to-r from-blue-900/50 to-purple-900/50 border border-gray-700 mb-6">
              <span className="h-2 w-2 bg-blue-500 rounded-full mr-2 animate-pulse"></span>
              <span className="text-sm font-medium text-blue-300">ADVANCED TECHNOLOGY</span>
            </div>
            
            <h3 className="text-3xl font-bold text-white mb-6">
              Powered by <span className="bg-clip-text text-transparent bg-gradient-to-r from-blue-400 to-purple-400">AI Health Analytics</span>
            </h3>
            
            <p className="text-gray-400 mb-8">
              Our proprietary AI algorithms analyze your biometric data to identify patterns, predict potential health risks, and provide personalized recommendations for optimal wellness.
            </p>
            
            <div className="space-y-6">
              {[
                "Deep learning models trained on millions of health data points",
                "Predictive analytics for early detection of health trends",
                "Personalized health insights tailored to your unique physiology",
                "Secure cloud processing with military-grade encryption"
              ].map((item, index) => (
                <div key={index} className="flex items-start">
                  <div className="flex-shrink-0 mt-1">
                    <div className="w-5 h-5 rounded-full bg-gradient-to-r from-blue-600 to-purple-600 flex items-center justify-center">
                      <Check className="h-3 w-3 text-white" />
                    </div>
                  </div>
                  <p className="ml-3 text-gray-300">{item}</p>
                </div>
              ))}
            </div>
          </div>
          
          <div className="relative">
            <div className="relative bg-gradient-to-br from-gray-800 to-gray-900 border border-gray-700 rounded-2xl p-8 backdrop-blur-sm">
              <div className="flex justify-between mb-8">
                <div>
                  <div className="text-gray-400 text-sm">Health Analytics Dashboard</div>
                  <div className="text-white font-bold">Personal Insights</div>
                </div>
                <div className="flex space-x-2">
                  <div className="w-3 h-3 rounded-full bg-red-500"></div>
                  <div className="w-3 h-3 rounded-full bg-yellow-500"></div>
                  <div className="w-3 h-3 rounded-full bg-green-500"></div>
                </div>
              </div>
              
              {/* Graph visualization */}
              <div className="space-y-8">
                <div>
                  <div className="flex justify-between text-gray-400 text-sm mb-2">
                    <span>Heart Rate Variability</span>
                    <span>Optimal</span>
                  </div>
                  <div className="h-2 bg-gray-800 rounded-full overflow-hidden">
                    <div className="h-full bg-gradient-to-r from-blue-500 to-purple-500 w-4/5"></div>
                  </div>
                </div>
                
                <div>
                  <div className="flex justify-between text-gray-400 text-sm mb-2">
                    <span>Sleep Quality</span>
                    <span>83%</span>
                  </div>
                  <div className="h-2 bg-gray-800 rounded-full overflow-hidden">
                    <div className="h-full bg-gradient-to-r from-green-500 to-teal-500 w-5/6"></div>
                  </div>
                </div>
                
                <div>
                  <div className="flex justify-between text-gray-400 text-sm mb-2">
                    <span>Stress Level</span>
                    <span>Moderate</span>
                  </div>
                  <div className="h-2 bg-gray-800 rounded-full overflow-hidden">
                    <div className="h-full bg-gradient-to-r from-yellow-500 to-orange-500 w-3/5"></div>
                  </div>
                </div>
                
                <div className="relative h-48 bg-gray-800/50 rounded-xl border border-gray-700 p-4">
                  <div className="absolute inset-0 flex items-end space-x-1 p-4">
                    {Array.from({ length: 30 }).map((_, i) => (
                      <div 
                        key={i}
                        className="flex-1 h-full flex items-end"
                        style={{ height: `${Math.random() * 80 + 20}%` }}
                      >
                        <div 
                          className={`w-full rounded-t ${
                            i % 7 === 0 
                              ? "bg-gradient-to-t from-purple-600 to-purple-800" 
                              : "bg-gradient-to-t from-blue-600 to-blue-800"
                          }`}
                          style={{ height: `${Math.random() * 80 + 20}%` }}
                        ></div>
                      </div>
                    ))}
                  </div>
                  <div className="absolute bottom-0 left-0 right-0 h-8 bg-gradient-to-t from-gray-900 to-transparent"></div>
                  <div className="absolute top-4 left-4 text-white text-sm font-medium">Weekly Activity Trends</div>
                </div>
              </div>
            </div>
            
            {/* Floating elements */}
            <div className="absolute -top-6 -right-6 w-32 h-32 rounded-full bg-gradient-to-r from-blue-600/20 to-purple-600/20 border border-gray-700 backdrop-blur-sm z-0"></div>
            <div className="absolute -bottom-6 -left-6 w-24 h-24 rounded-full bg-gradient-to-r from-blue-700/20 to-purple-700/20 border border-gray-700 backdrop-blur-sm z-0"></div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}