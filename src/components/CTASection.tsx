import React from 'react';
import { Button } from './ui/Button';
import { Mail } from 'lucide-react';
export function CTASection() {
  return (
    <section className="py-24 bg-white">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <h2 className="text-4xl md:text-5xl font-bold text-ktrust-dark mb-6">
          Join the Trust Revolution
        </h2>
        <p className="text-xl text-gray-600 mb-10">
          Be among the first to experience secure, worry-free digital
          transactions. Early access is now open for Nairobi residents.
        </p>

        <div className="flex flex-col sm:flex-row gap-4 justify-center max-w-md mx-auto mb-12">
          <input
            type="email"
            placeholder="Enter your email address"
            className="flex-1 px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-ktrust-green focus:border-transparent outline-none" />
          
          <Button variant="primary">Get Early Access</Button>
        </div>

        <div className="flex items-center justify-center gap-2 text-gray-500">
          <Mail className="w-4 h-4" />
          <a
            href="mailto:innovation@ktrust.ai"
            className="hover:text-ktrust-green transition-colors">
            
            innovation@ktrust.ai
          </a>
        </div>
      </div>
    </section>);

}