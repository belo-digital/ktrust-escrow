import React from 'react';
import { TrendingUp, Users, Globe } from 'lucide-react';
export function ImpactSection() {
  return (
    <section id="impact" className="py-24 bg-ktrust-green text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-3 gap-12 text-center divide-y md:divide-y-0 md:divide-x divide-white/20">
          <div className="p-4">
            <div className="flex justify-center mb-4">
              <TrendingUp className="w-8 h-8 text-ktrust-gold" />
            </div>
            <p className="text-5xl font-bold mb-2">Ksh 2.8B</p>
            <p className="text-lg text-gray-300">Annual Fraud Savings</p>
          </div>

          <div className="p-4">
            <div className="flex justify-center mb-4">
              <Users className="w-8 h-8 text-ktrust-gold" />
            </div>
            <p className="text-5xl font-bold mb-2">5,500+</p>
            <p className="text-lg text-gray-300">Jobs Created</p>
          </div>

          <div className="p-4">
            <div className="flex justify-center mb-4">
              <Globe className="w-8 h-8 text-ktrust-gold" />
            </div>
            <p className="text-5xl font-bold mb-2">1 Million</p>
            <p className="text-lg text-gray-300">Unbanked Users Included</p>
          </div>
        </div>

        <div className="mt-16 text-center max-w-3xl mx-auto">
          <p className="text-xl leading-relaxed opacity-90">
            "By solving the fundamental trust problem that limits online
            commerce, we unlock billions in economic value while protecting
            millions of Kenyans from fraud."
          </p>
        </div>
      </div>
    </section>);

}