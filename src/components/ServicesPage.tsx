import React from 'react';
import { Button } from './ui/button';
import { Card, CardContent } from './ui/card';

interface ServicesPageProps {
  setCurrentPage: (page: string) => void;
}

export function ServicesPage({ setCurrentPage }: ServicesPageProps) {
  const services = [
    {
      id: 'ticketing',
      title: 'Advanced Ticketing System',
      subtitle: 'Streamline Your Support Workflow',
      description: 'Transform how you handle customer inquiries with our enterprise-grade ticketing system. Built on proven platforms with AI-powered automation.',
      features: [
        'Zoho Desk integration with custom branding',
        'AI-powered ticket routing and prioritization',
        'Advanced customer portal with self-service',
        'Real-time analytics and performance insights',
        'Smart email notifications and escalations',
        'Mobile-first responsive interface',
        'SLA management and tracking',
        'Multi-department workflow automation'
      ],
      mockup: (
        <div className="glass-card p-6 rounded-xl">
          <div className="bg-gradient-to-br from-[#00d4ff]/20 to-[#10b981]/20 p-4 rounded-lg">
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center space-x-2">
                <div className="w-3 h-3 bg-[#00d4ff] rounded-full"></div>
                <span className="text-white text-sm">Support Dashboard</span>
              </div>
              <div className="text-[#00d4ff] text-sm">24 Active Tickets</div>
            </div>
            <div className="space-y-2">
              <div className="bg-white/10 p-3 rounded-lg">
                <div className="flex justify-between items-center">
                  <span className="text-white text-sm">Payment Issue - #1001</span>
                  <span className="bg-red-500/20 text-red-300 px-2 py-1 rounded text-xs">High</span>
                </div>
              </div>
              <div className="bg-white/10 p-3 rounded-lg">
                <div className="flex justify-between items-center">
                  <span className="text-white text-sm">Feature Request - #1002</span>
                  <span className="bg-blue-500/20 text-blue-300 px-2 py-1 rounded text-xs">Medium</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      ),
      color: 'blue'
    },
    {
      id: 'chatbot',
      title: 'Intelligent AI Chatbot',
      subtitle: 'Instant Support, 24/7',
      description: 'Deploy next-generation AI chatbots with advanced NLP capabilities that understand context and provide personalized customer experiences.',
      features: [
        'Advanced natural language processing',
        'Context-aware conversation flows',
        'Deep knowledge base integration',
        'Intelligent handoff to human agents',
        'Multi-platform deployment (Web, WhatsApp, Messenger)',
        'Advanced analytics and sentiment analysis',
        'Multi-language support',
        'Voice integration capabilities'
      ],
      mockup: (
        <div className="glass-card p-6 rounded-xl">
          <div className="bg-gradient-to-br from-[#10b981]/20 to-[#00d4ff]/20 p-4 rounded-lg">
            <div className="space-y-4">
              <div className="flex justify-end">
                <div className="bg-[#00d4ff]/20 text-white p-3 rounded-lg max-w-xs">
                  Hi, I'm having trouble with my order
                </div>
              </div>
              <div className="flex justify-start">
                <div className="bg-[#10b981]/20 text-white p-3 rounded-lg max-w-xs">
                  I'd be happy to help! Can you provide your order number?
                </div>
              </div>
              <div className="flex justify-end">
                <div className="bg-[#00d4ff]/20 text-white p-3 rounded-lg max-w-xs">
                  It's #12345
                </div>
              </div>
              <div className="flex justify-start">
                <div className="bg-[#10b981]/20 text-white p-3 rounded-lg max-w-xs flex items-center space-x-2">
                  <div className="w-2 h-2 bg-[#10b981] rounded-full animate-pulse"></div>
                  <span>Checking your order...</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      ),
      color: 'green'
    },
    {
      id: 'support',
      title: 'Managed Support Service',
      subtitle: 'Focus on Growth, We Handle Support',
      description: 'Let our certified support specialists manage your customer support with enterprise-level service quality and proven methodologies.',
      features: [
        'Dedicated certified support team',
        '24/7 inbox monitoring and response',
        'Professional multi-channel support',
        'Advanced escalation management',
        'Comprehensive performance reporting',
        'Knowledge base optimization',
        'Customer satisfaction tracking',
        'Regular strategy consultations'
      ],
      mockup: (
        <div className="glass-card p-6 rounded-xl">
          <div className="bg-gradient-to-br from-[#8b5cf6]/20 to-[#00d4ff]/20 p-4 rounded-lg">
            <div className="text-center mb-4">
              <h4 className="text-white text-lg font-semibold">Support Metrics</h4>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div className="bg-white/10 p-3 rounded-lg text-center">
                <div className="text-2xl font-bold text-[#10b981]">98%</div>
                <div className="text-gray-300 text-sm">Satisfaction</div>
              </div>
              <div className="bg-white/10 p-3 rounded-lg text-center">
                <div className="text-2xl font-bold text-[#00d4ff]">&lt; 2hr</div>
                <div className="text-gray-300 text-sm">Response</div>
              </div>
              <div className="bg-white/10 p-3 rounded-lg text-center">
                <div className="text-2xl font-bold text-[#8b5cf6]">156</div>
                <div className="text-gray-300 text-sm">Resolved</div>
              </div>
              <div className="bg-white/10 p-3 rounded-lg text-center">
                <div className="text-2xl font-bold text-[#10b981]">24/7</div>
                <div className="text-gray-300 text-sm">Coverage</div>
              </div>
            </div>
          </div>
        </div>
      ),
      color: 'purple'
    },
    {
      id: 'live-chat',
      title: 'Live Chat Integration',
      subtitle: 'Real-time Customer Engagement',
      description: 'Connect with customers instantly through beautifully designed live chat widgets with advanced features and seamless team collaboration.',
      features: [
        'Customizable chat widgets',
        'Real-time visitor tracking',
        'Team collaboration tools',
        'File sharing and screen sharing',
        'Chat transcripts and history',
        'Mobile app for agents',
        'Automated greeting messages',
        'Integration with CRM systems'
      ],
      mockup: (
        <div className="glass-card p-6 rounded-xl">
          <div className="bg-gradient-to-br from-[#f59e0b]/20 to-[#00d4ff]/20 p-4 rounded-lg">
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center space-x-2">
                <div className="w-3 h-3 bg-[#10b981] rounded-full animate-pulse"></div>
                <span className="text-white text-sm">Live Chat</span>
              </div>
              <div className="text-[#10b981] text-sm">3 Active Chats</div>
            </div>
            <div className="space-y-3">
              <div className="bg-white/10 p-3 rounded-lg">
                <div className="flex items-center space-x-3">
                  <div className="w-8 h-8 bg-[#00d4ff]/30 rounded-full flex items-center justify-center">
                    <span className="text-white text-xs">JD</span>
                  </div>
                  <div className="flex-1">
                    <div className="text-white text-sm">John Doe</div>
                    <div className="text-gray-300 text-xs">Looking for pricing info...</div>
                  </div>
                  <div className="w-2 h-2 bg-[#10b981] rounded-full"></div>
                </div>
              </div>
              <div className="bg-white/10 p-3 rounded-lg">
                <div className="flex items-center space-x-3">
                  <div className="w-8 h-8 bg-[#10b981]/30 rounded-full flex items-center justify-center">
                    <span className="text-white text-xs">SM</span>
                  </div>
                  <div className="flex-1">
                    <div className="text-white text-sm">Sarah Miller</div>
                    <div className="text-gray-300 text-xs">Technical support needed</div>
                  </div>
                  <div className="w-2 h-2 bg-[#f59e0b] rounded-full"></div>
                </div>
              </div>
            </div>
          </div>
        </div>
      ),
      color: 'orange'
    },
    {
      id: 'knowledge-base',
      title: 'Knowledge Base Setup',
      subtitle: 'Self-Service Excellence',
      description: 'Create comprehensive, searchable knowledge bases that empower customers to find answers instantly while reducing support ticket volume.',
      features: [
        'Professional article organization',
        'Advanced search functionality',
        'Rich media content support',
        'Analytics and usage tracking',
        'Customer feedback integration',
        'Multi-language support',
        'SEO optimization',
        'Brand customization'
      ],
      mockup: (
        <div className="glass-card p-6 rounded-xl">
          <div className="bg-gradient-to-br from-[#8b5cf6]/20 to-[#10b981]/20 p-4 rounded-lg">
            <div className="mb-4">
              <div className="flex items-center space-x-2 mb-3">
                <div className="w-6 h-6 bg-[#8b5cf6]/30 rounded flex items-center justify-center">
                  <svg className="w-4 h-4 text-[#8b5cf6]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.746 0 3.332.477 4.5 1.253v13C19.832 18.477 18.246 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
                  </svg>
                </div>
                <span className="text-white font-semibold">Knowledge Base</span>
              </div>
              <div className="space-y-2">
                <div className="bg-white/10 p-2 rounded text-sm text-white">Getting Started Guide</div>
                <div className="bg-white/10 p-2 rounded text-sm text-white">Troubleshooting FAQ</div>
                <div className="bg-white/10 p-2 rounded text-sm text-white">Advanced Features</div>
                <div className="bg-white/10 p-2 rounded text-sm text-white">Video Tutorials</div>
              </div>
              <div className="mt-4 text-center">
                <span className="text-[#10b981] text-sm">142 Articles • 98% Helpful</span>
              </div>
            </div>
          </div>
        </div>
      ),
      color: 'purple'
    },
    {
      id: 'crm-integration',
      title: 'CRM Integration',
      subtitle: 'Unified Customer Data',
      description: 'Seamlessly connect your support systems with popular CRM platforms for complete customer journey visibility and enhanced service delivery.',
      features: [
        'Salesforce integration',
        'HubSpot connectivity',
        'Zoho CRM synchronization',
        'Custom API integrations',
        'Real-time data synchronization',
        'Customer timeline tracking',
        'Automated lead qualification',
        'Support-to-sales handoffs'
      ],
      mockup: (
        <div className="glass-card p-6 rounded-xl">
          <div className="bg-gradient-to-br from-[#10b981]/20 to-[#8b5cf6]/20 p-4 rounded-lg">
            <div className="text-center mb-4">
              <h4 className="text-white font-semibold">CRM Sync Status</h4>
            </div>
            <div className="space-y-3">
              <div className="flex items-center justify-between bg-white/10 p-3 rounded-lg">
                <div className="flex items-center space-x-3">
                  <div className="w-8 h-8 bg-[#00d4ff]/30 rounded flex items-center justify-center">
                    <span className="text-[#00d4ff] text-xs font-bold">SF</span>
                  </div>
                  <span className="text-white">Salesforce</span>
                </div>
                <div className="flex items-center space-x-2">
                  <div className="w-2 h-2 bg-[#10b981] rounded-full"></div>
                  <span className="text-[#10b981] text-sm">Active</span>
                </div>
              </div>
              <div className="flex items-center justify-between bg-white/10 p-3 rounded-lg">
                <div className="flex items-center space-x-3">
                  <div className="w-8 h-8 bg-[#f59e0b]/30 rounded flex items-center justify-center">
                    <span className="text-[#f59e0b] text-xs font-bold">HS</span>
                  </div>
                  <span className="text-white">HubSpot</span>
                </div>
                <div className="flex items-center space-x-2">
                  <div className="w-2 h-2 bg-[#10b981] rounded-full"></div>
                  <span className="text-[#10b981] text-sm">Synced</span>
                </div>
              </div>
              <div className="text-center mt-4">
                <span className="text-gray-300 text-sm">Last sync: 2 minutes ago</span>
              </div>
            </div>
          </div>
        </div>
      ),
      color: 'green'
    },
    {
      id: 'analytics',
      title: 'Analytics & Reporting',
      subtitle: 'Data-Driven Insights',
      description: 'Comprehensive analytics dashboard with custom reports, performance metrics, and actionable insights to optimize your support operations.',
      features: [
        'Real-time performance dashboards',
        'Custom report generation',
        'Customer satisfaction metrics',
        'Response time analytics',
        'Team performance tracking',
        'Trend analysis and forecasting',
        'Automated report scheduling',
        'Export capabilities (PDF, Excel)'
      ],
      mockup: (
        <div className="glass-card p-6 rounded-xl">
          <div className="bg-gradient-to-br from-[#00d4ff]/20 to-[#f59e0b]/20 p-4 rounded-lg">
            <div className="text-center mb-4">
              <h4 className="text-white font-semibold">Support Analytics</h4>
            </div>
            <div className="grid grid-cols-2 gap-3 mb-4">
              <div className="bg-white/10 p-3 rounded-lg text-center">
                <div className="text-xl font-bold text-[#00d4ff]">847</div>
                <div className="text-gray-300 text-xs">Tickets Resolved</div>
              </div>
              <div className="bg-white/10 p-3 rounded-lg text-center">
                <div className="text-xl font-bold text-[#10b981]">96.2%</div>
                <div className="text-gray-300 text-xs">Satisfaction</div>
              </div>
              <div className="bg-white/10 p-3 rounded-lg text-center">
                <div className="text-xl font-bold text-[#f59e0b]">1.2hr</div>
                <div className="text-gray-300 text-xs">Avg Response</div>
              </div>
              <div className="bg-white/10 p-3 rounded-lg text-center">
                <div className="text-xl font-bold text-[#8b5cf6]">23%</div>
                <div className="text-gray-300 text-xs">↑ This Month</div>
              </div>
            </div>
            <div className="h-8 bg-white/10 rounded-lg flex items-center px-3">
              <div className="flex-1 h-2 bg-gradient-to-r from-[#00d4ff] via-[#10b981] to-[#f59e0b] rounded-full"></div>
            </div>
          </div>
        </div>
      ),
      color: 'blue'
    }
  ];

  return (
    <div className="min-h-screen py-16">
      {/* Header */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-20">
        <div className="text-center space-y-6">
          <h1 className="text-5xl md:text-6xl font-bold leading-tight">
            <span className="bg-gradient-to-r from-[#00d4ff] to-[#10b981] bg-clip-text text-transparent">
              Premium Support
            </span>
            <br />
            <span className="text-white">Solutions</span>
          </h1>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto leading-relaxed">
            Transform your customer experience with cutting-edge technology and expert support. 
            Built for businesses that demand excellence.
          </p>
        </div>
      </section>

      {/* Services */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-32">
        {services.map((service, index) => (
          <div key={service.id} className={`grid grid-cols-1 lg:grid-cols-2 gap-12 items-center ${
            index % 2 === 1 ? 'lg:grid-flow-col-dense' : ''
          }`}>
            {/* Content */}
            <div className={`space-y-8 ${index % 2 === 1 ? 'lg:col-start-2' : ''}`}>
              <div className="space-y-4">
                <div className={`inline-block px-4 py-2 rounded-full text-sm font-medium ${
                  service.color === 'blue' ? 'bg-[#00d4ff]/10 text-[#00d4ff]' :
                  service.color === 'green' ? 'bg-[#10b981]/10 text-[#10b981]' :
                  service.color === 'orange' ? 'bg-[#f59e0b]/10 text-[#f59e0b]' : 'bg-[#8b5cf6]/10 text-[#8b5cf6]'
                }`}>
                  {service.subtitle}
                </div>
                <h2 className="text-4xl font-bold text-white">{service.title}</h2>
                <p className="text-xl text-gray-300 leading-relaxed">{service.description}</p>
              </div>

              <div className="space-y-3">
                {service.features.map((feature, featureIndex) => (
                  <div key={featureIndex} className="flex items-start space-x-3">
                    <div className={`w-6 h-6 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5 ${
                      service.color === 'blue' ? 'bg-[#00d4ff]/20 text-[#00d4ff]' :
                      service.color === 'green' ? 'bg-[#10b981]/20 text-[#10b981]' :
                      service.color === 'orange' ? 'bg-[#f59e0b]/20 text-[#f59e0b]' : 'bg-[#8b5cf6]/20 text-[#8b5cf6]'
                    }`}>
                      <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                      </svg>
                    </div>
                    <span className="text-gray-300">{feature}</span>
                  </div>
                ))}
              </div>

              <Button 
                onClick={() => setCurrentPage('pricing')}
                className={`px-8 py-3 rounded-xl font-semibold transition-all duration-300 hover:scale-105 ${
                  service.color === 'blue' ? 'bg-[#00d4ff]/20 text-[#00d4ff] border border-[#00d4ff]/50 hover:bg-[#00d4ff]/30 glow-blue' :
                  service.color === 'green' ? 'bg-[#10b981]/20 text-[#10b981] border border-[#10b981]/50 hover:bg-[#10b981]/30 glow-green' :
                  service.color === 'orange' ? 'bg-[#f59e0b]/20 text-[#f59e0b] border border-[#f59e0b]/50 hover:bg-[#f59e0b]/30' :
                  'bg-[#8b5cf6]/20 text-[#8b5cf6] border border-[#8b5cf6]/50 hover:bg-[#8b5cf6]/30 glow-purple'
                }`}
              >
                Learn More
                <svg className="w-5 h-5 ml-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
                </svg>
              </Button>
            </div>

            {/* Mockup */}
            <div className={`${index % 2 === 1 ? 'lg:col-start-1' : ''}`}>
              <div className="relative group">
                <div className={`absolute inset-0 bg-gradient-to-r ${
                  service.color === 'blue' ? 'from-[#00d4ff]/20 to-[#10b981]/20' :
                  service.color === 'green' ? 'from-[#10b981]/20 to-[#00d4ff]/20' :
                  service.color === 'orange' ? 'from-[#f59e0b]/20 to-[#00d4ff]/20' : 'from-[#8b5cf6]/20 to-[#00d4ff]/20'
                } blur-3xl group-hover:blur-2xl transition-all duration-500`}></div>
                <div className="relative transform group-hover:scale-105 transition-transform duration-500">
                  {service.mockup}
                </div>
              </div>
            </div>
          </div>
        ))}
      </section>

      {/* Process Section */}
      <section className="py-24 mt-32 border-t border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-white mb-6">Our Process</h2>
            <p className="text-xl text-gray-300 max-w-3xl mx-auto">
              Simple, straightforward implementation that gets you results fast
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            {[
              { step: '01', title: 'Consultation', description: 'We analyze your current support setup and requirements' },
              { step: '02', title: 'Design', description: 'Custom solution tailored to your business needs' },
              { step: '03', title: 'Implementation', description: 'Professional setup and integration' },
              { step: '04', title: 'Launch', description: 'Go live with training and ongoing support' }
            ].map((item, index) => (
              <Card key={index} className="glass-card border-0 text-center group hover:scale-105 transition-all duration-300">
                <CardContent className="p-6">
                  <div className="text-4xl font-bold bg-gradient-to-r from-[#00d4ff] to-[#10b981] bg-clip-text text-transparent mb-4">
                    {item.step}
                  </div>
                  <h3 className="text-xl font-semibold text-white mb-2">{item.title}</h3>
                  <p className="text-gray-300">{item.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="glass-card p-12 relative overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-r from-[#00d4ff]/10 to-[#10b981]/10"></div>
            <div className="relative z-10">
              <h2 className="text-4xl font-bold text-white mb-6">
                Ready to Elevate Your Support?
              </h2>
              <p className="text-xl text-gray-300 mb-8 max-w-2xl mx-auto">
                Let's discuss how our solutions can transform your customer experience and drive growth.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Button 
                  size="lg"
                  onClick={() => setCurrentPage('contact')}
                  className="px-8 py-4 bg-gradient-to-r from-[#00d4ff] to-[#10b981] text-black font-semibold rounded-xl hover:shadow-2xl hover:shadow-[#00d4ff]/25 transform hover:scale-105 transition-all duration-300"
                >
                  Get Started
                </Button>
                <Button 
                  variant="outline"
                  size="lg"
                  onClick={() => setCurrentPage('pricing')}
                  className="px-8 py-4 border-[#00d4ff]/50 text-[#00d4ff] hover:bg-[#00d4ff]/10 rounded-xl transition-all duration-300"
                >
                  View Pricing
                </Button>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}