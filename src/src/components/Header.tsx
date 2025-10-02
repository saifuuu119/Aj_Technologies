import React from 'react';
import { Button } from './ui/button';
import { AJLogo } from './AJLogo';
import { Menu, X } from 'lucide-react';

interface HeaderProps {
  currentPage: string;
  setCurrentPage: (page: string) => void;
}

export function Header({ currentPage, setCurrentPage }: HeaderProps) {
  const [isMenuOpen, setIsMenuOpen] = React.useState(false);

  const navItems = [
    { id: 'home', label: 'Home' },
    { id: 'services', label: 'Services' },
    { id: 'support', label: 'Support' },
    { id: 'pricing', label: 'Pricing' },
    { id: 'contact', label: 'Contact' }
  ];

  return (
    <header className="glass-card border-0 border-b border-white/10 sticky top-0 z-50 backdrop-blur-xl">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <button 
            onClick={() => setCurrentPage('home')}
            className="hover:opacity-80 transition-all duration-300"
          >
            <AJLogo size="md" showText={true} />
          </button>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-6">
            <nav className="flex items-center space-x-1">
              {navItems.map((item) => (
                <button
                  key={item.id}
                  onClick={() => setCurrentPage(item.id)}
                  className={`px-4 py-2 rounded-lg transition-all duration-300 relative overflow-hidden group ${
                    currentPage === item.id
                      ? 'text-[#00d4ff] bg-[#00d4ff]/10 glow-blue'
                      : 'text-gray-300 hover:text-white hover:bg-white/5'
                  }`}
                >
                  <span className="relative z-10">{item.label}</span>
                  {currentPage === item.id && (
                    <div className="absolute inset-0 bg-gradient-to-r from-[#00d4ff]/20 to-[#10b981]/20 animate-glow"></div>
                  )}
                  <div className="absolute inset-0 bg-gradient-to-r from-[#00d4ff]/30 to-[#10b981]/30 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                </button>
              ))}
            </nav>
            
            {/* Request Demo Button */}
            <Button 
              onClick={() => setCurrentPage('contact')}
              className="px-6 py-2 bg-gradient-to-r from-[#00d4ff] to-[#10b981] text-black font-semibold rounded-xl hover:shadow-xl hover:shadow-[#00d4ff]/30 transform hover:scale-105 transition-all duration-300 glow-blue"
            >
              Request a Demo
            </Button>
          </div>

          {/* Mobile menu button */}
          <div className="md:hidden">
            <Button 
              variant="ghost" 
              size="sm"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="text-white hover:bg-white/10 hover:text-[#00d4ff] transition-all duration-300"
            >
              {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </Button>
          </div>
        </div>

        {/* Mobile Navigation */}
        {isMenuOpen && (
          <div className="md:hidden border-t border-white/10 pb-3 pt-3 glass">
            <div className="flex flex-col space-y-2">
              {navItems.map((item) => (
                <button
                  key={item.id}
                  onClick={() => {
                    setCurrentPage(item.id);
                    setIsMenuOpen(false);
                  }}
                  className={`px-3 py-2 text-left rounded-lg transition-all duration-300 ${
                    currentPage === item.id
                      ? 'text-[#00d4ff] bg-[#00d4ff]/10 glow-blue'
                      : 'text-gray-300 hover:text-white hover:bg-white/5'
                  }`}
                >
                  {item.label}
                </button>
              ))}
              <button
                onClick={() => {
                  setCurrentPage('contact');
                  setIsMenuOpen(false);
                }}
                className="block w-full mt-4 bg-gradient-to-r from-[#00d4ff] to-[#10b981] text-black px-6 py-2 rounded-lg hover:shadow-xl hover:shadow-[#00d4ff]/30 transition-all duration-300"
              >
                Get Started
              </button>
            </div>
          </div>
        )}
      </div>
    </header>
  );
}