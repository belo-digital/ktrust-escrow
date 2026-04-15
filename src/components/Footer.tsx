import React from 'react';
import {
  ShieldCheck,
  Twitter,
  Linkedin,
  Facebook,
  Instagram } from
'lucide-react';
export function Footer() {
  return (
    <footer className="bg-ktrust-dark text-white pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-4 gap-12 mb-12">
          <div className="col-span-1 md:col-span-1">
            <div className="flex items-center gap-2 mb-4">
              <ShieldCheck className="w-6 h-6 text-ktrust-gold" />
              <span className="text-xl font-bold">K-Trust AI</span>
            </div>
            <p className="text-gray-400 text-sm leading-relaxed">
              The foundation of digital commerce is trust. We are building the
              infrastructure for Africa's digital future.
            </p>
          </div>

          <div>
            <h4 className="font-bold mb-4">Product</h4>
            <ul className="space-y-2 text-sm text-gray-400">
              <li>
                <a href="#" className="hover:text-ktrust-gold">
                  How it Works
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-ktrust-gold">
                  TrustScore AI
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-ktrust-gold">
                  Dispute Resolution
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-ktrust-gold">
                  Pricing
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="font-bold mb-4">Company</h4>
            <ul className="space-y-2 text-sm text-gray-400">
              <li>
                <a href="#" className="hover:text-ktrust-gold">
                  About Us
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-ktrust-gold">
                  Careers
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-ktrust-gold">
                  Blog
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-ktrust-gold">
                  Contact
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="font-bold mb-4">Legal</h4>
            <ul className="space-y-2 text-sm text-gray-400">
              <li>
                <a href="#" className="hover:text-ktrust-gold">
                  Privacy Policy
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-ktrust-gold">
                  Terms of Service
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-ktrust-gold">
                  Data Protection
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-gray-800 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-sm text-gray-500">
            © {new Date().getFullYear()} K-Trust AI. All rights reserved.
          </p>

          <div className="flex gap-4">
            <a href="#" className="text-gray-400 hover:text-white">
              <Twitter className="w-5 h-5" />
            </a>
            <a href="#" className="text-gray-400 hover:text-white">
              <Linkedin className="w-5 h-5" />
            </a>
            <a href="#" className="text-gray-400 hover:text-white">
              <Facebook className="w-5 h-5" />
            </a>
            <a href="#" className="text-gray-400 hover:text-white">
              <Instagram className="w-5 h-5" />
            </a>
          </div>

          <p className="text-sm text-gray-500">
            Made with ❤️ in Nairobi, Kenya
          </p>
        </div>
      </div>
    </footer>);

}