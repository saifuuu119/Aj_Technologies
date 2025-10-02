import React, { useEffect, useState } from 'react';
import { Button } from './ui/button';
import { Card, CardContent } from './ui/card';

interface HomePageProps {
  setCurrentPage: (page: string) => void;
}

export function HomePage({ setCurrentPage }: HomePageProps) {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    setIsVisible(true);
  }, []);

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
        {/* Background gradient */}
        <div className="absolute inset-0 bg-gradient-to-br from-[#00d4ff]/10 via-transparent to-[#10b981]/10"></div>
        
        {/* Animated background elements */}
        <div className="absolute top-20 left-10 w-72 h-72 bg-[#00d4ff]/5 rounded-full blur-3xl animate-float"></div>
        <div className="absolute bottom-20 right-10 w-96 h-96 bg-[#10b981]/5 rounded-full blur-3xl animate-float" style={{animationDelay: '1s'}}></div>
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
          <div className={`space-y-8 transition-all duration-1000 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
            {/* Main headline - Exact from wireframe */}
            <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold leading-tight">
              <span className="bg-gradient-to-r from-[#00d4ff] to-[#10b981] bg-clip-text text-transparent">
                Smarter Customer Support:
              </span>
              <br />
              <span className="text-white">
                Ticketing Systems & Chatbots for Growing Businesses.
              </span>
            </h1>
            
            {/* Subheadline - Exact from wireframe */}
            <p className="text-xl md:text-2xl text-gray-300 max-w-4xl mx-auto leading-relaxed">
              Plus, we also build websites, mobile apps, cloud solutions & data insights.
            </p>

            {/* Animated chat bubble graphic */}
            <div className="flex justify-center my-12">
              <div className="relative">
                <div className="glass-card p-6 rounded-2xl animate-float">
                  <div className="flex items-center space-x-4">
                    <div className="w-3 h-3 bg-[#00d4ff] rounded-full animate-pulse"></div>
                    <div className="w-3 h-3 bg-[#10b981] rounded-full animate-pulse" style={{animationDelay: '0.5s'}}></div>
                    <div className="w-3 h-3 bg-[#8b5cf6] rounded-full animate-pulse" style={{animationDelay: '1s'}}></div>
                  </div>
                  <p className="text-gray-300 mt-4">🎟️ Support ticket created • 🤖 AI Assistant responding...</p>
                </div>
                <div className="absolute -top-2 -right-2 w-6 h-6 bg-[#10b981] rounded-full animate-ping"></div>
              </div>
            </div>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-6 justify-center items-center">
              <Button 
                size="lg"
                onClick={() => setCurrentPage('contact')}
                className="px-8 py-4 bg-gradient-to-r from-[#00d4ff] to-[#10b981] text-black font-semibold rounded-xl hover:shadow-2xl hover:shadow-[#00d4ff]/25 transform hover:scale-105 transition-all duration-300 glow-blue"
              >
                Request a Demo
                <svg className="w-5 h-5 ml-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
                </svg>
              </Button>
              <Button 
                variant="outline" 
                size="lg"
                onClick={() => setCurrentPage('pricing')}
                className="px-8 py-4 border-[#00d4ff]/50 text-[#00d4ff] hover:bg-[#00d4ff]/10 rounded-xl transition-all duration-300 backdrop-blur-sm"
              >
                View Pricing
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Main Highlight Section - Two large prominent cards */}
      <section className="py-24 relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
              Our <span className="bg-gradient-to-r from-[#00d4ff] to-[#10b981] bg-clip-text text-transparent">Core Solutions</span>
            </h2>
            <p className="text-xl text-gray-300 max-w-3xl mx-auto">
              Professional support systems that scale with your business
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-16">
            {/* 🎟 Ticketing System Setup - Large prominent card */}
            <Card className="glass-card border-0 group hover:scale-105 transition-all duration-500 cursor-pointer hover:glow-blue p-8">
              <CardContent className="p-8 text-center">
                <div className="w-24 h-24 mx-auto mb-6 rounded-full bg-[#00d4ff]/10 text-[#00d4ff] flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                  <svg className="w-12 h-12" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M15 5v2m0 4v2m0 4v2M5 5a2 2 0 00-2 2v3a2 2 0 110 4v3a2 2 0 002 2h14a2 2 0 002-2v-3a2 2 0 110-4V7a2 2 0 00-2-2H5z" />
                  </svg>
                </div>
                <h3 className="text-3xl font-bold text-white mb-4">🎟 Ticketing System Setup</h3>
                <p className="text-xl text-gray-300 leading-relaxed mb-6">
                  Professional ticketing systems tailored to your business.
                </p>
                <Button 
                  onClick={() => setCurrentPage('services')}
                  className="px-6 py-3 bg-[#00d4ff]/20 text-[#00d4ff] border border-[#00d4ff]/50 hover:bg-[#00d4ff]/30 rounded-xl font-semibold transition-all duration-300 hover:scale-105 glow-blue"
                >
                  Learn More
                </Button>
              </CardContent>
            </Card>

            {/* 🤖 Chatbot Integration - Large prominent card */}
            <Card className="glass-card border-0 group hover:scale-105 transition-all duration-500 cursor-pointer hover:glow-green p-8">
              <CardContent className="p-8 text-center">
                <div className="w-24 h-24 mx-auto mb-6 rounded-full bg-[#10b981]/10 text-[#10b981] flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                  <svg className="w-12 h-12" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
                  </svg>
                </div>
                <h3 className="text-3xl font-bold text-white mb-4">🤖 Chatbot Integration</h3>
                <p className="text-xl text-gray-300 leading-relaxed mb-6">
                  24/7 chatbots to automate and speed up customer queries.
                </p>
                <Button 
                  onClick={() => setCurrentPage('services')}
                  className="px-6 py-3 bg-[#10b981]/20 text-[#10b981] border border-[#10b981]/50 hover:bg-[#10b981]/30 rounded-xl font-semibold transition-all duration-300 hover:scale-105 glow-green"
                >
                  Learn More
                </Button>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Side Services Section - Four smaller tiles */}
      <section className="py-16 border-t border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
              Additional <span className="bg-gradient-to-r from-[#8b5cf6] to-[#f59e0b] bg-clip-text text-transparent">Digital Solutions</span>
            </h2>
            <p className="text-lg text-gray-300 max-w-2xl mx-auto">
              Comprehensive technology services to grow your business
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {/* 🌐 Web Development */}
            <Card className="glass-card border-0 group hover:scale-105 transition-all duration-500 cursor-pointer hover:glow-purple">
              <CardContent className="p-6 text-center">
                <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-[#8b5cf6]/10 text-[#8b5cf6] flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                  <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M21 12a9 9 0 01-9 9m9-9a9 9 0 00-9-9m9 9H3m9 9v-9m0-9v9m0 9c-5 0-9-4-9-9s4-9 9-9" />
                  </svg>
                </div>
                <h3 className="text-lg font-semibold text-white mb-3">🌐 Web Development</h3>
                <p className="text-gray-300 text-sm leading-relaxed">
                  Responsive websites built for business growth.
                </p>
              </CardContent>
            </Card>

            {/* ☁️ Cloud Services */}
            <Card className="glass-card border-0 group hover:scale-105 transition-all duration-500 cursor-pointer hover:glow-blue">
              <CardContent className="p-6 text-center">
                <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-[#00d4ff]/10 text-[#00d4ff] flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                  <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M9 19l3 3m0 0l3-3m-3 3V10" />
                  </svg>
                </div>
                <h3 className="text-lg font-semibold text-white mb-3">☁️ Cloud Services</h3>
                <p className="text-gray-300 text-sm leading-relaxed">
                  Scalable, secure cloud solutions for modern companies.
                </p>
              </CardContent>
            </Card>

            {/* 📱 Mobile App Development */}
            <Card className="glass-card border-0 group hover:scale-105 transition-all duration-500 cursor-pointer hover:glow-green">
              <CardContent className="p-6 text-center">
                <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-[#10b981]/10 text-[#10b981] flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                  <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 18h.01M8 21h8a1 1 0 001-1V4a1 1 0 00-1-1H8a1 1 0 00-1 1v16a1 1 0 001 1z" />
                  </svg>
                </div>
                <h3 className="text-lg font-semibold text-white mb-3">📱 Mobile App Development</h3>
                <p className="text-gray-300 text-sm leading-relaxed">
                  iOS & Android apps tailored for your business needs.
                </p>
              </CardContent>
            </Card>

            {/* 📊 Data Analytics & Visualisation */}
            <Card className="glass-card border-0 group hover:scale-105 transition-all duration-500 cursor-pointer hover:glow-orange">
              <CardContent className="p-6 text-center">
                <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-[#f59e0b]/10 text-[#f59e0b] flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                  <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
                  </svg>
                </div>
                <h3 className="text-lg font-semibold text-white mb-3">📊 Data Analytics & Visualisation</h3>
                <p className="text-gray-300 text-sm leading-relaxed">
                  Turn raw data into insights and interactive dashboards.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Why Choose Us Section - Trust Building */}
      <section className="py-24 border-t border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-white mb-6">
              Why Choose <span className="bg-gradient-to-r from-[#00d4ff] to-[#10b981] bg-clip-text text-transparent">A.J Technologies</span>
            </h2>
            <p className="text-xl text-gray-300 max-w-3xl mx-auto">
              Professional solutions with the personal touch your business deserves
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* ⚡ Fast Setup */}
            <Card className="glass-card border-0 text-center group hover:scale-105 transition-all duration-500 hover:glow-blue">
              <CardContent className="p-8">
                <div className="w-20 h-20 mx-auto mb-6 rounded-full bg-[#00d4ff]/10 text-[#00d4ff] flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                  <svg className="w-10 h-10" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M13 10V3L4 14h7v7l9-11h-7z" />
                  </svg>
                </div>
                <h3 className="text-2xl font-bold text-white mb-4">⚡ Fast Setup</h3>
                <p className="text-gray-300 leading-relaxed">
                  Quick implementation, no long delays. Get your systems up and running in days, not months.
                </p>
              </CardContent>
            </Card>

            {/* 💷 Affordable Pricing */}
            <Card className="glass-card border-0 text-center group hover:scale-105 transition-all duration-500 hover:glow-green">
              <CardContent className="p-8">
                <div className="w-20 h-20 mx-auto mb-6 rounded-full bg-[#10b981]/10 text-[#10b981] flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                  <svg className="w-10 h-10" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1" />
                  </svg>
                </div>
                <h3 className="text-2xl font-bold text-white mb-4">💷 Affordable Pricing</h3>
                <p className="text-gray-300 leading-relaxed">
                  Flexible options for all business sizes. Professional solutions that won't break the bank.
                </p>
              </CardContent>
            </Card>

            {/* 🛠 Ongoing Support */}
            <Card className="glass-card border-0 text-center group hover:scale-105 transition-all duration-500 hover:glow-purple">
              <CardContent className="p-8">
                <div className="w-20 h-20 mx-auto mb-6 rounded-full bg-[#8b5cf6]/10 text-[#8b5cf6] flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                  <svg className="w-10 h-10" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" />
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                  </svg>
                </div>
                <h3 className="text-2xl font-bold text-white mb-4">🛠 Ongoing Support</h3>
                <p className="text-gray-300 leading-relaxed">
                  We stay with you after delivery. Continuous support to keep your systems running smoothly.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Call-to-Action Section - Conversion Focus */}
      <section className="py-24">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="glass-card p-12 relative overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-r from-[#00d4ff]/10 to-[#10b981]/10"></div>
            <div className="relative z-10">
              <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
                Ready to upgrade your customer support?
              </h2>
              <p className="text-xl text-gray-300 mb-8 max-w-3xl mx-auto">
                Transform your customer experience with professional ticketing systems and intelligent chatbots. 
                Get started with a free consultation today.
              </p>
              <Button 
                size="lg"
                onClick={() => setCurrentPage('contact')}
                className="px-12 py-6 bg-gradient-to-r from-[#00d4ff] to-[#10b981] text-black font-bold rounded-xl hover:shadow-2xl hover:shadow-[#00d4ff]/30 transform hover:scale-105 transition-all duration-300 text-xl glow-blue"
              >
                Book a Free Consultation
                <svg className="w-6 h-6 ml-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
                </svg>
              </Button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}