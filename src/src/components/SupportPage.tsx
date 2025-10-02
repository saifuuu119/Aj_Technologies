import React, { useState } from 'react';
import { Button } from './ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { Textarea } from './ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { Badge } from './ui/badge';

export function SupportPage() {
  const [ticketForm, setTicketForm] = useState({
    name: '',
    email: '',
    subject: '',
    priority: '',
    description: ''
  });

  const faqs = [
    {
      question: "How long does it take to set up my ticketing system?",
      answer: "Standard setup takes 7-10 business days. Priority setup (available for £150 extra) takes 3 business days.",
      category: "Setup & Implementation",
      link: "https://support.ajtechnologies.com/kb/setup-timeline"
    },
    {
      question: "Can I customize the look and feel of my support portal?",
      answer: "Yes! We customize the portal with your logo, colors, and branding to match your business identity.",
      category: "Customization", 
      link: "https://support.ajtechnologies.com/kb/customization-options"
    },
    {
      question: "What happens if my chatbot can't answer a customer's question?",
      answer: "The chatbot automatically creates a support ticket and notifies you, ensuring no customer inquiry goes unanswered.",
      category: "Chatbot Features",
      link: "https://support.ajtechnologies.com/kb/chatbot-escalation"
    },
    {
      question: "Do you provide training for my team?",
      answer: "Yes, all packages include training sessions to ensure you and your team know how to use the system effectively.",
      category: "Training & Support",
      link: "https://support.ajtechnologies.com/kb/training-included"
    },
    {
      question: "Can I integrate the system with my existing website?",
      answer: "Absolutely! We integrate seamlessly with most websites, including WordPress, Shopify, Wix, and custom sites.",
      category: "Integration",
      link: "https://support.ajtechnologies.com/kb/website-integration"
    }
  ];

  const handleTicketSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // In a real implementation, this would submit to Zoho or your ticketing system
    alert('Ticket submitted successfully! We\'ll get back to you within 24 hours.');
  };

  return (
    <div className="space-y-16 py-16">
      {/* Header */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center space-y-4 mb-16">
          <h1 className="text-4xl text-gray-900">Support Center</h1>
          <p className="text-lg text-gray-600 max-w-3xl mx-auto">
            Need help? We're here to support you. Submit a ticket, check your existing requests, 
            or browse our frequently asked questions.
          </p>
        </div>
      </section>

      {/* Ticket Form Section */}
      <section className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <Card className="shadow-lg border-0">
          <CardHeader className="text-center bg-gradient-to-r from-blue-50 to-green-50">
            <CardTitle className="text-2xl text-gray-900 mb-2">Need Help? Submit a Ticket</CardTitle>
            <CardDescription className="text-gray-600">
              Tell us about your issue and we'll get back to you within 24 hours
            </CardDescription>
          </CardHeader>
          
          <CardContent className="p-8">
            <form onSubmit={handleTicketSubmit} className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <Label htmlFor="name">Your Name</Label>
                  <Input
                    id="name"
                    value={ticketForm.name}
                    onChange={(e) => setTicketForm({...ticketForm, name: e.target.value})}
                    placeholder="Enter your full name"
                    required
                  />
                </div>
                
                <div className="space-y-2">
                  <Label htmlFor="email">Email Address</Label>
                  <Input
                    id="email"
                    type="email"
                    value={ticketForm.email}
                    onChange={(e) => setTicketForm({...ticketForm, email: e.target.value})}
                    placeholder="your@email.com"
                    required
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <Label htmlFor="subject">Subject</Label>
                  <Input
                    id="subject"
                    value={ticketForm.subject}
                    onChange={(e) => setTicketForm({...ticketForm, subject: e.target.value})}
                    placeholder="Brief description of your issue"
                    required
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="priority">Priority Level</Label>
                  <Select onValueChange={(value) => setTicketForm({...ticketForm, priority: value})}>
                    <SelectTrigger>
                      <SelectValue placeholder="Select priority" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="low">Low - General question</SelectItem>
                      <SelectItem value="medium">Medium - System not working properly</SelectItem>
                      <SelectItem value="high">High - System completely down</SelectItem>
                      <SelectItem value="urgent">Urgent - Business critical</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="description">Description</Label>
                <Textarea
                  id="description"
                  value={ticketForm.description}
                  onChange={(e) => setTicketForm({...ticketForm, description: e.target.value})}
                  placeholder="Please provide as much detail as possible about your issue..."
                  rows={6}
                  required
                />
              </div>

              <div className="flex justify-center">
                <Button type="submit" size="lg" className="bg-blue-600 hover:bg-blue-700 text-white px-8">
                  Submit Ticket
                </Button>
              </div>
            </form>

            <div className="mt-8 p-4 bg-blue-50 rounded-lg text-center">
              <p className="text-sm text-blue-800">
                💡 <strong>Tip:</strong> For faster resolution, include screenshots or error messages if applicable.
              </p>
            </div>
          </CardContent>
        </Card>
      </section>

      {/* Check Ticket Status */}
      <section className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <Card className="shadow-lg border-0 bg-gradient-to-r from-green-50 to-blue-50">
          <CardContent className="p-8 text-center">
            <h2 className="text-2xl text-gray-900 mb-4">Check My Ticket Status</h2>
            <p className="text-gray-600 mb-6">
              Already submitted a ticket? Track your request and see updates from our support team.
            </p>
            <Button 
              size="lg" 
              className="bg-green-600 hover:bg-green-700 text-white px-8"
              onClick={() => {
                alert('This would take you to your help center at support.ajtechnologies.com to check ticket status.');
              }}
            >
              Go to Help Center
            </Button>
            <p className="text-sm text-gray-500 mt-3">
              You'll need your ticket number or email address to check status
            </p>
          </CardContent>
        </Card>
      </section>

      {/* FAQs Section */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center space-y-4 mb-12">
          <h2 className="text-3xl text-gray-900">Frequently Asked Questions</h2>
          <p className="text-lg text-gray-600">
            Quick answers to common questions. For detailed guides, visit our knowledge base.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {faqs.map((faq, index) => (
            <Card key={index} className="shadow-md border-0 hover:shadow-lg transition-shadow">
              <CardHeader className="pb-4">
                <div className="flex items-start justify-between gap-4">
                  <CardTitle className="text-lg text-gray-900 leading-tight">
                    {faq.question}
                  </CardTitle>
                  <Badge variant="secondary" className="text-xs">
                    {faq.category}
                  </Badge>
                </div>
              </CardHeader>
              
              <CardContent className="space-y-4">
                <CardDescription className="text-gray-600 leading-relaxed">
                  {faq.answer}
                </CardDescription>
                
                <Button 
                  variant="outline" 
                  size="sm"
                  onClick={() => {
                    // Since this is a demo, we'll just show an alert
                    // In production, this would link to your actual knowledge base
                    alert('This would take you to the full guide in your knowledge base.');
                  }}
                  className="text-blue-600 border-blue-200 hover:bg-blue-50"
                >
                  View Full Guide →
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="text-center mt-12">
          <Button 
            variant="outline" 
            size="lg"
            onClick={() => {
              alert('This would take you to your complete knowledge base with all articles.');
            }}
            className="border-gray-300 text-gray-700 hover:bg-gray-50"
          >
            Browse All Knowledge Base Articles
          </Button>
        </div>
      </section>

      {/* Live Chat Section */}
      <section className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <Card className="shadow-lg border-2 border-green-200 bg-gradient-to-r from-green-50 to-emerald-50">
          <CardContent className="p-8 text-center">
            <div className="space-y-4">
              <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto">
                <svg className="w-8 h-8 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
                </svg>
              </div>
              
              <h2 className="text-2xl text-gray-900">Need Immediate Help?</h2>
              <p className="text-gray-600 max-w-lg mx-auto">
                Our AI-powered chat assistant is available 24/7 to help with common questions and can connect you with a human when needed.
              </p>
              
              <div className="flex items-center justify-center gap-2">
                <div className="w-3 h-3 bg-green-500 rounded-full animate-pulse"></div>
                <span className="text-sm text-gray-600">Live Chat Available</span>
              </div>
              
              <Button 
                size="lg" 
                className="bg-green-600 hover:bg-green-700 text-white px-8"
                onClick={() => {
                  alert('Live chat would open here. In production, this would connect to your Zia chatbot or live chat system.');
                }}
              >
                Start Live Chat
              </Button>
              
              <p className="text-xs text-gray-500">
                Average response time: Under 2 minutes
              </p>
            </div>
          </CardContent>
        </Card>
      </section>

      {/* Contact Options */}
      <section className="bg-gray-50 py-16">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl text-gray-900 text-center mb-12">Other Ways to Get Support</h2>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center space-y-4">
              <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center mx-auto">
                <svg className="w-6 h-6 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 4.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                </svg>
              </div>
              <h3 className="text-lg text-gray-900">Email Support</h3>
              <p className="text-gray-600">info@ajtechnologies.com</p>
              <p className="text-sm text-gray-500">Response within 24 hours</p>
            </div>

            <div className="text-center space-y-4">
              <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center mx-auto">
                <svg className="w-6 h-6 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
              <h3 className="text-lg text-gray-900">Support Hours</h3>
              <p className="text-gray-600">Monday - Friday</p>
              <p className="text-sm text-gray-500">9:00 AM - 6:00 PM GMT</p>
            </div>

            <div className="text-center space-y-4">
              <div className="w-12 h-12 bg-purple-100 rounded-full flex items-center justify-center mx-auto">
                <svg className="w-6 h-6 text-purple-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8.228 9c.549-1.165 2.03-2 3.772-2 2.21 0 4 1.343 4 3 0 1.4-1.278 2.575-3.006 2.907-.542.104-.994.54-.994 1.093m0 3h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
              <h3 className="text-lg text-gray-900">Emergency Support</h3>
              <p className="text-gray-600">For business-critical issues</p>
              <p className="text-sm text-gray-500">Available for Support package customers</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}