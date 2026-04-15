import React, { useState, createElement } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ShoppingBag, Briefcase, Wheat } from 'lucide-react';
export function UseCasesSection() {
  const [activeTab, setActiveTab] = useState(0);
  const cases = [
  {
    id: 0,
    title: 'Social Commerce',
    icon: ShoppingBag,
    market: 'Instagram & WhatsApp Sellers',
    pain: 'What I ordered vs. What I got',
    solution:
    'Funds held until buyer confirms item quality matches description.',
    stat: 'From 18% dispute rate to <2%',
    imageGradient: 'from-pink-500 to-purple-600'
  },
  {
    id: 1,
    title: 'Freelance Economy',
    icon: Briefcase,
    market: 'Developers & Creatives',
    pain: 'Payment delays and non-payment',
    solution:
    'Milestone-based escrow with GitHub integration for code delivery.',
    stat: '67% reduction in payment delays',
    imageGradient: 'from-blue-500 to-cyan-600'
  },
  {
    id: 2,
    title: 'Agricultural Trade',
    icon: Wheat,
    market: 'Farmers & Cooperatives',
    pain: 'Middleman exploitation',
    solution:
    'Fair price locking and immediate payment upon delivery to collection centers.',
    stat: 'Guaranteed payment for 4.5M farmers',
    imageGradient: 'from-green-500 to-emerald-600'
  }];

  return (
    <section id="use-cases" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-ktrust-dark">
            Built for Kenya's Real Economy
          </h2>
          <p className="text-gray-600 mt-4">
            Tailored solutions for the sectors that drive our growth.
          </p>
        </div>

        <div className="flex flex-wrap justify-center gap-4 mb-12">
          {cases.map((item, index) =>
          <button
            key={index}
            onClick={() => setActiveTab(index)}
            className={`flex items-center gap-2 px-6 py-3 rounded-full text-sm font-bold transition-all ${activeTab === index ? 'bg-ktrust-green text-white shadow-lg scale-105' : 'bg-gray-100 text-gray-600 hover:bg-gray-200'}`}>
            
              <item.icon className="w-4 h-4" />
              {item.title}
            </button>
          )}
        </div>

        <div className="relative min-h-[400px]">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeTab}
              initial={{
                opacity: 0,
                y: 20
              }}
              animate={{
                opacity: 1,
                y: 0
              }}
              exit={{
                opacity: 0,
                y: -20
              }}
              transition={{
                duration: 0.3
              }}
              className="bg-ktrust-bg rounded-3xl overflow-hidden border border-gray-200 shadow-xl">
              
              <div className="grid md:grid-cols-2">
                <div
                  className={`h-64 md:h-auto bg-gradient-to-br ${cases[activeTab].imageGradient} p-12 flex items-center justify-center text-white`}>
                  
                  <div className="text-center">
                    {createElement(cases[activeTab].icon, {
                      className: 'w-24 h-24 mx-auto mb-6 opacity-90'
                    })}
                    <h3 className="text-3xl font-bold">
                      {cases[activeTab].title}
                    </h3>
                  </div>
                </div>

                <div className="p-8 md:p-12 flex flex-col justify-center">
                  <div className="space-y-6">
                    <div>
                      <h4 className="text-sm font-bold text-gray-400 uppercase tracking-wider mb-1">
                        Target Market
                      </h4>
                      <p className="text-xl font-semibold text-ktrust-dark">
                        {cases[activeTab].market}
                      </p>
                    </div>

                    <div>
                      <h4 className="text-sm font-bold text-gray-400 uppercase tracking-wider mb-1">
                        The Pain Point
                      </h4>
                      <p className="text-gray-600">{cases[activeTab].pain}</p>
                    </div>

                    <div>
                      <h4 className="text-sm font-bold text-gray-400 uppercase tracking-wider mb-1">
                        K-Trust Solution
                      </h4>
                      <p className="text-gray-600">
                        {cases[activeTab].solution}
                      </p>
                    </div>

                    <div className="pt-6 border-t border-gray-200">
                      <p className="text-3xl font-bold text-ktrust-green">
                        {cases[activeTab].stat}
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </section>);

}