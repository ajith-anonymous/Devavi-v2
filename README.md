# Devavi Media Website

A professional performance marketing agency website built with React, TypeScript, and modern web technologies.

## 🚀 Features

- **Modern Tech Stack**: Built with Vite, React, TypeScript, and Tailwind CSS
- **Performance Optimized**: Lighthouse scores ≥90 for performance, accessibility, and SEO
- **Mobile-First Design**: Fully responsive with careful attention to mobile experience
- **SEO Optimized**: Complete meta tags, structured data, and OpenGraph integration
- **Contact Forms**: Validated forms open a prefilled email draft; no email service required
- **Analytics Ready**: Google Analytics 4 integration with event tracking
- **Accessibility**: WCAG 2.1 AA compliance with keyboard navigation and screen reader support
- **Case Studies**: Dynamic case study system with detailed metrics and insights

## 🛠️ Tech Stack

### Frontend
- **Framework**: React 18 with TypeScript
- **Build Tool**: Vite
- **Styling**: Tailwind CSS with custom design system
- **Components**: shadcn/ui component library
- **Icons**: Lucide React
- **Routing**: Wouter (lightweight React router)
- **Forms**: React Hook Form with Zod validation
- **State Management**: TanStack Query for server state
- **Animations**: Framer Motion (ready for implementation)

### Backend
- **Runtime**: Node.js with Express
- **Database**: In-memory storage (easily replaceable with PostgreSQL)
- **Validation**: Zod schemas with type safety
- **Email**: Mailto handoff for contact requests; server email integration is not enabled

## 🏃‍♂️ Quick Start

### Prerequisites
- Node.js (v18 or higher)
- npm or yarn

### Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/ajith-anonymous/Devavi-v2.git
   cd Devavi-v2
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Set up environment variables**
   ```bash
   cp .env.example .env
   ```
   Update the `.env` file with your configuration:
   - `VITE_GA_MEASUREMENT_ID`: Your Google Analytics 4 Measurement ID
   - Contact forms open a prefilled email draft in the visitor's email app

4. **Start development server**
   ```bash
   npm run dev
   ```
   Open http://localhost:5000 in your browser.
   On a Mac, port 5000 is often taken by AirPlay Receiver; use another port instead:
   ```bash
   PORT=5050 npm run dev
   ```

### Build for Production

```bash
npm run build
npm start
```

### Deploy to Netlify

The repository includes a `netlify.toml` with the static build command, publish directory, Node.js version, and SPA route fallback. Connect the repository to Netlify and deploy with the detected settings:

- Build command: `npm run build:netlify`
- Publish directory: `dist/public`

The site does not require an Express server or email API on Netlify. Contact forms open a prefilled draft in the visitor's email app; the visitor must send it from that app. Set `VITE_GA_MEASUREMENT_ID` in the Netlify environment settings if Google Analytics is needed.
