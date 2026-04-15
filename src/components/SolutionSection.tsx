import React from 'react';
import { motion } from 'framer-motion';
import { Lock, ScanEye, Banknote } from 'lucide-react';
export function SolutionSection() {
  const steps = [
  {
    icon: Lock,
    title: 'Secure',
    description:
    "Buyer funds are locked in a secure escrow account via M-Pesa STK Push. Money leaves their wallet but isn't sent to the seller yet."
  },
  {
    icon: ScanEye,
    title: 'Verify',
    description:
    'Our AI validates the transaction, checks risk scores, and monitors delivery status through integrated logistics partners.'
  },
  {
    icon: Banknote,
    title: 'Release',
    description:
    "Once the buyer confirms receipt and satisfaction, funds are automatically released to the seller's mobile money account."
  }];

  return (
    <section
      id="how-it-works"
      className="py-24 bg-ktrust-dark text-white relative overflow-hidden">
      
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-10 bg-[radial-gradient(#D4A853_1px,transparent_1px)] [background-size:20px_20px]"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center mb-16">
          <span className="text-ktrust-gold font-semibold tracking-wider uppercase text-sm">
            How It Works
          </span>
          <h2 className="text-3xl md:text-4xl font-bold mt-2">
            The K-Trust Workflow
          </h2>
        </div>

        <div className="grid md:grid-cols-3 gap-12 relative">
          {/* Connecting Line (Desktop) */}
          <div className="hidden md:block absolute top-12 left-0 right-0 h-0.5 bg-gradient-to-r from-ktrust-green via-ktrust-gold to-ktrust-green opacity-30"></div>

          {steps.map((step, index) =>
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
            className="relative flex flex-col items-center text-center">
            
              <div className="w-24 h-24 rounded-full bg-ktrust-green border-4 border-ktrust-dark flex items-center justify-center mb-6 relative z-10 shadow-xl shadow-ktrust-gold/10">
                <step.icon className="w-10 h-10 text-ktrust-gold" />
                <div className="absolute -top-2 -right-2 w-8 h-8 rounded-full bg-ktrust-gold text-ktrust-dark font-bold flex items-center justify-center">
                  {index + 1}
                </div>
              </div>

              <h3 className="text-2xl font-bold mb-4 text-white">
                {step.title}
              </h3>
              <p className="text-gray-400 leading-relaxed max-w-xs">
                {step.description}
              </p>
            </motion.div>
          )}
        </div>
      </div>
    </section>);

}