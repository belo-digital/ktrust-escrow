import React from 'react';
import { motion } from 'framer-motion';
import { Button } from './ui/Button';
import { Shield, Lock, CheckCircle, Play } from 'lucide-react';
export function HeroSection() {
  return (
    <section className="relative min-h-screen flex items-center pt-20 overflow-hidden bg-ktrust-bg">
      {/* Background Decorative Elements */}
      <div className="absolute inset-0 z-0 opacity-5">
        <div className="absolute top-0 right-0 w-1/2 h-full bg-ktrust-green transform -skew-x-12 translate-x-1/4" />
        <div className="absolute bottom-0 left-0 w-1/3 h-2/3 bg-ktrust-gold rounded-full blur-3xl opacity-20" />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Text Content */}
          <motion.div
            initial={{
              opacity: 0,
              y: 20
            }}
            animate={{
              opacity: 1,
              y: 0
            }}
            transition={{
              duration: 0.6
            }}
            className="space-y-8">
            
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-ktrust-green/10 text-ktrust-green text-sm font-semibold">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-ktrust-green opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-ktrust-green"></span>
              </span>
              Now Live in Nairobi Pilot
            </div>

            <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold text-ktrust-dark leading-tight">
              Trust as a Service for{' '}
              <span className="text-ktrust-green">Kenya's Digital Economy</span>
            </h1>

            <p className="text-xl text-gray-600 max-w-lg">
              AI-powered escrow that protects every transaction. From Instagram
              shops to freelance gigs, we secure your money until the job is
              done.
            </p>

            <div className="flex flex-col sm:flex-row gap-4">
              <Button size="lg" variant="primary">
                Get Early Access
              </Button>
              <Button size="lg" variant="outline" className="gap-2">
                <Play className="w-4 h-4" /> Watch Demo
              </Button>
            </div>

            {/* Quick Stats */}
            <div className="grid grid-cols-3 gap-4 pt-8 border-t border-gray-200">
              <div>
                <p className="text-2xl font-bold text-ktrust-dark">$309B+</p>
                <p className="text-sm text-gray-500">Mobile Txns</p>
              </div>
              <div>
                <p className="text-2xl font-bold text-ktrust-dark">94.7%</p>
                <p className="text-sm text-gray-500">Fraud Detection</p>
              </div>
              <div>
                <p className="text-2xl font-bold text-ktrust-dark">M-Pesa</p>
                <p className="text-sm text-gray-500">Native Integration</p>
              </div>
            </div>
          </motion.div>

          {/* Visual/Graphic Side */}
          <motion.div
            initial={{
              opacity: 0,
              x: 20
            }}
            animate={{
              opacity: 1,
              x: 0
            }}
            transition={{
              duration: 0.6,
              delay: 0.2
            }}
            className="relative hidden lg:block">
            
            <div className="relative w-full aspect-square max-w-lg mx-auto">
              {/* Abstract Shield Composition */}
              <div className="absolute inset-0 bg-gradient-to-br from-ktrust-green to-teal-900 rounded-3xl shadow-2xl transform rotate-3 opacity-10"></div>
              <div className="absolute inset-0 bg-white rounded-3xl shadow-xl border border-gray-100 p-8 flex flex-col justify-between overflow-hidden">
                {/* Mock UI Elements */}
                <div className="space-y-6">
                  {/* Status Header */}
                  <div className="flex justify-between items-center border-b border-gray-100 pb-4">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-full bg-gray-100 flex items-center justify-center">
                        <Shield className="w-5 h-5 text-ktrust-green" />
                      </div>
                      <div>
                        <p className="font-bold text-ktrust-dark">
                          Transaction #8392
                        </p>
                        <p className="text-xs text-gray-500">Escrow Secured</p>
                      </div>
                    </div>
                    <span className="px-3 py-1 bg-green-100 text-green-700 text-xs font-bold rounded-full">
                      FUNDS LOCKED
                    </span>
                  </div>

                  {/* Trust Score Card */}
                  <div className="bg-ktrust-bg p-4 rounded-xl border border-gray-200">
                    <div className="flex justify-between items-center mb-2">
                      <span className="text-sm font-medium text-gray-600">
                        TrustScore AI
                      </span>
                      <span className="text-lg font-bold text-ktrust-green">
                        87/100
                      </span>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-2">
                      <div
                        className="bg-ktrust-green h-2 rounded-full"
                        style={{
                          width: '87%'
                        }}>
                      </div>
                    </div>
                    <div className="mt-3 flex gap-2">
                      <span className="text-xs bg-white px-2 py-1 rounded border border-gray-200 text-gray-500">
                        Identity Verified
                      </span>
                      <span className="text-xs bg-white px-2 py-1 rounded border border-gray-200 text-gray-500">
                        History Clean
                      </span>
                    </div>
                  </div>

                  {/* Transaction Steps */}
                  <div className="space-y-4">
                    <div className="flex items-center gap-3">
                      <div className="w-6 h-6 rounded-full bg-green-100 flex items-center justify-center">
                        <CheckCircle className="w-4 h-4 text-green-600" />
                      </div>
                      <p className="text-sm text-gray-600">
                        Buyer deposits funds via M-Pesa
                      </p>
                    </div>
                    <div className="flex items-center gap-3">
                      <div className="w-6 h-6 rounded-full bg-green-100 flex items-center justify-center">
                        <CheckCircle className="w-4 h-4 text-green-600" />
                      </div>
                      <p className="text-sm text-gray-600">
                        Seller ships item (Tracking Verified)
                      </p>
                    </div>
                    <div className="flex items-center gap-3 opacity-50">
                      <div className="w-6 h-6 rounded-full bg-gray-100 flex items-center justify-center">
                        <Lock className="w-4 h-4 text-gray-400" />
                      </div>
                      <p className="text-sm text-gray-600">
                        Buyer confirms receipt
                      </p>
                    </div>
                  </div>
                </div>

                {/* Floating Elements */}
                <motion.div
                  animate={{
                    y: [0, -10, 0]
                  }}
                  transition={{
                    repeat: Infinity,
                    duration: 4,
                    ease: 'easeInOut'
                  }}
                  className="absolute bottom-8 right-8 bg-ktrust-gold text-white p-4 rounded-xl shadow-lg max-w-xs">
                  
                  <div className="flex items-center gap-3">
                    <Shield className="w-8 h-8" />
                    <div>
                      <p className="font-bold text-sm">Protected by K-Trust</p>
                      <p className="text-xs opacity-90">
                        Funds released only when you're happy.
                      </p>
                    </div>
                  </div>
                </motion.div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>);

}