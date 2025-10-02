import React from 'react';
import { Button } from './ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { ImageWithFallback } from './figma/ImageWithFallback';

interface HomePageProps {
  setCurrentPage?: (page: string) => void;
}

export function HomePage({ setCurrentPage }: HomePageProps) {
  const services = [
    {
      title: 'Ticketing System Setup',
      description: 'Professional branded support system to manage customer inquiries efficiently and professionally.',
      icon: '🎫',
      image: 'https://images.unsplash.com/photo-1703960525294-53f01e3546eb?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx0aWNrZXRpbmclMjBzeXN0ZW0lMjBzdXBwb3J0fGVufDF8fHx8MTc1ODQ3ODU2M3ww&ixlib=rb-4.1.0&q=80&w=1080'
    },
    {
      title: 'Chatbot Integration',
      description: 'Smart website bots that answer common questions and create support tickets automatically.',
      icon: '🤖',
      image: 'https://images.unsplash.com/photo-1682941664177-7920d0e59418?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjdXN0b21lciUyMHN1cHBvcnQlMjBjaGF0Ym90fGVufDF8fHx8MTc1ODQ3ODU2MHww&ixlib=rb-4.1.0&q=80&w=1080'
    },
    {
      title: 'Ongoing Support',
      description: 'Monthly inbox and ticket management to keep your customer support running smoothly.',
      icon: '🛠️',
      image: 'https://images.unsplash.com/photo-1646153389640-958d7ba1a864?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb2Rlcm4lMjBidXNpbmVzcyUyMHRlY2hub2xvZ3klMjBvZmZpY2V8ZW58MXx8fHwxNzU4NDc4NTU4fDA&ixlib=rb-4.1.0&q=80&w=1080'
    }
  ];

  return (
    <div className="space-y-16">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-blue-50 to-green-50 py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-8">
              <div className="space-y-4">
                <h1 className="text-4xl lg:text-5xl text-gray-900 leading-tight">
                  Smart Chatbots & Ticketing Systems for Small Businesses
                </h1>
                <p className="text-lg text-gray-600 max-w-lg">
                  Streamline your customer support with professional ticketing systems and intelligent chatbots. 
                  Built specifically for small businesses who want to provide excellent customer service.
                </p>
              </div>
              
              <div className="flex flex-col sm:flex-row gap-4">
                <Button 
                  size="lg" 
                  className="bg-blue-600 hover:bg-blue-700 text-white px-8"
                  onClick={() => setCurrentPage?.('pricing')}
                >
                  Get Started
                </Button>
                <Button 
                  size="lg" 
                  variant="outline" 
                  className="border-blue-600 text-blue-600 hover:bg-blue-50"
                  onClick={() => setCurrentPage?.('contact')}
                >
                  Contact Us
                </Button>
              </div>

              <div className="flex items-center space-x-8 pt-4">
                <div className="text-center">
                  <div className="text-2xl text-blue-600 mb-1">50+</div>
                  <div className="text-sm text-gray-600">Businesses Served</div>
                </div>
                <div className="text-center">
                  <div className="text-2xl text-green-600 mb-1">24/7</div>
                  <div className="text-sm text-gray-600">Support Available</div>
                </div>
                <div className="text-center">
                  <div className="text-2xl text-blue-600 mb-1">99%</div>
                  <div className="text-sm text-gray-600">Uptime</div>
                </div>
              </div>
            </div>

            <div className="lg:block">
              <ImageWithFallback
                src="https://images.unsplash.com/photo-1646153389640-958d7ba1a864?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb2Rlcm4lMjBidXNpbmVzcyUyMHRlY2hub2xvZ3klMjBvZmZpY2V8ZW58MXx8fHwxNzU4NDc4NTU4fDA&ixlib=rb-4.1.0&q=80&w=1080"
                alt="Modern business technology"
                className="w-full h-96 object-cover rounded-2xl shadow-xl"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center space-y-4 mb-16">
            <h2 className="text-3xl text-gray-900">Our Services</h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              We provide comprehensive customer support solutions tailored for small businesses. 
              No technical jargon, just results that work.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {services.map((service, index) => (
              <Card key={index} className="hover:shadow-lg transition-shadow border-0 bg-white shadow-md">
                <CardHeader className="text-center pb-4">
                  <div className="text-4xl mb-4">{service.icon}</div>
                  <CardTitle className="text-xl text-gray-900">{service.title}</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <ImageWithFallback
                    src={service.image}
                    alt={service.title}
                    className="w-full h-48 object-cover rounded-lg"
                  />
                  <CardDescription className="text-gray-600 leading-relaxed">
                    {service.description}
                  </CardDescription>
                </CardContent>
              </Card>
            ))}
          </div>

          <div className="text-center mt-12">
            <Button 
              size="lg" 
              className="bg-green-600 hover:bg-green-700 text-white px-8"
              onClick={() => setCurrentPage?.('services')}
            >
              Learn More About Our Services
            </Button>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="bg-gray-50 py-16">
        <div className="max-w-4xl mx-auto text-center px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl text-gray-900 mb-4">
            Ready to Improve Your Customer Support?
          </h2>
          <p className="text-lg text-gray-600 mb-8 max-w-2xl mx-auto">
            Join dozens of small businesses who have transformed their customer service with our professional solutions.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button 
              size="lg" 
              className="bg-blue-600 hover:bg-blue-700 text-white px-8"
              onClick={() => setCurrentPage?.('pricing')}
            >
              View Pricing
            </Button>
            <Button 
              size="lg" 
              variant="outline" 
              className="border-gray-300 text-gray-700 hover:bg-gray-50"
              onClick={() => setCurrentPage?.('contact')}
            >
              Schedule a Demo
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
}