import React, { useState, useEffect } from 'react';
import { Header } from './src/components/Header';
import { Footer } from './src/components/Footer';
import { HomePage } from './src/components/HomePage';
import { ServicesPage } from './src/components/ServicesPage';
import { PricingPage } from './src/components/PricingPage';
import { SupportPage } from './src/components/SupportPage';
import { ContactPage } from './src/components/ContactPage';
import { PrivacyPage } from './src/components/PrivacyPage';
import { TermsPage } from './src/components/TermsPage';

export default function App() {
  const [currentPage, setCurrentPage] = useState('home');

  // Update page title and meta description based on current page
  useEffect(() => {
    const pageConfig = {
      home: {
        title: 'A.J Technologies - Smart Chatbots & Ticketing Systems for Small Businesses',
        description: 'Professional customer support solutions for small businesses. Get custom ticketing systems, AI chatbots, and ongoing support to improve your customer service.'
      },
      services: {
        title: 'Our Services - A.J Technologies',
        description: 'Ticketing system setup, chatbot integration, and ongoing support services. Professional customer support solutions designed for small businesses.'
      },
      pricing: {
        title: 'Pricing - A.J Technologies',
        description: 'Transparent pricing for professional customer support solutions. Starter (£500), Pro (£750-900), and ongoing Support packages (£250-300/month).'
      },
      support: {
        title: 'Support Center - A.J Technologies',
        description: 'Get help with your ticketing system and chatbot. Submit tickets, check status, browse FAQs, and access our knowledge base.'
      },
      contact: {
        title: 'Contact Us - A.J Technologies',
        description: 'Get in touch with A.J Technologies for customer support solutions. Located in Southampton, UK, serving businesses across the UK and Ireland.'
      },
      privacy: {
        title: 'Privacy Policy - A.J Technologies',
        description: 'Our privacy policy explaining how we collect, use, and protect your personal information.'
      },
      terms: {
        title: 'Terms of Service - A.J Technologies',
        description: 'Terms and conditions for using A.J Technologies services including our ticketing systems and chatbot solutions.'
      }
    };

    const config = pageConfig[currentPage as keyof typeof pageConfig];
    if (config) {
      document.title = config.title;
      
      // Update meta description
      let metaDescription = document.querySelector('meta[name="description"]');
      if (!metaDescription) {
        metaDescription = document.createElement('meta');
        metaDescription.setAttribute('name', 'description');
        document.head.appendChild(metaDescription);
      }
      metaDescription.setAttribute('content', config.description);
    }
  }, [currentPage]);

  const renderPage = () => {
    switch (currentPage) {
      case 'home':
        return <HomePage setCurrentPage={setCurrentPage} />;
      case 'services':
        return <ServicesPage setCurrentPage={setCurrentPage} />;
      case 'pricing':
        return <PricingPage setCurrentPage={setCurrentPage} />;
      case 'support':
        return <SupportPage />;
      case 'contact':
        return <ContactPage />;
      case 'privacy':
        return <PrivacyPage />;
      case 'terms':
        return <TermsPage />;
      default:
        return <HomePage setCurrentPage={setCurrentPage} />;
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-background text-foreground">
      <Header currentPage={currentPage} setCurrentPage={setCurrentPage} />
      <main className="flex-1">
        {renderPage()}
      </main>
      <Footer setCurrentPage={setCurrentPage} />
    </div>
  );
}