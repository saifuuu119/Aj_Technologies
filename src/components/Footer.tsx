import React from 'react';
import { AJLogo } from './AJLogo';

interface FooterProps {
  setCurrentPage?: (page: string) => void;
}

export function Footer({ setCurrentPage }: FooterProps) {
  return (
    <footer className="border-t border-white/10 relative">
      <div className="absolute inset-0 bg-gradient-to-r from-[#00d4ff]/5 to-[#10b981]/5"></div>
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* About Section */}
          <div className="space-y-4">
            <AJLogo size="sm" showText={true} />
            <p className="text-gray-300 max-w-sm leading-relaxed">
              A.J Technologies helps businesses with chatbots and ticketing systems to improve customer support.
            </p>
            
            {/* Social links placeholder */}
            <div className="flex space-x-4 pt-2">
              <div className="w-8 h-8 bg-white/10 rounded-full flex items-center justify-center hover:bg-[#00d4ff]/20 hover:text-[#00d4ff] transition-all duration-300 cursor-pointer group">
                <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M24 4.557c-.883.392-1.832.656-2.828.775 1.017-.609 1.798-1.574 2.165-2.724-.951.564-2.005.974-3.127 1.195-.897-.957-2.178-1.555-3.594-1.555-3.179 0-5.515 2.966-4.797 6.045-4.091-.205-7.719-2.165-10.148-5.144-1.29 2.213-.669 5.108 1.523 6.574-.806-.026-1.566-.247-2.229-.616-.054 2.281 1.581 4.415 3.949 4.89-.693.188-1.452.232-2.224.084.626 1.956 2.444 3.379 4.6 3.419-2.07 1.623-4.678 2.348-7.29 2.04 2.179 1.397 4.768 2.212 7.548 2.212 9.142 0 14.307-7.721 13.995-14.646.962-.695 1.797-1.562 2.457-2.549z"/>
                </svg>
              </div>
              <div className="w-8 h-8 bg-white/10 rounded-full flex items-center justify-center hover:bg-[#00d4ff]/20 hover:text-[#00d4ff] transition-all duration-300 cursor-pointer group">
                <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
                </svg>
              </div>
            </div>
          </div>

          {/* Quick Links */}
          <div className="space-y-4">
            <h3 className="text-white font-semibold">Quick Links</h3>
            <ul className="space-y-3">
              {[
                { id: 'home', label: 'Home' },
                { id: 'services', label: 'Services' },
                { id: 'support', label: 'Support' },
                { id: 'pricing', label: 'Pricing' },
                { id: 'contact', label: 'Contact' }
              ].map((link) => (
                <li key={link.id}>
                  <button 
                    onClick={() => setCurrentPage?.(link.id)} 
                    className="text-gray-300 hover:text-[#00d4ff] transition-all duration-300 hover:translate-x-1 flex items-center group"
                  >
                    <span className="w-0 group-hover:w-2 h-px bg-[#00d4ff] transition-all duration-300 mr-0 group-hover:mr-2"></span>
                    {link.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div className="space-y-4">
            <h3 className="text-white font-semibold">Contact Info</h3>
            <div className="space-y-4">
              <div className="flex items-start space-x-3">
                <div className="w-5 h-5 bg-[#00d4ff]/20 text-[#00d4ff] rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                  <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 4.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                  </svg>
                </div>
                <div>
                  <p className="text-gray-300">
                    <span className="text-[#00d4ff] font-medium">Email:</span><br />
                    info@ajtechnologies.com
                  </p>
                </div>
              </div>
              
              <div className="flex items-start space-x-3">
                <div className="w-5 h-5 bg-[#10b981]/20 text-[#10b981] rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                  <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                  </svg>
                </div>
                <div>
                  <p className="text-gray-300">
                    <span className="text-[#10b981] font-medium">Location:</span><br />
                    Southampton, UK
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Neon divider line */}
        <div className="mt-12 pt-8 border-t border-white/10 relative">
          <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[#00d4ff]/50 to-transparent"></div>
          
          <div className="flex flex-col sm:flex-row justify-between items-center space-y-4 sm:space-y-0">
            <p className="text-gray-400 text-sm">
              © 2024 A.J Technologies. All rights reserved.
            </p>
            <div className="flex space-x-6">
              <button 
                onClick={() => setCurrentPage?.('privacy')}
                className="text-gray-400 hover:text-[#00d4ff] transition-colors text-sm group"
              >
                <span className="relative">
                  Privacy Policy
                  <span className="absolute inset-x-0 -bottom-1 h-px bg-[#00d4ff] scale-x-0 group-hover:scale-x-100 transition-transform duration-300"></span>
                </span>
              </button>
              <button 
                onClick={() => setCurrentPage?.('terms')}
                className="text-gray-400 hover:text-[#00d4ff] transition-colors text-sm group"
              >
                <span className="relative">
                  Terms of Service
                  <span className="absolute inset-x-0 -bottom-1 h-px bg-[#00d4ff] scale-x-0 group-hover:scale-x-100 transition-transform duration-300"></span>
                </span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}