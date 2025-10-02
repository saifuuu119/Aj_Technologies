import React, { useState } from 'react';
import { Button } from './ui/button';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { Textarea } from './ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';

export function SupportPage() {
  const [ticketForm, setTicketForm] = useState({
    name: '',
    email: '',
    subject: '',
    priority: '',
    description: ''
  });

  const [statusCheck, setStatusCheck] = useState('');
  const [expandedFaq, setExpandedFaq] = useState<number | null>(null);

  const handleTicketSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    // Create formatted ticket
    const ticket = `
SUPPORT TICKET SUBMISSION
========================
Name: ${ticketForm.name}
Email: ${ticketForm.email}
Subject: ${ticketForm.subject}
Priority: ${ticketForm.priority}
Description: ${ticketForm.description}
    `;
    
    // Create mailto link
    const subject = `Support Ticket: ${ticketForm.subject} [${ticketForm.priority.toUpperCase()}]`;
    const mailtoLink = `mailto:info@ajtechnologies.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(ticket)}`;
    
    // Open email client
    window.open(mailtoLink, '_blank');
    
    // Show success message
    alert('Opening your email client to send the support ticket to info@ajtechnologies.com. If it doesn\'t open automatically, please copy the details and email us directly.');
  };

  const handleStatusCheck = () => {
    if (statusCheck.trim()) {
      window.open('https://support.ajtechnologies.com', '_blank');
    }
  };

  const faqs = [
    {
      question: "How do I reset my password?",
      answer: "You can reset your password by clicking the 'Forgot Password' link on the login page. You'll receive an email with instructions to create a new password."
    },
    {
      question: "How do I add new team members?",
      answer: "Navigate to Settings > Team Management in your dashboard. Click 'Add Team Member' and enter their email address. They'll receive an invitation to join."
    },
    {
      question: "Can I customize the chatbot responses?",
      answer: "Yes! Go to Chatbot > Knowledge Base in your dashboard to add, edit, or remove automated responses. Changes take effect immediately."
    },
    {
      question: "How do I export my ticket data?",
      answer: "Visit Reports > Export Data in your dashboard. You can export tickets in CSV or PDF format with custom date ranges and filters."
    },
    {
      question: "What's included in the monthly support package?",
      answer: "Our monthly support includes daily inbox monitoring, professional responses, ticket prioritization, escalation management, and monthly performance reports."
    },
    {
      question: "How do I upgrade my plan?",
      answer: "Contact us through this support page or email info@ajtechnologies.com. We'll help you upgrade and migrate your data seamlessly."
    }
  ];

  return (
    <div className="min-h-screen py-16">
      {/* Header */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-20">
        <div className="text-center space-y-6">
          <h1 className="text-5xl md:text-6xl font-bold leading-tight">
            <span className="bg-gradient-to-r from-[#00d4ff] to-[#10b981] bg-clip-text text-transparent">
              Support
            </span>
            <br />
            <span className="text-white">Center</span>
          </h1>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto leading-relaxed">
            Get help with your ticketing system and chatbot. We're here to ensure your success.
          </p>
        </div>
      </section>

      {/* Quick Actions */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-20">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <Card className="glass-card border-0 text-center group hover:scale-105 hover:glow-blue transition-all duration-300">
            <CardContent className="p-8">
              <div className="w-16 h-16 bg-[#00d4ff]/20 text-[#00d4ff] rounded-full flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform duration-300">
                <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 4.5v15m7.5-7.5h-15" />
                </svg>
              </div>
              <h3 className="text-xl font-semibold text-white mb-2">Submit Ticket</h3>
              <p className="text-gray-300 mb-4">Report issues or request help</p>
              <Button 
                className="bg-[#00d4ff]/20 text-[#00d4ff] border border-[#00d4ff]/50 hover:bg-[#00d4ff]/30 rounded-xl transition-all duration-300"
                onClick={() => document.getElementById('ticket-form')?.scrollIntoView({ behavior: 'smooth' })}
              >
                Create Ticket
              </Button>
            </CardContent>
          </Card>

          <Card className="glass-card border-0 text-center group hover:scale-105 hover:glow-green transition-all duration-300">
            <CardContent className="p-8">
              <div className="w-16 h-16 bg-[#10b981]/20 text-[#10b981] rounded-full flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform duration-300">
                <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
              <h3 className="text-xl font-semibold text-white mb-2">Check Status</h3>
              <p className="text-gray-300 mb-4">Track your existing tickets</p>
              <Button 
                className="bg-[#10b981]/20 text-[#10b981] border border-[#10b981]/50 hover:bg-[#10b981]/30 rounded-xl transition-all duration-300"
                onClick={() => document.getElementById('status-check')?.scrollIntoView({ behavior: 'smooth' })}
              >
                Check Status
              </Button>
            </CardContent>
          </Card>

          <Card className="glass-card border-0 text-center group hover:scale-105 hover:glow-purple transition-all duration-300">
            <CardContent className="p-8">
              <div className="w-16 h-16 bg-[#8b5cf6]/20 text-[#8b5cf6] rounded-full flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform duration-300">
                <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M8.228 9c.549-1.165 2.03-2 3.772-2 2.21 0 4 1.343 4 3 0 1.4-1.278 2.575-3.006 2.907-.542.104-.994.54-.994 1.093m0 3h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
              <h3 className="text-xl font-semibold text-white mb-2">Browse FAQs</h3>
              <p className="text-gray-300 mb-4">Find quick answers</p>
              <Button 
                className="bg-[#8b5cf6]/20 text-[#8b5cf6] border border-[#8b5cf6]/50 hover:bg-[#8b5cf6]/30 rounded-xl transition-all duration-300"
                onClick={() => document.getElementById('faqs')?.scrollIntoView({ behavior: 'smooth' })}
              >
                View FAQs
              </Button>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* Ticket Submission Form */}
      <section id="ticket-form" className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 mb-20">
        <Card className="glass-card border-0 overflow-hidden">
          <CardHeader className="bg-gradient-to-r from-[#00d4ff]/10 to-[#10b981]/10 border-b border-white/10">
            <CardTitle className="text-2xl text-white text-center">Submit a Support Ticket</CardTitle>
            <p className="text-gray-300 text-center">Describe your issue and we'll get back to you quickly</p>
          </CardHeader>
          
          <CardContent className="p-8">
            <form onSubmit={handleTicketSubmit} className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <Label htmlFor="name" className="text-white">Your Name *</Label>
                  <Input
                    id="name"
                    value={ticketForm.name}
                    onChange={(e) => setTicketForm({...ticketForm, name: e.target.value})}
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
                    value={ticketForm.email}
                    onChange={(e) => setTicketForm({...ticketForm, email: e.target.value})}
                    placeholder="your@email.com"
                    className="glass border-white/20 text-white placeholder:text-gray-400 focus:border-[#00d4ff] focus:ring-[#00d4ff] transition-all duration-300"
                    required
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <Label htmlFor="subject" className="text-white">Subject *</Label>
                  <Input
                    id="subject"
                    value={ticketForm.subject}
                    onChange={(e) => setTicketForm({...ticketForm, subject: e.target.value})}
                    placeholder="Brief description of the issue"
                    className="glass border-white/20 text-white placeholder:text-gray-400 focus:border-[#00d4ff] focus:ring-[#00d4ff] transition-all duration-300"
                    required
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="priority" className="text-white">Priority *</Label>
                  <Select onValueChange={(value) => setTicketForm({...ticketForm, priority: value})}>
                    <SelectTrigger className="glass border-white/20 text-white focus:border-[#00d4ff] focus:ring-[#00d4ff] transition-all duration-300">
                      <SelectValue placeholder="Select priority level" />
                    </SelectTrigger>
                    <SelectContent className="bg-black/90 border-white/20 backdrop-blur-xl">
                      <SelectItem value="low" className="text-white hover:bg-white/10">Low - General question</SelectItem>
                      <SelectItem value="medium" className="text-white hover:bg-white/10">Medium - Feature request</SelectItem>
                      <SelectItem value="high" className="text-white hover:bg-white/10">High - System issue</SelectItem>
                      <SelectItem value="urgent" className="text-white hover:bg-white/10">Urgent - Service down</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="description" className="text-white">Description *</Label>
                <Textarea
                  id="description"
                  value={ticketForm.description}
                  onChange={(e) => setTicketForm({...ticketForm, description: e.target.value})}
                  placeholder="Please provide detailed information about your issue..."
                  rows={6}
                  className="glass border-white/20 text-white placeholder:text-gray-400 focus:border-[#00d4ff] focus:ring-[#00d4ff] transition-all duration-300"
                  required
                />
              </div>

              <div className="flex justify-center">
                <Button 
                  type="submit" 
                  size="lg" 
                  className="px-8 py-4 bg-gradient-to-r from-[#00d4ff] to-[#10b981] text-black font-semibold rounded-xl hover:shadow-2xl hover:shadow-[#00d4ff]/25 transform hover:scale-105 transition-all duration-300"
                >
                  Submit Ticket
                  <svg className="w-5 h-5 ml-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8" />
                  </svg>
                </Button>
              </div>
            </form>
          </CardContent>
        </Card>
      </section>

      {/* Status Check */}
      <section id="status-check" className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 mb-20">
        <Card className="glass-card border-0">
          <CardHeader className="text-center">
            <CardTitle className="text-2xl text-white">Check Ticket Status</CardTitle>
            <p className="text-gray-300">Enter your ticket number to view its current status</p>
          </CardHeader>
          
          <CardContent className="p-8">
            <div className="flex gap-4 max-w-md mx-auto">
              <Input
                value={statusCheck}
                onChange={(e) => setStatusCheck(e.target.value)}
                placeholder="Enter ticket number (e.g., #12345)"
                className="glass border-white/20 text-white placeholder:text-gray-400 focus:border-[#10b981] focus:ring-[#10b981] transition-all duration-300"
              />
              <Button 
                onClick={handleStatusCheck}
                className="bg-[#10b981]/20 text-[#10b981] border border-[#10b981]/50 hover:bg-[#10b981]/30 rounded-xl transition-all duration-300 shrink-0"
              >
                Check Status
              </Button>
            </div>
            <p className="text-gray-400 text-sm text-center mt-4">
              This will redirect you to our support portal at support.ajtechnologies.com
            </p>
          </CardContent>
        </Card>
      </section>

      {/* FAQs */}
      <section id="faqs" className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 mb-20">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold text-white mb-4">Frequently Asked Questions</h2>
          <p className="text-xl text-gray-300">Quick answers to common questions</p>
        </div>

        <div className="space-y-4">
          {faqs.map((faq, index) => (
            <Card key={index} className="glass-card border-0 overflow-hidden transition-all duration-300 hover:glow-blue">
              <CardContent className="p-0">
                <button
                  onClick={() => setExpandedFaq(expandedFaq === index ? null : index)}
                  className="w-full p-6 text-left flex justify-between items-center hover:bg-white/5 transition-colors duration-300"
                >
                  <h3 className="text-lg font-semibold text-white">{faq.question}</h3>
                  <svg 
                    className={`w-5 h-5 text-[#00d4ff] transition-transform duration-300 ${
                      expandedFaq === index ? 'rotate-180' : ''
                    }`} 
                    fill="none" 
                    stroke="currentColor" 
                    viewBox="0 0 24 24"
                  >
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                  </svg>
                </button>
                {expandedFaq === index && (
                  <div className="px-6 pb-6 border-t border-white/10">
                    <p className="text-gray-300 mt-4">{faq.answer}</p>
                  </div>
                )}
              </CardContent>
            </Card>
          ))}
        </div>
      </section>

      {/* Live Chat Widget Placeholder */}
      <div className="fixed bottom-6 right-6 z-50">
        <div className="glass-card p-4 rounded-full animate-float cursor-pointer group hover:scale-110 transition-all duration-300 glow-green">
          <div className="w-12 h-12 bg-gradient-to-r from-[#00d4ff] to-[#10b981] rounded-full flex items-center justify-center">
            <svg className="w-6 h-6 text-black" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
            </svg>
          </div>
          <div className="absolute -top-2 -right-2 w-4 h-4 bg-[#10b981] rounded-full animate-ping"></div>
        </div>
        <div className="absolute bottom-16 right-0 glass-card p-3 rounded-lg opacity-0 group-hover:opacity-100 transition-opacity duration-300 whitespace-nowrap">
          <p className="text-white text-sm">Live Chat Available</p>
        </div>
      </div>
    </div>
  );
}