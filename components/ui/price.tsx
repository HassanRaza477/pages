'use client'

import { motion } from 'framer-motion'
import { Check, Zap, Sparkles, Diamond } from 'lucide-react'
import { useState } from 'react'

export default function PricingSection() {
  const [annualBilling, setAnnualBilling] = useState(true)
  const [selectedPlan, setSelectedPlan] = useState('premium')

  const plans = [
    {
      id: 'basic',
      name: 'Basic',
      price: annualBilling ? '$9.99' : '$12.99',
      billing: annualBilling ? 'per month, billed annually' : 'per month',
      description: 'Essential health tracking for individuals',
      icon: <Zap className="h-5 w-5 text-blue-400" />,
      features: [
        'Heart rate monitoring',
        'Sleep tracking',
        'Activity tracking',
        'Basic health insights',
        'Email support'
      ],
      cta: 'Get Started',
      featured: false
    },
    {
      id: 'premium',
      name: 'Premium',
      price: annualBilling ? '$19.99' : '$24.99',
      billing: annualBilling ? 'per month, billed annually' : 'per month',
      description: 'Advanced analytics for health enthusiasts',
      icon: <Sparkles className="h-5 w-5 text-purple-400" />,
      features: [
        'All Basic features',
        'Stress level monitoring',
        'Nutrition guidance',
        'Personalized workout plans',
        'Advanced sleep analysis',
        'Priority support'
      ],
      cta: 'Most Popular',
      featured: true
    },
    {
      id: 'family',
      name: 'Family',
      price: annualBilling ? '$34.99' : '$39.99',
      billing: annualBilling ? 'per month, billed annually' : 'per month',
      description: 'Complete health for your whole family',
      icon: <Diamond className="h-5 w-5 text-cyan-400" />,
      features: [
        'All Premium features',
        'Up to 6 family members',
        'Family health dashboard',
        'Child wellness tracking',
        '24/7 premium support',
        'Annual health report'
      ],
      cta: 'Family Plan',
      featured: false
    }
  ]

  const faqs = [
    {
      question: "Can I change plans later?",
      answer: "Yes, you can upgrade or downgrade your plan at any time with no penalties."
    },
    {
      question: "Is there a free trial available?",
      answer: "We offer a 14-day free trial for all new users to test our Premium features."
    },
    {
      question: "What payment methods do you accept?",
      answer: "We accept all major credit cards, PayPal, and Apple Pay."
    },
    {
      question: "How do I cancel my subscription?",
      answer: "You can cancel anytime from your account settings, effective at the end of your billing period."
    }
  ]

  return (
    <section id="pricing" className="relative py-24 bg-gradient-to-b from-gray-900 to-gray-950 overflow-hidden">
      {/* Decorative elements */}
      <div className="absolute top-20 left-0 w-72 h-72 bg-purple-900/20 rounded-full blur-3xl"></div>
      <div className="absolute bottom-20 right-0 w-96 h-96 bg-blue-900/20 rounded-full blur-3xl"></div>
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="inline-flex items-center px-4 py-1 rounded-full bg-gradient-to-r from-blue-900/50 to-purple-900/50 border border-gray-700 mb-6"
          >
            <span className="h-2 w-2 bg-blue-500 rounded-full mr-2 animate-pulse"></span>
            <span className="text-sm font-medium text-blue-300">FLEXIBLE PLANS</span>
          </motion.div>
          
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-3xl md:text-4xl lg:text-5xl font-bold mb-6"
          >
            <span className="bg-clip-text text-transparent bg-gradient-to-r from-blue-400 to-purple-400">
              Simple, Transparent
            </span>
            <span className="text-gray-200"> Pricing</span>
          </motion.h2>
          
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="text-lg text-gray-400"
          >
            Choose the plan that fits your health goals. Cancel or switch anytime.
          </motion.p>
        </div>

        {/* Billing toggle */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="flex justify-center mb-16"
        >
          <div className="bg-gray-800/50 border border-gray-700 rounded-xl p-1 inline-flex">
            <button
              onClick={() => setAnnualBilling(true)}
              className={`px-6 py-2 rounded-lg text-sm font-medium transition-colors ${
                annualBilling
                  ? 'bg-gradient-to-r from-blue-600 to-purple-600 text-white shadow-lg shadow-blue-900/30'
                  : 'text-gray-400 hover:text-white'
              }`}
            >
              Annual (Save 20%)
            </button>
            <button
              onClick={() => setAnnualBilling(false)}
              className={`px-6 py-2 rounded-lg text-sm font-medium transition-colors ${
                !annualBilling
                  ? 'bg-gradient-to-r from-blue-600 to-purple-600 text-white shadow-lg shadow-blue-900/30'
                  : 'text-gray-400 hover:text-white'
              }`}
            >
              Monthly
            </button>
          </div>
        </motion.div>

        {/* Pricing cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-24">
          {plans.map((plan, index) => (
            <motion.div
              key={plan.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.1 * index }}
              className={`relative ${
                plan.featured
                  ? 'border-2 border-purple-500/30'
                  : 'border border-gray-700'
              } rounded-2xl bg-gradient-to-b from-gray-800/50 to-gray-900/50 backdrop-blur-sm overflow-hidden`}
            >
              {plan.featured && (
                <div className="absolute top-0 right-0 bg-gradient-to-r from-purple-600 to-blue-600 text-white text-xs font-bold px-4 py-1 rounded-bl-lg">
                  MOST POPULAR
                </div>
              )}
              
              <div className="p-8">
                <div className="flex items-center mb-4">
                  <div className="w-10 h-10 rounded-lg bg-gray-800 flex items-center justify-center mr-3">
                    {plan.icon}
                  </div>
                  <h3 className="text-xl font-bold text-white">{plan.name}</h3>
                </div>
                
                <div className="mb-6">
                  <div className="text-4xl font-bold text-white mb-1">{plan.price}</div>
                  <div className="text-gray-400 text-sm">{plan.billing}</div>
                </div>
                
                <p className="text-gray-300 mb-8">{plan.description}</p>
                
                <button
                  onClick={() => setSelectedPlan(plan.id)}
                  className={`w-full py-3 rounded-lg font-medium mb-8 transition-all ${
                    plan.featured
                      ? 'bg-gradient-to-r from-blue-600 to-purple-600 text-white hover:from-blue-700 hover:to-purple-700 shadow-lg shadow-blue-900/30'
                      : 'bg-gray-800 text-white hover:bg-gray-700 border border-gray-700'
                  }`}
                >
                  {plan.cta}
                </button>
                
                <div className="space-y-4">
                  {plan.features.map((feature, i) => (
                    <div key={i} className="flex items-start">
                      <div className="flex-shrink-0 mt-1">
                        <div className="w-5 h-5 rounded-full bg-gradient-to-r from-blue-600 to-purple-600 flex items-center justify-center">
                          <Check className="h-3 w-3 text-white" />
                        </div>
                      </div>
                      <p className="ml-3 text-gray-300">{feature}</p>
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Comparison table */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, delay: 0.3 }}
          className="mb-24"
        >
          <h3 className="text-2xl font-bold text-white mb-8 text-center">
            <span className="bg-clip-text text-transparent bg-gradient-to-r from-blue-400 to-purple-400">
              Plan Comparison
            </span>
          </h3>
          
          <div className="bg-gradient-to-br from-gray-800/50 to-gray-900/50 border border-gray-700 rounded-2xl backdrop-blur-sm overflow-hidden">
            <table className="w-full">
              <thead>
                <tr className="border-b border-gray-700">
                  <th className="py-4 px-6 text-left text-gray-400 font-medium">Features</th>
                  {plans.map((plan) => (
                    <th key={plan.id} className="py-4 px-6 text-center">
                      <div className="flex flex-col items-center">
                        <span className="text-white font-bold">{plan.name}</span>
                        <span className="text-sm text-gray-400">{plan.price}</span>
                      </div>
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {[
                  'Heart rate monitoring',
                  'Sleep tracking',
                  'Activity tracking',
                  'Stress monitoring',
                  'Nutrition guidance',
                  'Workout plans',
                  'Family members',
                  'Priority support'
                ].map((feature, rowIndex) => (
                  <tr key={rowIndex} className={`${rowIndex % 2 === 0 ? 'bg-gray-900/30' : ''} border-b border-gray-700 last:border-0`}>
                    <td className="py-4 px-6 text-gray-300">{feature}</td>
                    {plans.map((plan) => (
                      <td key={`${plan.id}-${rowIndex}`} className="py-4 px-6 text-center">
                        {(
                          (plan.id === 'basic' && rowIndex < 3) ||
                          (plan.id === 'premium' && rowIndex < 6) ||
                          (plan.id === 'family')
                        ) ? (
                          <Check className="h-5 w-5 text-green-500 mx-auto" />
                        ) : (
                          <span className="text-gray-500">—</span>
                        )}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </motion.div>

        {/* FAQ section */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, delay: 0.5 }}
          className="max-w-4xl mx-auto"
        >
          <h3 className="text-2xl font-bold text-white mb-12 text-center">
            <span className="text-gray-200">Frequently Asked </span>
            <span className="bg-clip-text text-transparent bg-gradient-to-r from-blue-400 to-purple-400">
              Questions
            </span>
          </h3>
          
          <div className="space-y-4">
            {faqs.map((faq, index) => (
              <div key={index} className="group">
                <div className="bg-gradient-to-br from-gray-800/50 to-gray-900/50 border border-gray-700 rounded-xl p-6 cursor-pointer transition-all hover:border-gray-600">
                  <div className="flex justify-between items-center">
                    <h4 className="text-lg font-medium text-white">{faq.question}</h4>
                    <svg 
                      className="w-5 h-5 text-gray-400 group-hover:text-white transition-transform duration-300" 
                      viewBox="0 0 20 20" 
                      fill="currentColor"
                    >
                      <path 
                        fillRule="evenodd" 
                        d="M10 3a1 1 0 011 1v5h5a1 1 0 110 2h-5v5a1 1 0 11-2 0v-5H4a1 1 0 110-2h5V4a1 1 0 011-1z" 
                        clipRule="evenodd" 
                      />
                    </svg>
                  </div>
                  <div className="mt-4 text-gray-400">
                    {faq.answer}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </motion.div>

        {/* CTA section */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, delay: 0.7 }}
          className="mt-24 text-center"
        >
          <div className="bg-gradient-to-r from-blue-900/30 to-purple-900/30 border border-gray-700 rounded-2xl p-12 backdrop-blur-sm">
            <h3 className="text-3xl font-bold text-white mb-6">
              Ready to Transform Your Health?
            </h3>
            <p className="text-xl text-gray-300 mb-8 max-w-2xl mx-auto">
              Join thousands of users who improved their wellbeing with HealthTrack.
            </p>
            <button className="px-8 py-4 bg-gradient-to-r from-blue-600 to-purple-600 text-white font-bold rounded-lg hover:from-blue-700 hover:to-purple-700 transition-all shadow-lg shadow-blue-900/30">
              Start Your 14-Day Free Trial
            </button>
          </div>
        </motion.div>
      </div>
    </section>
  )
}