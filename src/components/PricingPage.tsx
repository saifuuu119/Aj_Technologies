import React from 'react';
import { Button } from './ui/button';
import { Card, CardContent, CardHeader } from './ui/card';

interface PricingPageProps {
  setCurrentPage?: (page: string) => void;
}

export function PricingPage({ setCurrentPage }: PricingPageProps) {
  const packages = [
    {
      name: 'Starter',
      price: '£500',
      period: 'one-time',
      description: 'Perfect for small businesses just getting started',
      features: [
        'Custom branded ticketing system',
        'Email notifications',
        'Customer portal access',
        'Basic reporting dashboard',
        'Setup and configuration',
        '30 days of support'
      ],
      notIncluded: [
        'Chatbot integration',
        'Ongoing management',
        'Priority support'
      ],
      popular: false,
      color: 'blue'
    },
    {
      name: 'Pro',
      price: '£750-900',
      period: 'one-time',
      description: 'Complete solution with AI-powered automation',
      features: [
        'Everything in Starter',
        'AI-powered chatbot setup',
        'Custom conversation flows',
        'Website integration',
        'Advanced analytics',
        '60 days of support',
        'Priority setup (5 business days)'
      ],
      notIncluded: [
        'Monthly management',
        'Dedicated support manager'
      ],
      popular: true,
      color: 'green'
    },
    {
      name: 'Support',
      price: '£250-300',
      period: '/month',
      description: 'Full-service management and monitoring',
      features: [
        'Daily inbox monitoring',
        'Professional customer responses',
        'Ticket prioritization',
        'Escalation management',
        'Monthly performance reports',
        'Dedicated support manager',
        'Knowledge base maintenance'
      ],
      notIncluded: [],
      popular: false,
      color: 'purple'
    }
  ];

  const addOns = [
    {
      name: 'Priority Setup',
      price: '£150',
      description: 'Get your system up and running in 3 business days instead of 7-10 days'
    },
    {
      name: 'Extra Training Session',
      price: '£100/hour',
      description: 'Additional team training sessions beyond the included setup training'
    },
    {
      name: 'Custom Integrations',
      price: 'Quote',
      description: 'Connect your ticketing system with existing tools and software'
    },
    {
      name: 'Knowledge Base Setup',
      price: '£200',
      description: 'We create a comprehensive FAQ and help section for your customers'
    }
  ];

  return (
    <div className="min-h-screen py-16">
      {/* Header Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-20">
        <div className="text-center space-y-6">
          <h1 className="text-5xl md:text-6xl font-bold leading-tight">
            <span className="text-white">Simple,</span>
            <br />
            <span className="bg-gradient-to-r from-[#00d4ff] to-[#10b981] bg-clip-text text-transparent">
              Transparent Pricing
            </span>
          </h1>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto leading-relaxed">
            Choose the package that fits your business needs. No hidden fees, no long-term contracts. 
            Just straightforward pricing for professional customer support solutions.
          </p>
        </div>
      </section>

      {/* Pricing Cards */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-20">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {packages.map((pkg, index) => (
            <Card 
              key={index} 
              className={`glass-card border-0 relative overflow-hidden group hover:scale-105 transition-all duration-500 ${
                pkg.popular 
                  ? 'glow-green ring-2 ring-[#10b981]/30' 
                  : pkg.color === 'blue' ? 'hover:glow-blue' : 'hover:glow-purple'
              }`}
            >
              {pkg.popular && (
                <div className="absolute top-0 left-0 right-0 bg-gradient-to-r from-[#00d4ff] to-[#10b981] p-3 text-center">
                  <span className="text-black font-semibold">Most Popular</span>
                </div>
              )}

              <CardHeader className={`text-center ${pkg.popular ? 'pt-16' : 'pt-8'} pb-4`}>
                <div className={`w-16 h-16 mx-auto mb-4 rounded-full flex items-center justify-center ${
                  pkg.color === 'blue' ? 'bg-[#00d4ff]/20 text-[#00d4ff]' :
                  pkg.color === 'green' ? 'bg-[#10b981]/20 text-[#10b981]' : 'bg-[#8b5cf6]/20 text-[#8b5cf6]'
                }`}>
                  {pkg.color === 'blue' && (
                    <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 8l7.89 4.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                    </svg>
                  )}
                  {pkg.color === 'green' && (
                    <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
                    </svg>
                  )}
                  {pkg.color === 'purple' && (
                    <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M18.364 5.636l-3.536 3.536m0 5.656l3.536 3.536M9.172 9.172L5.636 5.636m3.536 9.192L5.636 18.364M12 2.25a9.75 9.75 0 11-6.364 2.636 9.75 9.75 0 016.364-2.636zM12 6.75a5.25 5.25 0 11-3.182 1.182A5.25 5.25 0 0112 6.75z" />
                    </svg>
                  )}
                </div>
                <h3 className="text-2xl font-bold text-white mb-2">{pkg.name}</h3>
                <div className="space-y-2">
                  <div className="flex items-baseline justify-center space-x-1">
                    <span className={`text-4xl font-bold ${
                      pkg.color === 'blue' ? 'text-[#00d4ff]' :
                      pkg.color === 'green' ? 'text-[#10b981]' : 'text-[#8b5cf6]'
                    }`}>{pkg.price}</span>
                    <span className="text-gray-400">{pkg.period}</span>
                  </div>
                  <p className="text-gray-300 px-4">{pkg.description}</p>
                </div>
              </CardHeader>

              <CardContent className="px-6 pb-8">
                <div className="space-y-6">
                  {/* Included Features */}
                  <div className="space-y-3">
                    <h4 className="text-sm text-gray-400 uppercase tracking-wide">What's Included:</h4>
                    <ul className="space-y-3">
                      {pkg.features.map((feature, featureIndex) => (
                        <li key={featureIndex} className="flex items-start gap-3">
                          <div className={`w-5 h-5 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5 ${
                            pkg.color === 'blue' ? 'bg-[#00d4ff]/20 text-[#00d4ff]' :
                            pkg.color === 'green' ? 'bg-[#10b981]/20 text-[#10b981]' : 'bg-[#8b5cf6]/20 text-[#8b5cf6]'
                          }`}>
                            <svg className="w-3 h-3" fill="currentColor" viewBox="0 0 20 20">
                              <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                            </svg>
                          </div>
                          <span className="text-gray-300 text-sm">{feature}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Not Included */}
                  {pkg.notIncluded.length > 0 && (
                    <div className="space-y-3">
                      <h4 className="text-sm text-gray-500 uppercase tracking-wide">Not Included:</h4>
                      <ul className="space-y-2">
                        {pkg.notIncluded.map((feature, featureIndex) => (
                          <li key={featureIndex} className="flex items-start gap-3">
                            <div className="w-5 h-5 bg-gray-600/20 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                              <svg className="w-3 h-3 text-gray-500" fill="currentColor" viewBox="0 0 20 20">
                                <path fillRule="evenodd" d="M4.293 4.293a1 1 0 011.414 0L10 8.586l4.293-4.293a1 1 0 111.414 1.414L11.414 10l4.293 4.293a1 1 0 01-1.414 1.414L10 11.414l-4.293 4.293a1 1 0 01-1.414-1.414L8.586 10 4.293 5.707a1 1 0 010-1.414z" clipRule="evenodd" />
                              </svg>
                            </div>
                            <span className="text-gray-500 text-sm">{feature}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}

                  <Button 
                    className={`w-full py-3 rounded-xl font-semibold transition-all duration-300 hover:scale-105 ${
                      pkg.popular 
                        ? 'bg-gradient-to-r from-[#00d4ff] to-[#10b981] text-black hover:shadow-2xl hover:shadow-[#10b981]/25'
                        : pkg.color === 'blue' 
                          ? 'bg-[#00d4ff]/20 text-[#00d4ff] border border-[#00d4ff]/50 hover:bg-[#00d4ff]/30'
                          : 'bg-[#8b5cf6]/20 text-[#8b5cf6] border border-[#8b5cf6]/50 hover:bg-[#8b5cf6]/30'
                    }`}
                    onClick={() => setCurrentPage?.('contact')}
                  >
                    Contact Us
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>

      {/* Add-ons Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-20">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold text-white mb-4">Optional Add-ons</h2>
          <p className="text-xl text-gray-300">
            Enhance your package with these optional extras
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {addOns.map((addon, index) => (
            <Card key={index} className="glass-card border-0 hover:scale-105 transition-all duration-300 group">
              <CardContent className="p-6">
                <div className="flex justify-between items-start mb-3">
                  <h3 className="text-lg font-semibold text-white group-hover:text-[#00d4ff] transition-colors duration-300">
                    {addon.name}
                  </h3>
                  <span className="text-lg font-bold text-[#00d4ff]">{addon.price}</span>
                </div>
                <p className="text-gray-300 text-sm">{addon.description}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-20 border-t border-white/10">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-4xl font-bold text-white text-center mb-12">Frequently Asked Questions</h2>
          
          <div className="space-y-6">
            {[
              {
                question: "Do I need technical knowledge to use these systems?",
                answer: "Not at all! We handle all the technical setup and provide training. The systems are designed to be user-friendly for non-technical business owners."
              },
              {
                question: "How long does setup take?",
                answer: "Standard setup takes 7-10 business days. With priority setup, we can have you running in 3 business days."
              },
              {
                question: "Can I upgrade or downgrade my package later?",
                answer: "Yes! You can add services like chatbots or support packages at any time. Contact us to discuss your changing needs."
              },
              {
                question: "What happens if I need help after setup?",
                answer: "All packages include initial support. For ongoing help, you can purchase our Support package or contact us for ad-hoc assistance."
              },
              {
                question: "Do you offer refunds?",
                answer: "We offer a 30-day satisfaction guarantee. If you're not happy with your setup, we'll refund your investment."
              }
            ].map((faq, index) => (
              <div key={index} className="glass-card p-6 hover:glow-blue transition-all duration-300">
                <h3 className="text-lg font-semibold text-white mb-3">{faq.question}</h3>
                <p className="text-gray-300">{faq.answer}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20">
        <div className="max-w-4xl mx-auto text-center px-4 sm:px-6 lg:px-8">
          <div className="glass-card p-12 relative overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-r from-[#00d4ff]/10 to-[#10b981]/10"></div>
            <div className="relative z-10">
              <h2 className="text-4xl font-bold text-white mb-6">
                Ready to Get Started?
              </h2>
              <p className="text-xl text-gray-300 mb-8 max-w-2xl mx-auto">
                Contact us for a free consultation. We'll help you choose the right package for your business needs.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Button 
                  size="lg" 
                  className="px-8 py-4 bg-gradient-to-r from-[#00d4ff] to-[#10b981] text-black font-semibold rounded-xl hover:shadow-2xl hover:shadow-[#00d4ff]/25 transform hover:scale-105 transition-all duration-300"
                  onClick={() => setCurrentPage?.('contact')}
                >
                  Schedule a Call
                </Button>
                <Button 
                  variant="outline" 
                  size="lg"
                  className="px-8 py-4 border-[#00d4ff]/50 text-[#00d4ff] hover:bg-[#00d4ff]/10 rounded-xl transition-all duration-300"
                  onClick={() => setCurrentPage?.('support')}
                >
                  Ask a Question
                </Button>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}