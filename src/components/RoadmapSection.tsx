import React from 'react';
import { motion } from 'framer-motion';
export function RoadmapSection() {
  const phases = [
  {
    year: '2025',
    phase: 'Phase 1: Pilot',
    target: 'Nairobi County',
    users: '10,000 Users',
    focus: 'Social Commerce Launch'
  },
  {
    year: '2026',
    phase: 'Phase 2: National',
    target: '47 Counties',
    users: '500,000 Users',
    focus: 'Freelance & B2B Modules'
  },
  {
    year: '2027',
    phase: 'Phase 3: Regional',
    target: 'East Africa',
    users: '2 Million Users',
    focus: 'Cross-border Trade'
  },
  {
    year: '2028',
    phase: 'Phase 4: Continental',
    target: 'Pan-African',
    users: '10 Million Users',
    focus: 'The Trust Infrastructure'
  }];

  return (
    <section className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-ktrust-dark">
            Our Journey
          </h2>
          <p className="text-gray-600 mt-2">From Nairobi to the Continent</p>
        </div>

        <div className="relative">
          {/* Horizontal Line */}
          <div className="hidden md:block absolute top-1/2 left-0 right-0 h-1 bg-gray-100 -translate-y-1/2 z-0"></div>

          <div className="grid md:grid-cols-4 gap-8">
            {phases.map((phase, index) =>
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
                delay: index * 0.2
              }}
              className="relative z-10 bg-white p-6 rounded-xl border border-gray-100 shadow-sm hover:shadow-md transition-all group">
              
                <div className="w-12 h-12 rounded-full bg-ktrust-green text-white flex items-center justify-center font-bold text-lg mb-4 group-hover:scale-110 transition-transform mx-auto md:mx-0">
                  {phase.year.slice(2)}
                </div>
                <h3 className="text-lg font-bold text-ktrust-dark mb-1">
                  {phase.phase}
                </h3>
                <p className="text-sm font-semibold text-ktrust-green mb-3">
                  {phase.users}
                </p>
                <p className="text-sm text-gray-600">{phase.target}</p>
                <p className="text-sm text-gray-500 mt-1">{phase.focus}</p>
              </motion.div>
            )}
          </div>
        </div>
      </div>
    </section>);

}