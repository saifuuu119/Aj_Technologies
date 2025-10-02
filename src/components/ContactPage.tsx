import React, { useState } from 'react';
import { Button } from './ui/button';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { Textarea } from './ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';

export function ContactPage() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    company: '',
    phone: '',
    inquiry: '',
    message: ''
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    // Create formatted message
    const message = `
Name: ${formData.name}
Email: ${formData.email}
Company: ${formData.company}
Phone: ${formData.phone}
Inquiry Type: ${formData.inquiry}
Message: ${formData.message}
    `;
    
    // Create mailto link
    const subject = `Contact Form: ${formData.inquiry} - ${formData.name}`;
    const mailtoLink = `mailto:info@ajtechnologies.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(message)}`;
    
    // Open email client
    window.open(mailtoLink, '_blank');
    
    // Show success message
    alert('Opening your email client to send the message to info@ajtechnologies.com. If it doesn\'t open automatically, please copy the details and email us directly.');
  };

  const contactMethods = [
    {
      icon: (
        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 4.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
        </svg>
      ),
      title: 'Email Us',
      description: 'Send us a message anytime',
      contact: 'info@ajtechnologies.com',
      response: 'Response within 24 hours',
      color: 'blue'
    },
    {
      icon: (
        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
        </svg>
      ),
      title: 'Call Us',
      description: 'Speak to our team directly',
      contact: '+44 20 1234 5678',
      response: 'Mon-Fri 9AM-6PM GMT',
      color: 'green'
    },
    {
      icon: (
        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
        </svg>
      ),
      title: 'Live Chat',
      description: 'Get instant answers',
      contact: 'Available on website',
      response: 'Average response: 2 mins',
      color: 'purple'
    }
  ];

  return (
    <div className="min-h-screen py-16">
      {/* Header */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-20">
        <div className="text-center space-y-6">
          <h1 className="text-5xl md:text-6xl font-bold leading-tight">
            <span className="bg-gradient-to-r from-[#00d4ff] to-[#10b981] bg-clip-text text-transparent">
              Get in Touch
            </span>
          </h1>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto leading-relaxed">
            Ready to transform your customer support? Have questions about our services? 
            We'd love to hear from you and discuss how we can help your business.
          </p>
        </div>
      </section>

      {/* Contact Methods */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 mb-20">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {contactMethods.map((method, index) => (
            <Card key={index} className={`glass-card border-0 text-center group hover:scale-105 transition-all duration-300 ${
              method.color === 'blue' ? 'hover:glow-blue' :
              method.color === 'green' ? 'hover:glow-green' : 'hover:glow-purple'
            }`}>
              <CardContent className="p-8">
                <div className={`w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform duration-300 ${
                  method.color === 'blue' ? 'bg-[#00d4ff]/20 text-[#00d4ff]' :
                  method.color === 'green' ? 'bg-[#10b981]/20 text-[#10b981]' : 'bg-[#8b5cf6]/20 text-[#8b5cf6]'
                }`}>
                  {method.icon}
                </div>
                <h3 className="text-xl font-semibold text-white mb-2">{method.title}</h3>
                <p className="text-gray-300 mb-3">{method.description}</p>
                <p className={`mb-2 font-semibold ${
                  method.color === 'blue' ? 'text-[#00d4ff]' :
                  method.color === 'green' ? 'text-[#10b981]' : 'text-[#8b5cf6]'
                }`}>
                  {method.contact}
                </p>
                <p className="text-sm text-gray-400">{method.response}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>

      {/* Main Content - Split Layout */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-20">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Contact Form */}
          <div>
            <Card className="glass-card border-0 h-full">
              <CardHeader className="bg-gradient-to-r from-[#00d4ff]/10 to-[#10b981]/10 border-b border-white/10">
                <CardTitle className="text-2xl text-white">Send Us a Message</CardTitle>
                <p className="text-gray-300">
                  Fill out the form below and we'll get back to you within 24 hours
                </p>
              </CardHeader>
              
              <CardContent className="p-8">
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <Label htmlFor="name" className="text-white">Your Name *</Label>
                      <Input
                        id="name"
                        value={formData.name}
                        onChange={(e) => setFormData({...formData, name: e.target.value})}
                        placeholder="Enter your full name"
                        className="glass border-white/20 text-white placeholder:text-gray-400 focus:border-[#00d4ff] focus:ring-[#00d4ff] transition-all duration-300"
                        required
                      />
                    </div>
                    
                    <div className="space-y-2">
                      <Label htmlFor="email" className="text-white">Email Address *</Label>
                      <Input
                        id="email"
                        type="email"
                        value={formData.email}
                        onChange={(e) => setFormData({...formData, email: e.target.value})}
                        placeholder="your@email.com"
                        className="glass border-white/20 text-white placeholder:text-gray-400 focus:border-[#00d4ff] focus:ring-[#00d4ff] transition-all duration-300"
                        required
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <Label htmlFor="company" className="text-white">Company Name</Label>
                      <Input
                        id="company"
                        value={formData.company}
                        onChange={(e) => setFormData({...formData, company: e.target.value})}
                        placeholder="Your business name"
                        className="glass border-white/20 text-white placeholder:text-gray-400 focus:border-[#00d4ff] focus:ring-[#00d4ff] transition-all duration-300"
                      />
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="phone" className="text-white">Phone Number</Label>
                      <Input
                        id="phone"
                        value={formData.phone}
                        onChange={(e) => setFormData({...formData, phone: e.target.value})}
                        placeholder="+44 20 1234 5678"
                        className="glass border-white/20 text-white placeholder:text-gray-400 focus:border-[#00d4ff] focus:ring-[#00d4ff] transition-all duration-300"
                      />
                    </div>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="inquiry" className="text-white">What can we help you with? *</Label>
                    <Select onValueChange={(value) => setFormData({...formData, inquiry: value})}>
                      <SelectTrigger className="glass border-white/20 text-white focus:border-[#00d4ff] focus:ring-[#00d4ff] transition-all duration-300">
                        <SelectValue placeholder="Select inquiry type" />
                      </SelectTrigger>
                      <SelectContent className="bg-black/90 border-white/20 backdrop-blur-xl">
                        <SelectItem value="pricing" className="text-white hover:bg-white/10">Pricing & Packages</SelectItem>
                        <SelectItem value="demo" className="text-white hover:bg-white/10">Request a Demo</SelectItem>
                        <SelectItem value="technical" className="text-white hover:bg-white/10">Technical Questions</SelectItem>
                        <SelectItem value="support" className="text-white hover:bg-white/10">Existing Customer Support</SelectItem>
                        <SelectItem value="partnership" className="text-white hover:bg-white/10">Partnership Opportunities</SelectItem>
                        <SelectItem value="other" className="text-white hover:bg-white/10">Other</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="message" className="text-white">Message *</Label>
                    <Textarea
                      id="message"
                      value={formData.message}
                      onChange={(e) => setFormData({...formData, message: e.target.value})}
                      placeholder="Tell us about your business and how we can help..."
                      rows={6}
                      className="glass border-white/20 text-white placeholder:text-gray-400 focus:border-[#00d4ff] focus:ring-[#00d4ff] transition-all duration-300"
                      required
                    />
                  </div>

                  <div className="glass-card p-4 border-[#00d4ff]/20">
                    <h4 className="text-sm text-[#00d4ff] mb-2 font-semibold">To help us provide the best service, please include:</h4>
                    <ul className="text-sm text-gray-300 space-y-1">
                      <li>• Your current customer support challenges</li>
                      <li>• Approximate number of customer inquiries per month</li>
                      <li>• Your preferred timeline for implementation</li>
                      <li>• Any specific requirements or integrations needed</li>
                    </ul>
                  </div>

                  <div className="flex justify-center">
                    <Button 
                      type="submit" 
                      size="lg" 
                      className="px-8 py-4 bg-gradient-to-r from-[#00d4ff] to-[#10b981] text-black font-semibold rounded-xl hover:shadow-2xl hover:shadow-[#00d4ff]/25 transform hover:scale-105 transition-all duration-300"
                    >
                      Send Message
                      <svg className="w-5 h-5 ml-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8" />
                      </svg>
                    </Button>
                  </div>
                </form>
              </CardContent>
            </Card>
          </div>

          {/* Digital Map & Info */}
          <div className="space-y-8">
            {/* Digital Map */}
            <Card className="glass-card border-0 h-80 relative overflow-hidden group">
              <div className="absolute inset-0 bg-gradient-to-br from-[#00d4ff]/10 to-[#10b981]/10"></div>
              
              {/* Digital grid pattern */}
              <div className="absolute inset-0 opacity-20">
                <div className="grid grid-cols-8 h-full">
                  {Array.from({length: 64}).map((_, i) => (
                    <div key={i} className="border border-[#00d4ff]/30"></div>
                  ))}
                </div>
              </div>
              
              {/* Animated location marker */}
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="relative">
                  <div className="w-4 h-4 bg-[#00d4ff] rounded-full animate-ping"></div>
                  <div className="absolute top-0 left-0 w-4 h-4 bg-[#10b981] rounded-full animate-pulse"></div>
                </div>
              </div>
              
              {/* Location info overlay */}
              <div className="absolute bottom-4 left-4 right-4">
                <div className="glass-card p-4 text-center">
                  <div className="flex items-center justify-center space-x-2 mb-2">
                    <svg className="w-5 h-5 text-[#00d4ff]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                    </svg>
                    <h3 className="text-lg font-semibold text-white">Southampton, UK</h3>
                  </div>
                  <p className="text-gray-300 text-sm">Serving businesses across the UK</p>
                </div>
              </div>
            </Card>

            {/* Business Info */}
            <Card className="glass-card border-0">
              <CardContent className="p-8">
                <h3 className="text-2xl font-bold text-white mb-6">Our Office</h3>
                
                <div className="space-y-6">
                  <div className="flex items-start space-x-4">
                    <div className="w-6 h-6 bg-[#00d4ff]/20 text-[#00d4ff] rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                      </svg>
                    </div>
                    <div>
                      <h4 className="text-white font-semibold mb-1">Address</h4>
                      <p className="text-gray-300">
                        A.J Technologies Ltd<br />
                        Southampton, United Kingdom
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start space-x-4">
                    <div className="w-6 h-6 bg-[#10b981]/20 text-[#10b981] rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                      </svg>
                    </div>
                    <div>
                      <h4 className="text-white font-semibold mb-1">Business Hours</h4>
                      <p className="text-gray-300">
                        Monday - Friday: 9:00 AM - 6:00 PM GMT<br />
                        Weekend: Emergency support only
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start space-x-4">
                    <div className="w-6 h-6 bg-[#8b5cf6]/20 text-[#8b5cf6] rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 12a9 9 0 01-9 9m9-9a9 9 0 00-9-9m9 9H3m9 9v-9m0-9v9" />
                      </svg>
                    </div>
                    <div>
                      <h4 className="text-white font-semibold mb-1">Service Area</h4>
                      <p className="text-gray-300">
                        United Kingdom & Ireland<br />
                        Remote support worldwide
                      </p>
                    </div>
                  </div>
                </div>

                <div className="mt-8 glass-card p-4 border-[#10b981]/20">
                  <p className="text-sm text-gray-300">
                    <span className="text-[#10b981] font-semibold">🚀 Quick Response Guarantee:</span> We respond to all inquiries within 24 hours, 
                    and most get a reply within just a few hours during business days.
                  </p>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="max-w-4xl mx-auto text-center px-4 sm:px-6 lg:px-8">
        <div className="glass-card p-12 relative overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-r from-[#00d4ff]/10 to-[#10b981]/10"></div>
          <div className="relative z-10">
            <h2 className="text-4xl font-bold text-white mb-6">Ready to Get Started?</h2>
            <p className="text-xl text-gray-300 mb-8 max-w-2xl mx-auto">
              Don't let poor customer support hold your business back. 
              Let's discuss how our solutions can help you provide exceptional service.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button 
                size="lg" 
                className="px-8 py-4 bg-gradient-to-r from-[#00d4ff] to-[#10b981] text-black font-semibold rounded-xl hover:shadow-2xl hover:shadow-[#00d4ff]/25 transform hover:scale-105 transition-all duration-300"
              >
                Schedule a Free Call
              </Button>
              <Button 
                variant="outline" 
                size="lg"
                className="px-8 py-4 border-[#00d4ff]/50 text-[#00d4ff] hover:bg-[#00d4ff]/10 rounded-xl transition-all duration-300"
              >
                View Our Packages
              </Button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}