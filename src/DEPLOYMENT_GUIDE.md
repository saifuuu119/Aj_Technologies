# A.J Technologies Website - Deployment Guide

## 📁 Complete File Structure

Your website consists of these files:

```
ajtechnologies-website/
├── package.json
├── index.html
├── vite.config.ts (create this)
├── tsconfig.json (create this)
├── tailwind.config.js (create this)
├── src/
│   ├── App.tsx
│   ├── main.tsx (create this)
│   ├── components/
│   │   ├── Header.tsx
│   │   ├── Footer.tsx
│   │   ├── HomePage.tsx
│   │   ├── ServicesPage.tsx
│   │   ├── PricingPage.tsx
│   │   ├── SupportPage.tsx
│   │   ├── ContactPage.tsx
│   │   ├── figma/
│   │   │   └── ImageWithFallback.tsx
│   │   └── ui/ (all the shadcn components)
│   └── styles/
│       └── globals.css
├── public/
│   ├── robots.txt
│   └── sitemap.xml
└── README.md

```

## 🚀 Deployment Options

### Option 1: Netlify (Easiest)
1. Go to [netlify.com](https://netlify.com)
2. Drag & drop your project folder
3. Configure domain: ajtechnologies.co.uk
4. Update DNS records as instructed

### Option 2: Vercel
1. Go to [vercel.com](https://vercel.com)
2. Import your GitHub repo or upload files
3. Add custom domain in settings
4. Update DNS records

### Option 3: Traditional Hosting (cPanel/FTP)
1. Build the project: `npm run build`
2. Upload the `dist` folder contents to your hosting
3. Point your domain to the hosting

## 📞 Need Help?
Contact me if you need assistance with any step!

## 🔧 Required Configuration Files

You'll need these additional files for deployment: