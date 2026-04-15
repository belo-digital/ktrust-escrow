import React from 'react';
export function PartnersSection() {
  const partners = [
  'Microsoft Azure',
  'Safaricom',
  'Andela',
  'Kenya Association of Manufacturers',
  'Kilimall',
  'Jumia',
  'Ministry of ICT',
  'Central Bank of Kenya'];

  return (
    <section
      id="partners"
      className="py-16 bg-gray-50 border-b border-gray-200">
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <p className="text-center text-sm font-bold text-gray-500 uppercase tracking-widest mb-8">
          Trusted by Kenya's Digital Leaders
        </p>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          {partners.map((partner, index) =>
          <div
            key={index}
            className="h-16 flex items-center justify-center bg-white rounded-lg border border-gray-200 p-4 grayscale hover:grayscale-0 transition-all opacity-60 hover:opacity-100">
            
              <span className="font-bold text-gray-800 text-center text-sm">
                {partner}
              </span>
            </div>
          )}
        </div>
      </div>
    </section>);

}