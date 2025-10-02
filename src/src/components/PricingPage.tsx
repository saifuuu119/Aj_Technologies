import React from 'react';
import { Button } from './ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Badge } from './ui/badge';

interface PricingPageProps {
  setCurrentPage?: (page: string) => void;
}

export function PricingPage({ setCurrentPage }: PricingPageProps) {
  const packages = [
    {
      name: 'Starter',
      price: '£500',
      period: 'one-time',
      description: 'Perfect for small businesses just getting started with professional support',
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
      description: 'Complete solution with ticketing system and intelligent chatbot',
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
      description: 'Let us manage your customer support while you focus on your business',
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
    <div className="space-y-16 py-16">
      {/* Header Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center space-y-4 mb-16">
          <h1 className="text-4xl text-gray-900">Simple, Transparent Pricing</h1>
          <p className="text-lg text-gray-600 max-w-3xl mx-auto">
            Choose the package that fits your business needs. No hidden fees, no long-term contracts. 
            Just straightforward pricing for professional customer support solutions.
          </p>
        </div>

        {/* Pricing Cards */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-16">
          {packages.map((pkg, index) => (
            <Card key={index} className={`relative overflow-hidden border-2 ${
              pkg.popular 
                ? 'border-green-500 shadow-xl' 
                : 'border-gray-200 shadow-lg'
            } hover:shadow-xl transition-shadow`}>
              {pkg.popular && (
                <div className="absolute top-0 left-0 right-0">
                  <div className="bg-green-500 text-white text-center py-2">
                    <Badge className="bg-green-600 text-white">Most Popular</Badge>
                  </div>
                </div>
              )}

              <CardHeader className={`text-center ${pkg.popular ? 'pt-12' : 'pt-8'} pb-4`}>
                <CardTitle className="text-2xl text-gray-900 mb-2">{pkg.name}</CardTitle>
                <div className="space-y-2">
                  <div className="flex items-baseline justify-center space-x-1">
                    <span className="text-4xl text-gray-900">{pkg.price}</span>
                    <span className="text-gray-600">{pkg.period}</span>
                  </div>
                  <CardDescription className="text-gray-600 px-4">
                    {pkg.description}
                  </CardDescription>
                </div>
              </CardHeader>

              <CardContent className="px-6 pb-8">
                <div className="space-y-6">
                  {/* Included Features */}
                  <div className="space-y-3">
                    <h4 className="text-sm text-gray-900 uppercase tracking-wide">What's Included:</h4>
                    <ul className="space-y-3">
                      {pkg.features.map((feature, featureIndex) => (
                        <li key={featureIndex} className="flex items-start gap-3">
                          <div className="w-5 h-5 bg-green-100 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                            <svg className="w-3 h-3 text-green-600" fill="currentColor" viewBox="0 0 20 20">
                              <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                            </svg>
                          </div>
                          <span className="text-gray-700 text-sm">{feature}</span>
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
                            <div className="w-5 h-5 bg-gray-100 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                              <svg className="w-3 h-3 text-gray-400" fill="currentColor" viewBox="0 0 20 20">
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
                    className={`w-full ${
                      pkg.popular 
                        ? 'bg-green-600 hover:bg-green-700' 
                        : 'bg-blue-600 hover:bg-blue-700'
                    } text-white`}
                    size="lg"
                    onClick={() => setCurrentPage?.('contact')}
                  >
                    Contact Us
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Add-ons Section */}
        <div className="space-y-8">
          <div className="text-center space-y-4">
            <h2 className="text-3xl text-gray-900">Optional Add-ons</h2>
            <p className="text-lg text-gray-600">
              Enhance your package with these optional extras
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {addOns.map((addon, index) => (
              <Card key={index} className="border border-gray-200 hover:shadow-md transition-shadow">
                <CardContent className="p-6">
                  <div className="flex justify-between items-start mb-3">
                    <h3 className="text-lg text-gray-900">{addon.name}</h3>
                    <span className="text-lg text-blue-600">{addon.price}</span>
                  </div>
                  <p className="text-gray-600 text-sm">{addon.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="bg-gray-50 py-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl text-gray-900 text-center mb-12">Frequently Asked Questions</h2>
          
          <div className="space-y-8">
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
              <div key={index} className="space-y-3">
                <h3 className="text-lg text-gray-900">{faq.question}</h3>
                <p className="text-gray-600 pl-4">{faq.answer}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="max-w-4xl mx-auto text-center px-4 sm:px-6 lg:px-8">
        <h2 className="text-3xl text-gray-900 mb-4">
          Ready to Get Started?
        </h2>
        <p className="text-lg text-gray-600 mb-8 max-w-2xl mx-auto">
          Contact us for a free consultation. We'll help you choose the right package for your business needs.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Button 
            size="lg" 
            className="bg-blue-600 hover:bg-blue-700 text-white px-8"
            onClick={() => setCurrentPage?.('contact')}
          >
            Schedule a Call
          </Button>
          <Button 
            size="lg" 
            variant="outline" 
            className="border-gray-300 text-gray-700 hover:bg-gray-50"
            onClick={() => setCurrentPage?.('support')}
          >
            Ask a Question
          </Button>
        </div>
      </section>
    </div>
  );
}