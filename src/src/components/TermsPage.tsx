import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';

export function TermsPage() {
  return (
    <div className="min-h-screen py-16">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-4xl md:text-5xl font-bold text-white mb-6">
            <span className="bg-gradient-to-r from-[#00d4ff] to-[#10b981] bg-clip-text text-transparent">
              Terms of Service
            </span>
          </h1>
          <p className="text-xl text-gray-300">
            Terms and conditions for using our services
          </p>
          <p className="text-sm text-gray-400 mt-4">
            Last updated: December 2024
          </p>
        </div>

        {/* Content */}
        <div className="space-y-8">
          <Card className="glass-card border-0">
            <CardHeader>
              <CardTitle className="text-2xl text-white">Acceptance of Terms</CardTitle>
            </CardHeader>
            <CardContent className="text-gray-300 space-y-4">
              <p>
                By accessing and using A.J Technologies services, you accept and agree to be bound by the terms and provision of this agreement.
              </p>
              <p>
                If you do not agree to abide by the above, please do not use this service.
              </p>
            </CardContent>
          </Card>

          <Card className="glass-card border-0">
            <CardHeader>
              <CardTitle className="text-2xl text-white">Services Description</CardTitle>
            </CardHeader>
            <CardContent className="text-gray-300 space-y-4">
              <p>
                A.J Technologies provides:
              </p>
              <ul className="list-disc list-inside space-y-2 ml-4">
                <li>Ticketing system setup and configuration</li>
                <li>Chatbot integration and development</li>
                <li>Customer support system consulting</li>
                <li>Ongoing technical support and maintenance</li>
                <li>Web development and digital solutions</li>
              </ul>
              <p>
                All services are provided subject to availability and in accordance with our current service offerings.
              </p>
            </CardContent>
          </Card>

          <Card className="glass-card border-0">
            <CardHeader>
              <CardTitle className="text-2xl text-white">Payment Terms</CardTitle>
            </CardHeader>
            <CardContent className="text-gray-300 space-y-4">
              <p>
                Payment terms and pricing are as follows:
              </p>
              <ul className="list-disc list-inside space-y-2 ml-4">
                <li><strong>Starter Package:</strong> £500 (one-time setup fee)</li>
                <li><strong>Pro Package:</strong> £750-900 (depending on requirements)</li>
                <li><strong>Support Services:</strong> £250-300/month (ongoing support)</li>
              </ul>
              <p>
                Payment is due within 30 days of invoice date unless otherwise agreed in writing.
              </p>
            </CardContent>
          </Card>

          <Card className="glass-card border-0">
            <CardHeader>
              <CardTitle className="text-2xl text-white">Service Level Agreement</CardTitle>
            </CardHeader>
            <CardContent className="text-gray-300 space-y-4">
              <p>
                We strive to provide reliable and timely services:
              </p>
              <ul className="list-disc list-inside space-y-2 ml-4">
                <li>Initial setup: 5-10 business days</li>
                <li>Support response: Within 24 hours during business days</li>
                <li>System uptime: 99.5% availability target</li>
                <li>Emergency support: Available for critical issues</li>
              </ul>
            </CardContent>
          </Card>

          <Card className="glass-card border-0">
            <CardHeader>
              <CardTitle className="text-2xl text-white">Intellectual Property</CardTitle>
            </CardHeader>
            <CardContent className="text-gray-300 space-y-4">
              <p>
                All custom development work remains the property of the client upon full payment.
              </p>
              <p>
                A.J Technologies retains rights to:
              </p>
              <ul className="list-disc list-inside space-y-2 ml-4">
                <li>General methodologies and processes</li>
                <li>Reusable code components and templates</li>
                <li>Knowledge and experience gained</li>
              </ul>
            </CardContent>
          </Card>

          <Card className="glass-card border-0">
            <CardHeader>
              <CardTitle className="text-2xl text-white">Limitation of Liability</CardTitle>
            </CardHeader>
            <CardContent className="text-gray-300 space-y-4">
              <p>
                A.J Technologies shall not be liable for any indirect, incidental, special, consequential, or punitive damages, including without limitation, loss of profits, data, use, goodwill, or other intangible losses.
              </p>
              <p>
                Our total liability shall not exceed the amount paid by you for the specific service that gave rise to the claim.
              </p>
            </CardContent>
          </Card>

          <Card className="glass-card border-0">
            <CardHeader>
              <CardTitle className="text-2xl text-white">Termination</CardTitle>
            </CardHeader>
            <CardContent className="text-gray-300 space-y-4">
              <p>
                Either party may terminate services with 30 days written notice.
              </p>
              <p>
                Upon termination:
              </p>
              <ul className="list-disc list-inside space-y-2 ml-4">
                <li>All outstanding invoices become immediately due</li>
                <li>Client retains rights to completed work</li>
                <li>Ongoing support services will cease</li>
                <li>Data migration assistance will be provided if requested</li>
              </ul>
            </CardContent>
          </Card>

          <Card className="glass-card border-0">
            <CardHeader>
              <CardTitle className="text-2xl text-white">Contact Information</CardTitle>
            </CardHeader>
            <CardContent className="text-gray-300 space-y-4">
              <p>
                For questions about these Terms of Service, please contact us:
              </p>
              <div className="bg-white/5 p-4 rounded-lg">
                <p><strong>Email:</strong> info@ajtechnologies.com</p>
                <p><strong>Location:</strong> Southampton, UK</p>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}