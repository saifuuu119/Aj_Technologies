# A.J Technologies Website

Professional customer support solutions for small businesses. This website showcases our ticketing systems, chatbot integration services, and ongoing support packages.

## 🚀 Quick Start

### Local Development

1. **Install dependencies:**
   ```bash
   npm install
   ```

2. **Start development server:**
   ```bash
   npm run dev
   ```

3. **Open in browser:**
   Navigate to `http://localhost:3000`

### Build for Production

```bash
npm run build
```

The built files will be in the `dist` folder, ready for deployment.

## 🌐 Deployment to ajtechnologies.co.uk

### Option 1: Netlify (Recommended)
1. Go to [netlify.com](https://netlify.com)
2. Drag and drop the project folder
3. Configure custom domain: `ajtechnologies.co.uk`
4. Update DNS records as instructed

### Option 2: Vercel
1. Go to [vercel.com](https://vercel.com)
2. Import project from GitHub or upload
3. Add custom domain in project settings
4. Update DNS records

### Option 3: Traditional Hosting
1. Run `npm run build`
2. Upload contents of `dist` folder to your web hosting
3. Point domain to hosting provider

## 📁 Project Structure

```
├── src/
│   ├── App.tsx                 # Main application component
│   ├── main.tsx               # Application entry point
│   ├── components/            # React components
│   │   ├── HomePage.tsx       # Homepage content
│   │   ├── ServicesPage.tsx   # Services page
│   │   ├── PricingPage.tsx    # Pricing page
│   │   ├── SupportPage.tsx    # Support center
│   │   ├── ContactPage.tsx    # Contact form
│   │   ├── Header.tsx         # Navigation header
│   │   ├── Footer.tsx         # Site footer
│   │   └── ui/               # Reusable UI components
│   └── styles/
│       └── globals.css        # Global styles and Tailwind
├── public/                    # Static assets
│   ├── robots.txt            # SEO robots file
│   └── sitemap.xml           # Site map for search engines
└── package.json              # Dependencies and scripts
```

## 🎨 Features

- **5 Main Pages:** Home, Services, Pricing, Support, Contact
- **Responsive Design:** Mobile-friendly across all devices
- **Professional Styling:** Blue and green color scheme
- **SEO Optimized:** Meta tags, sitemap, robots.txt
- **Interactive Elements:** Functional navigation and forms
- **Modern Tech Stack:** React, TypeScript, Tailwind CSS

## 📞 Support

For technical support with the website, contact the development team.
For business inquiries, use the contact form on the website.

## 🔧 Technologies Used

- **Frontend:** React 18, TypeScript
- **Styling:** Tailwind CSS v4
- **Build Tool:** Vite
- **UI Components:** Custom components + Shadcn/ui
- **Icons:** Lucide React

---

© 2024 A.J Technologies. All rights reserved.