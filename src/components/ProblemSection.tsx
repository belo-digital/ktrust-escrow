import React from 'react';
import { motion } from 'framer-motion';
import { AlertTriangle, TrendingUp, Users } from 'lucide-react';
export function ProblemSection() {
  const stats = [
  {
    icon: Users,
    value: '82%',
    label: 'Kenyans targeted by digital fraud in 2024',
    color: 'text-red-600',
    bg: 'bg-red-50'
  },
  {
    icon: AlertTriangle,
    value: 'Ksh 116k',
    label: 'Average loss per fraud victim',
    color: 'text-orange-600',
    bg: 'bg-orange-50'
  },
  {
    icon: TrendingUp,
    value: '4.6%',
    label: 'Transactions suspected fraudulent',
    color: 'text-amber-600',
    bg: 'bg-amber-50'
  }];

  return (
    <section className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-ktrust-dark mb-4">
            Kenya's Digital Economy Has a{' '}
            <span className="text-red-600">Trust Problem</span>
          </h2>
          <p className="text-lg text-gray-600">
            The "Silicon Savannah" is booming, but fraud remains the biggest
            barrier to growth. From "what I ordered vs what I got" to outright
            scams, the trust gap costs billions.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {stats.map((stat, index) =>
          <motion.div
            key={index}
            initial={{
              opacity: 0,
              y: 20
            }}
            whileInView={{
              opacity: 1,
              y: 0
            }}
            viewport={{
              once: true
            }}
            transition={{
              delay: index * 0.1
            }}
            className="p-8 rounded-2xl border border-gray-100 shadow-sm hover:shadow-md transition-shadow">
            
              <div
              className={`w-12 h-12 rounded-xl ${stat.bg} flex items-center justify-center mb-6`}>
              
                <stat.icon className={`w-6 h-6 ${stat.color}`} />
              </div>
              <h3 className={`text-4xl font-bold mb-2 ${stat.color}`}>
                {stat.value}
              </h3>
              <p className="text-gray-600 font-medium">{stat.label}</p>
            </motion.div>
          )}
        </div>
      </div>
    </section>);

}