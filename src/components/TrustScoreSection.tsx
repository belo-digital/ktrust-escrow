import React from 'react';
import { motion } from 'framer-motion';
export function TrustScoreSection() {
  const dimensions = [
  {
    label: 'Identity Verification',
    percent: 25,
    color: 'bg-blue-500'
  },
  {
    label: 'Transaction History',
    percent: 30,
    color: 'bg-green-500'
  },
  {
    label: 'Social Signals',
    percent: 15,
    color: 'bg-purple-500'
  },
  {
    label: 'Device Intelligence',
    percent: 15,
    color: 'bg-orange-500'
  },
  {
    label: 'Content Analysis',
    percent: 15,
    color: 'bg-pink-500'
  }];

  return (
    <section className="py-24 bg-ktrust-dark text-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Visual Side */}
          <div className="relative">
            <div className="absolute inset-0 bg-gradient-to-r from-ktrust-green to-teal-900 blur-3xl opacity-30 rounded-full"></div>
            <div className="relative bg-white/5 backdrop-blur-sm border border-white/10 rounded-2xl p-8">
              <div className="text-center mb-8">
                <span className="text-6xl font-bold text-white">87</span>
                <span className="text-2xl text-gray-400">/100</span>
                <p className="text-ktrust-gold font-medium mt-2">
                  Excellent Trust Score
                </p>
              </div>

              <div className="space-y-4">
                {dimensions.map((dim, index) =>
                <div key={index}>
                    <div className="flex justify-between text-sm mb-1">
                      <span className="text-gray-300">{dim.label}</span>
                      <span className="text-gray-400">
                        {dim.percent}% Weight
                      </span>
                    </div>
                    <div className="w-full bg-gray-700 rounded-full h-2 overflow-hidden">
                      <motion.div
                      initial={{
                        width: 0
                      }}
                      whileInView={{
                        width: `${dim.percent}%`
                      }}
                      transition={{
                        duration: 1,
                        delay: index * 0.1
                      }}
                      className={`h-full ${dim.color}`} />
                    
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* Text Side */}
          <div>
            <h2 className="text-3xl md:text-4xl font-bold mb-6">
              The Standard for{' '}
              <span className="text-ktrust-gold">Digital Reputation</span>
            </h2>
            <p className="text-gray-300 text-lg mb-8 leading-relaxed">
              Trust shouldn't be a guess. Our TrustScore AI evaluates users in
              real-time, creating a portable reputation score that follows you
              across platforms.
            </p>

            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <div className="w-6 h-6 rounded-full bg-ktrust-gold/20 flex items-center justify-center mt-1">
                  <span className="text-ktrust-gold text-sm font-bold">1</span>
                </div>
                <p className="text-gray-300">
                  Instant verification via National ID and M-Pesa history
                </p>
              </li>
              <li className="flex items-start gap-3">
                <div className="w-6 h-6 rounded-full bg-ktrust-gold/20 flex items-center justify-center mt-1">
                  <span className="text-ktrust-gold text-sm font-bold">2</span>
                </div>
                <p className="text-gray-300">
                  Community-validated social proof from real transactions
                </p>
              </li>
              <li className="flex items-start gap-3">
                <div className="w-6 h-6 rounded-full bg-ktrust-gold/20 flex items-center justify-center mt-1">
                  <span className="text-ktrust-gold text-sm font-bold">3</span>
                </div>
                <p className="text-gray-300">
                  Behavioral analysis to detect bot activity and fraud rings
                </p>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </section>);

}