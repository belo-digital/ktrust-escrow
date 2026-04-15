import React from 'react';
import { motion } from 'framer-motion';
import { ShieldCheck, Zap, Scale, Smartphone } from 'lucide-react';
export function FeaturesSection() {
  const features = [
  {
    icon: ShieldCheck,
    title: 'TrustScore AI',
    description:
    'Our proprietary algorithm evaluates every transaction across 5 dimensions including identity, history, and social signals.'
  },
  {
    icon: Zap,
    title: 'Real-time Fraud Detection',
    description:
    'Analyzes 150+ behavioral signals in under 200ms to block suspicious transactions before they happen.'
  },
  {
    icon: Scale,
    title: 'Auto Dispute Resolution',
    description:
    'AI-driven mediation resolves 80% of conflicts without human intervention by analyzing evidence and contracts.'
  },
  {
    icon: Smartphone,
    title: 'M-Pesa Native',
    description:
    "Built on top of Kenya's dominant payment rail. Seamless STK pushes, B2C disbursements, and reversals."
  }];

  return (
    <section id="features" className="py-24 bg-ktrust-light">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <div>
            <h2 className="text-3xl md:text-4xl font-bold text-ktrust-dark mb-6">
              Intelligent Protection for the <br />
              <span className="text-ktrust-green">Modern African Economy</span>
            </h2>
            <p className="text-lg text-gray-600 mb-8">
              We don't just hold money; we actively prevent fraud. K-Trust AI
              combines advanced machine learning with deep local context to
              create a safety net for digital commerce.
            </p>

            <div className="p-6 bg-white rounded-xl border-l-4 border-ktrust-gold shadow-sm">
              <p className="italic text-gray-700">
                "The future of African commerce is digital. The foundation of
                digital commerce is trust. K-Trust AI is that foundation."
              </p>
            </div>
          </div>

          <div className="grid sm:grid-cols-2 gap-6">
            {features.map((feature, index) =>
            <motion.div
              key={index}
              whileHover={{
                y: -5
              }}
              className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 hover:shadow-md transition-all">
              
                <div className="w-12 h-12 rounded-lg bg-ktrust-green/10 flex items-center justify-center mb-4">
                  <feature.icon className="w-6 h-6 text-ktrust-green" />
                </div>
                <h3 className="text-xl font-bold text-ktrust-dark mb-2">
                  {feature.title}
                </h3>
                <p className="text-gray-600 text-sm leading-relaxed">
                  {feature.description}
                </p>
              </motion.div>
            )}
          </div>
        </div>
      </div>
    </section>);

}