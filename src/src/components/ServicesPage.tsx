import React from 'react';
import { Button } from './ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Badge } from './ui/badge';
import { ImageWithFallback } from './figma/ImageWithFallback';

interface ServicesPageProps {
  setCurrentPage?: (page: string) => void;
}

export function ServicesPage({ setCurrentPage }: ServicesPageProps) {
  const services = [
    {
      title: 'Ticketing System Setup',
      description: 'Get a professionally branded support system that makes your business look established and trustworthy. We set up everything for you - no technical knowledge required.',
      features: [
        'Custom branded interface with your logo and colors',
        'Automated ticket routing and prioritization', 
        'Customer portal for tracking ticket status',
        'Email notifications for you and your customers',
        'Reporting and analytics dashboard',
        'Mobile-responsive design'
      ],
      icon: '🎫',
      image: 'https://images.unsplash.com/photo-1703960525294-53f01e3546eb?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx0aWNrZXRpbmclMjBzeXN0ZW0lMjBzdXBwb3J0fGVufDF8fHx8MTc1ODQ3ODU2M3ww&ixlib=rb-4.1.0&q=80&w=1080',
      popular: false
    },
    {
      title: 'Chatbot Setup',
      description: 'Smart website bots that work 24/7 to answer your customers\' most common questions and automatically create support tickets when needed. Reduce your workload while improving response times.',
      features: [
        'AI-powered responses to common questions',
        'Automatic ticket creation for complex issues',
        'Seamless handoff to human support',
        'Customizable conversation flows',
        'Integration with your existing website',
        'Analytics on customer interactions'
      ],
      icon: '🤖',
      image: 'https://images.unsplash.com/photo-1682941664177-7920d0e59418?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjdXN0b21lciUyMHN1cHBvcnQlMjBjaGF0Ym90fGVufDF8fHx8MTc1ODQ3ODU2MHww&ixlib=rb-4.1.0&q=80&w=1080',
      popular: true
    },
    {
      title: 'Support Package',
      description: 'Let us handle your customer support so you can focus on growing your business. We manage your inbox, respond to tickets, and escalate important issues to you.',
      features: [
        'Daily inbox monitoring and management',
        'Professional responses to customer inquiries',
        'Ticket prioritization and escalation',
        'Monthly reporting on support metrics',
        'Knowledge base maintenance and updates',
        'Dedicated support manager assigned to your account'
      ],
      icon: '🛠️',
      image: 'https://images.unsplash.com/photo-1646153389640-958d7ba1a864?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb2Rlcm4lMjBidXNpbmVzcyUyMHRlY2hub2xvZ3klMjBvZmZpY2V8ZW58MXx8fHwxNzU4NDc4NTU4fDA&ixlib=rb-4.1.0&q=80&w=1080',
      popular: false
    }
  ];

  return (
    <div className="space-y-16 py-16">
      {/* Header Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center space-y-4 mb-16">
          <h1 className="text-4xl text-gray-900">Our Services</h1>
          <p className="text-lg text-gray-600 max-w-3xl mx-auto">
            We specialize in customer support solutions for small businesses. 
            Our services are designed to be simple, effective, and affordable - no complex technical setup required.
          </p>
        </div>

        {/* Services Grid */}
        <div className="space-y-12">
          {services.map((service, index) => (
            <Card key={index} className="overflow-hidden border-0 shadow-lg">
              <div className={`grid grid-cols-1 lg:grid-cols-2 gap-0 ${index % 2 === 1 ? 'lg:grid-cols-2' : ''}`}>
                {/* Content */}
                <div className={`p-8 lg:p-12 ${index % 2 === 1 ? 'lg:order-2' : ''}`}>
                  <CardHeader className="p-0 mb-6">
                    <div className="flex items-center gap-4 mb-4">
                      <div className="text-4xl">{service.icon}</div>
                      {service.popular && (
                        <Badge className="bg-green-100 text-green-800 border-green-200">
                          Most Popular
                        </Badge>
                      )}
                    </div>
                    <CardTitle className="text-2xl text-gray-900 mb-4">
                      {service.title}
                    </CardTitle>
                    <CardDescription className="text-gray-600 text-lg leading-relaxed">
                      {service.description}
                    </CardDescription>
                  </CardHeader>

                  <CardContent className="p-0">
                    <div className="space-y-4 mb-8">
                      <h3 className="text-lg text-gray-900">What's Included:</h3>
                      <ul className="space-y-3">
                        {service.features.map((feature, featureIndex) => (
                          <li key={featureIndex} className="flex items-start gap-3">
                            <div className="w-2 h-2 bg-blue-600 rounded-full mt-2 flex-shrink-0"></div>
                            <span className="text-gray-700">{feature}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <Button 
                      className="bg-blue-600 hover:bg-blue-700 text-white"
                      onClick={() => setCurrentPage?.('contact')}
                    >
                      Get Started with {service.title}
                    </Button>
                  </CardContent>
                </div>

                {/* Image */}
                <div className={`${index % 2 === 1 ? 'lg:order-1' : ''}`}>
                  <ImageWithFallback
                    src={service.image}
                    alt={service.title}
                    className="w-full h-full min-h-[300px] lg:min-h-[500px] object-cover"
                  />
                </div>
              </div>
            </Card>
          ))}
        </div>
      </section>

      {/* CTA Section */}
      <section className="bg-gradient-to-br from-blue-600 to-green-600 py-16">
        <div className="max-w-4xl mx-auto text-center px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl text-white mb-4">
            Ready to Transform Your Customer Support?
          </h2>
          <p className="text-lg text-blue-100 mb-8 max-w-2xl mx-auto">
            Book a free demo to see how our solutions can work for your business. 
            No commitment required - just a friendly conversation about your needs.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button 
              size="lg" 
              className="bg-white text-blue-600 hover:bg-gray-50 px-8"
              onClick={() => setCurrentPage?.('contact')}
            >
              Request a Demo
            </Button>
            <Button 
              size="lg" 
              variant="outline" 
              className="border-white text-white hover:bg-white/10"
              onClick={() => setCurrentPage?.('pricing')}
            >
              View Pricing
            </Button>
          </div>
        </div>
      </section>

      {/* Process Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center space-y-4 mb-12">
          <h2 className="text-3xl text-gray-900">How It Works</h2>
          <p className="text-lg text-gray-600">
            Simple, straightforward process to get you up and running quickly
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {[
            {
              step: '1',
              title: 'Consultation Call',
              description: 'We discuss your business needs and current support challenges in a 30-minute call.'
            },
            {
              step: '2',
              title: 'Custom Setup',
              description: 'We build and configure your ticketing system and/or chatbot based on your requirements.'
            },
            {
              step: '3',
              title: 'Go Live',
              description: 'We launch your new support system and provide training so you can start helping customers immediately.'
            }
          ].map((step, index) => (
            <div key={index} className="text-center space-y-4">
              <div className="w-12 h-12 bg-gradient-to-r from-blue-600 to-green-500 rounded-full flex items-center justify-center text-white text-xl mx-auto">
                {step.step}
              </div>
              <h3 className="text-xl text-gray-900">{step.title}</h3>
              <p className="text-gray-600">{step.description}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}