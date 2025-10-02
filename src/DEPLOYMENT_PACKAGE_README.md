# A.J Technologies Website - Deployment Package

## 🚀 What's Included
- Complete React + TypeScript website
- 7 pages: Home, Services, Pricing, Support, Contact, Privacy, Terms
- Dark theme with glassmorphism design
- Professional SaaS aesthetic
- Responsive design for all devices

## 🛠️ Installation & Setup

### Prerequisites
- Node.js 18+ installed
- NPM or Yarn package manager

### Quick Start
1. Extract the ZIP file
2. Open terminal in the project folder
3. Run: `npm install`
4. Run: `npm run dev`
5. Open browser to `http://localhost:5173`

### Build for Production
```bash
npm run build
npm run preview
```

## 📁 Project Structure
```
/
├── App.tsx                 # Main application entry
├── components/             # All React components
│   ├── HomePage.tsx       # Homepage with services showcase
│   ├── ServicesPage.tsx   # Detailed services page
│   ├── PricingPage.tsx    # Pricing packages
│   ├── ContactPage.tsx    # Contact form
│   ├── SupportPage.tsx    # Support tickets & FAQs
│   ├── Header.tsx         # Navigation header
│   ├── Footer.tsx         # Site footer
│   ├── AJLogo.tsx         # Company logo component
│   └── ui/                # ShadCN UI components
├── styles/globals.css      # Tailwind styles & design system
└── package.json           # Dependencies & scripts
```

## 🎨 Design System
- **Colors**: Neon blue (#00d4ff), Green (#10b981), Purple (#8b5cf6)
- **Theme**: Dark with glassmorphism effects
- **Typography**: Professional SaaS aesthetic
- **Animations**: Micro-interactions and glow effects

## 📧 Contact Forms
Currently configured to open email client with pre-filled messages to:
**info@ajtechnologies.com**

To enable automatic email sending:
1. Set up Supabase account
2. Configure email service
3. Update form handlers in ContactPage.tsx and SupportPage.tsx

## 🔒 Security Notes
- No sensitive data exposed
- All forms use frontend validation
- Ready for HTTPS deployment
- Environment variables for any API keys (when added)

## 🌐 Deployment Options

### Option 1: Netlify (Recommended)
1. Create account at netlify.com
2. Connect GitHub repository
3. Deploy automatically on push

### Option 2: Vercel
1. Create account at vercel.com
2. Import project
3. Deploy with one click

### Option 3: Traditional Hosting
1. Run `npm run build`
2. Upload `dist/` folder to web server
3. Configure server for SPA routing

## 📞 Support
For questions about this deployment package:
- Email: info@ajtechnologies.com
- Created: December 2024
- Framework: React + Vite + TypeScript
- UI: ShadCN + Tailwind V4

---
© 2024 A.J Technologies Ltd. All rights reserved.