import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';

export function PrivacyPage() {
  return (
    <div className="min-h-screen py-16">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-4xl md:text-5xl font-bold text-white mb-6">
            <span className="bg-gradient-to-r from-[#00d4ff] to-[#10b981] bg-clip-text text-transparent">
              Privacy Policy
            </span>
          </h1>
          <p className="text-xl text-gray-300">
            How we collect, use, and protect your information
          </p>
          <p className="text-sm text-gray-400 mt-4">
            Last updated: December 2024
          </p>
        </div>

        {/* Content */}
        <div className="space-y-8">
          <Card className="glass-card border-0">
            <CardHeader>
              <CardTitle className="text-2xl text-white">Information We Collect</CardTitle>
            </CardHeader>
            <CardContent className="text-gray-300 space-y-4">
              <p>
                We collect information you provide directly to us, such as when you:
              </p>
              <ul className="list-disc list-inside space-y-2 ml-4">
                <li>Contact us for support or consultation</li>
                <li>Request a demo or quote</li>
                <li>Submit support tickets</li>
                <li>Sign up for our services</li>
              </ul>
              <p>
                This may include your name, email address, company information, and any details you provide in your communications with us.
              </p>
            </CardContent>
          </Card>

          <Card className="glass-card border-0">
            <CardHeader>
              <CardTitle className="text-2xl text-white">How We Use Your Information</CardTitle>
            </CardHeader>
            <CardContent className="text-gray-300 space-y-4">
              <p>We use the information we collect to:</p>
              <ul className="list-disc list-inside space-y-2 ml-4">
                <li>Provide and improve our services</li>
                <li>Respond to your inquiries and requests</li>
                <li>Send you technical updates and support information</li>
                <li>Communicate about our services and offerings</li>
                <li>Ensure the security and integrity of our systems</li>
              </ul>
            </CardContent>
          </Card>

          <Card className="glass-card border-0">
            <CardHeader>
              <CardTitle className="text-2xl text-white">Information Sharing</CardTitle>
            </CardHeader>
            <CardContent className="text-gray-300 space-y-4">
              <p>
                We do not sell, trade, or otherwise transfer your personal information to third parties without your consent, except as described in this policy.
              </p>
              <p>
                We may share your information only in the following circumstances:
              </p>
              <ul className="list-disc list-inside space-y-2 ml-4">
                <li>With your explicit consent</li>
                <li>To comply with legal obligations</li>
                <li>To protect our rights and property</li>
                <li>With trusted service providers who assist in our operations</li>
              </ul>
            </CardContent>
          </Card>

          <Card className="glass-card border-0">
            <CardHeader>
              <CardTitle className="text-2xl text-white">Data Security</CardTitle>
            </CardHeader>
            <CardContent className="text-gray-300 space-y-4">
              <p>
                We implement appropriate technical and organizational measures to protect your personal information against unauthorized access, alteration, disclosure, or destruction.
              </p>
              <p>
                However, no method of transmission over the internet or electronic storage is 100% secure, so we cannot guarantee absolute security.
              </p>
            </CardContent>
          </Card>

          <Card className="glass-card border-0">
            <CardHeader>
              <CardTitle className="text-2xl text-white">Your Rights</CardTitle>
            </CardHeader>
            <CardContent className="text-gray-300 space-y-4">
              <p>
                Under applicable data protection laws, you have the right to:
              </p>
              <ul className="list-disc list-inside space-y-2 ml-4">
                <li>Access your personal information</li>
                <li>Correct inaccurate information</li>
                <li>Request deletion of your information</li>
                <li>Object to processing of your information</li>
                <li>Request data portability</li>
              </ul>
              <p>
                To exercise these rights, please contact us at info@ajtechnologies.com.
              </p>
            </CardContent>
          </Card>

          <Card className="glass-card border-0">
            <CardHeader>
              <CardTitle className="text-2xl text-white">Contact Us</CardTitle>
            </CardHeader>
            <CardContent className="text-gray-300 space-y-4">
              <p>
                If you have any questions about this Privacy Policy, please contact us:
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