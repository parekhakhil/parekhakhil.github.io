# CLAUDE.md - Portfolio Website Documentation

**Created by Lovable & Akhil Parekh**
**Analyzed and Documented:** November 28, 2025

---

## Table of Contents

1. [Project Overview](#project-overview)
2. [Tech Stack](#tech-stack)
3. [Project Structure](#project-structure)
4. [Environment Setup](#environment-setup)
5. [Development Workflow](#development-workflow)
6. [Architecture & Design](#architecture--design)
7. [Features](#features)
8. [Configuration](#configuration)
9. [Deployment](#deployment)
10. [Known Issues](#known-issues)
11. [Improvement Roadmap](#improvement-roadmap)
12. [Best Practices](#best-practices)

---

## Project Overview

This is a modern, fully responsive portfolio website built with React, TypeScript, and Tailwind CSS. The site showcases professional projects, blog articles, skills, and provides a contact form with backend integration.

### Key Highlights

- **Single Page Application (SPA)** with smooth section scrolling
- **Dark/Light Theme** with localStorage persistence
- **Glassmorphism Design** with modern UI effects
- **Supabase Backend** for contact form management
- **Email Notifications** via Resend API
- **3D Model Support** (Three.js integration ready)
- **Fully Responsive** mobile-first design
- **GitHub Pages** deployment with CI/CD

---

## Tech Stack

### Core Framework

| Technology | Version | Purpose |
|------------|---------|---------|
| **React** | 18.3.1 | UI framework |
| **TypeScript** | 5.5.3 | Type safety |
| **Vite** | 5.4.1 | Build tool & dev server |
| **React Router DOM** | 6.26.2 | Client-side routing |

### UI & Styling

| Technology | Version | Purpose |
|------------|---------|---------|
| **Tailwind CSS** | 3.4.11 | Utility-first CSS framework |
| **shadcn/ui** | Latest | Headless component library (49 components) |
| **Radix UI** | Various | Accessible UI primitives |
| **Lucide React** | 0.462.0 | Icon library |
| **Framer Motion** | 11.15.0 | Advanced animations |

### Backend & Data

| Technology | Version | Purpose |
|------------|---------|---------|
| **Supabase** | 2.47.10 | Backend-as-a-Service |
| **React Query** | 5.56.2 | Data fetching & caching |
| **React Hook Form** | 7.53.0 | Form management |
| **Zod** | 3.23.8 | Schema validation |

### Animation & 3D

| Technology | Version | Purpose |
|------------|---------|---------|
| **Framer Motion** | 11.15.0 | React animations |
| **Three.js** | 0.171.0 | 3D rendering (prepared, not active) |
| **Tailwind Animate** | 1.0.7 | CSS animations |

### Development Tools

| Technology | Version | Purpose |
|------------|---------|---------|
| **ESLint** | 9.9.0 | Code linting |
| **PostCSS** | 8.4.47 | CSS processing |
| **Autoprefixer** | 10.4.20 | CSS vendor prefixes |
| **Lovable Tagger** | 1.0.19 | Development tagging |
| **Bun** | Latest | Package manager (alternative) |

---

## Project Structure

```
parekhakhil.github.io/
│
├── .github/
│   └── workflows/
│       └── nextjs.yml              ⚠️ Needs update (using Next.js commands for Vite project)
│
├── public/
│   ├── resume.pdf                  Public resume file
│   ├── your-image.png              Hero section image
│   └── placeholder.svg             Placeholder images
│
├── src/
│   ├── components/
│   │   ├── ui/                     49 shadcn/ui components
│   │   │   ├── button.tsx
│   │   │   ├── input.tsx
│   │   │   ├── card.tsx
│   │   │   ├── toast.tsx
│   │   │   └── ... (45 more)
│   │   │
│   │   ├── About.tsx               About section with skills
│   │   ├── Blogs.tsx               Blog cards display
│   │   ├── Contact.tsx             Contact form with Supabase
│   │   ├── Footer.tsx              Footer with social links
│   │   ├── Hero.tsx                Hero section (3D model ready)
│   │   ├── Navbar.tsx              Navigation with scroll detection
│   │   ├── Projects.tsx            Filterable project cards
│   │   ├── ThemeProvider.tsx       Dark/light theme context
│   │   └── ThemeToggle.tsx         Theme switcher button
│   │
│   ├── data/
│   │   ├── portfolio.json          All portfolio content (data source)
│   │   ├── resume.pdf              Resume file
│   │   ├── model.glb               3D model (4.1MB)
│   │   └── modelwithanimation.glb  Animated 3D model (4.2MB)
│   │
│   ├── hooks/
│   │   ├── use-mobile.tsx          Mobile detection hook
│   │   └── use-toast.ts            Toast notifications hook
│   │
│   ├── integrations/
│   │   └── supabase/
│   │       ├── client.ts           Supabase client config
│   │       └── types.ts            Database TypeScript types
│   │
│   ├── lib/
│   │   └── utils.ts                CSS class merging utility (cn)
│   │
│   ├── pages/
│   │   └── Index.tsx               Main page (all sections)
│   │
│   ├── App.css                     Legacy styles
│   ├── App.tsx                     React Router setup
│   ├── index.css                   Global styles & custom classes
│   └── main.tsx                    React entry point
│
├── supabase/
│   ├── config.toml                 Supabase configuration
│   └── functions/
│       └── contact-notification/
│           └── index.ts            Deno edge function (Resend email)
│
├── .eslintrc.js                    ESLint configuration
├── components.json                 shadcn/ui configuration
├── index.html                      HTML entry point
├── package.json                    Dependencies & scripts
├── postcss.config.js               PostCSS configuration
├── tailwind.config.ts              Tailwind customization
├── tsconfig.json                   TypeScript root config
├── tsconfig.app.json               App TypeScript config
├── tsconfig.node.json              Node TypeScript config
└── vite.config.ts                  Vite configuration
```

---

## Environment Setup

### Prerequisites

- **Node.js**: v18+ or v20+ recommended
- **npm**: v9+ or **Bun** (alternative package manager)
- **Git**: For version control
- **Supabase Account**: For backend integration
- **Resend Account**: For email notifications

### Step 1: Clone Repository

```bash
git clone https://github.com/parekhakhil/parekhakhil.github.io.git
cd parekhakhil.github.io
```

### Step 2: Install Dependencies

**Using npm:**
```bash
npm install
```

**Using Bun (faster):**
```bash
bun install
```

### Step 3: Environment Variables

Create a `.env` file in the root directory:

```env
# Supabase Configuration
VITE_SUPABASE_URL=https://nirzrzitstmcrwcjelfy.supabase.co
VITE_SUPABASE_ANON_KEY=your_supabase_anon_key_here

# Resend API (for edge function)
RESEND_API_KEY=your_resend_api_key_here
```

**Where to find these:**
- **Supabase Keys**: Supabase Dashboard → Project Settings → API
- **Resend API Key**: Resend Dashboard → API Keys

### Step 4: Supabase Database Setup

Run this SQL in your Supabase SQL Editor:

```sql
-- Create contact_messages table
CREATE TABLE contact_messages (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  name TEXT NOT NULL,
  email TEXT NOT NULL,
  message TEXT NOT NULL,
  ip_address TEXT,
  user_agent TEXT,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Enable Row Level Security
ALTER TABLE contact_messages ENABLE ROW LEVEL SECURITY;

-- Create policy for inserting messages (public access)
CREATE POLICY "Anyone can insert contact messages"
ON contact_messages FOR INSERT
WITH CHECK (true);

-- Create policy for reading messages (authenticated only)
CREATE POLICY "Only authenticated users can view messages"
ON contact_messages FOR SELECT
USING (auth.role() = 'authenticated');
```

### Step 5: Deploy Supabase Edge Function

```bash
# Install Supabase CLI
npm install -g supabase

# Login to Supabase
supabase login

# Link your project
supabase link --project-ref your-project-ref

# Deploy edge function
supabase functions deploy contact-notification --no-verify-jwt

# Set Resend API key as secret
supabase secrets set RESEND_API_KEY=your_resend_api_key_here
```

### Step 6: Update Portfolio Data

Edit `src/data/portfolio.json` with your information:

```json
{
  "name": "Your Name",
  "position": "Your Title",
  "tagLine": "Your tagline",
  "resumeUrl": "/resume.pdf",
  "socialLinks": {
    "github": "https://github.com/yourusername",
    "linkedin": "https://linkedin.com/in/yourusername",
    "twitter": "https://twitter.com/yourusername"
  },
  "projects": [...],
  "blogs": [...],
  "about": {...},
  "contactDetails": {...}
}
```

### Step 7: Start Development Server

```bash
npm run dev
```

Visit `http://localhost:8080` in your browser.

---

## Development Workflow

### Available Scripts

| Command | Description |
|---------|-------------|
| `npm run dev` | Start Vite dev server on port 8080 |
| `npm run build` | Build optimized production bundle |
| `npm run build:dev` | Build in development mode |
| `npm run lint` | Run ESLint code linting |
| `npm run preview` | Preview production build locally |

### Development Best Practices

1. **Component Development**
   - All components in `src/components/`
   - UI primitives in `src/components/ui/`
   - Use TypeScript for type safety

2. **Styling Guidelines**
   - Use Tailwind utility classes
   - Follow dark mode conventions: `dark:` prefix
   - Custom animations in `tailwind.config.ts`

3. **Data Management**
   - All static data in `portfolio.json`
   - Dynamic data from Supabase
   - Use React Query for API calls

4. **Git Workflow**
   ```bash
   # Create feature branch
   git checkout -b feature/your-feature-name

   # Make changes and commit
   git add .
   git commit -m "Description of changes"

   # Push to GitHub
   git push origin feature/your-feature-name

   # Merge to master for deployment
   git checkout master
   git merge feature/your-feature-name
   git push origin master
   ```

---

## Architecture & Design

### Design System

**Color Palette:**
```typescript
colors: {
  primary: "#D6BCFA",      // Wildflower purple
  secondary: "#9b87f5",    // Purple accent
  accent: "#F2FCE2",       // Wildflower green
  slate: "#2D3436",        // Dark slate
  techblue: "#00A8CC",     // Tech blue
  wildflower: {
    purple: "#D6BCFA",
    green: "#F2FCE2",
    yellow: "#FEF7CD",
    dark: "#1A1F2C",
    light: "#F1F0FB"
  }
}
```

**Typography:**
- **Primary Font**: Inter (sans-serif)
- **Display Font**: SF Pro Display
- **Headings**: Bold, large sizes (4xl - 6xl)
- **Body**: Regular weight, readable sizes (base - xl)

**Animations:**
- `float`: 3s infinite loop (up/down movement)
- `fade-in-up`: 0.5s entrance animation
- `accordion-down/up`: Smooth accordion animations
- Custom Framer Motion 3D transforms

**Responsive Breakpoints:**
- `sm`: 640px (tablets)
- `md`: 768px (small laptops)
- `lg`: 1024px (desktops)
- `2xl`: 1400px (large screens)

### Component Architecture

```
Index (Main Page)
│
├── Navbar (Sticky)
│   ├── Logo
│   ├── Navigation Links
│   ├── Mobile Menu Toggle
│   └── Resume Button
│
├── Hero
│   ├── Text Content
│   ├── CTA Buttons
│   └── 3D Model Container (ready)
│
├── About
│   ├── Professional Summary
│   └── Skills Grid
│       └── Skill Bars (animated)
│
├── Projects
│   ├── Category Filter
│   └── Project Cards
│       ├── Image
│       ├── Description
│       ├── Tech Stack
│       └── Links (GitHub, Live)
│
├── Blogs
│   └── Blog Cards
│       ├── Image
│       ├── Metadata (date, read time)
│       └── Description
│
├── Contact
│   ├── Contact Form
│   │   ├── Name Input
│   │   ├── Email Input
│   │   ├── Message Textarea
│   │   └── Submit Button
│   └── Contact Details
│       ├── Email
│       ├── Phone
│       └── Location
│
└── Footer
    ├── Social Links
    ├── Resume Download
    └── Copyright
```

### State Management

**Local State (useState):**
- Form inputs in Contact component
- Mobile menu toggle in Navbar
- Project category filter
- Theme toggle state

**Context API:**
- Theme management (ThemeProvider)
- Toast notifications

**React Query:**
- Contact form submission
- Potential future API calls

**localStorage:**
- Theme preference persistence
- Key: `vite-ui-theme` (values: "light" | "dark")

### Routing Strategy

**Hash-based Navigation:**
```typescript
// Section IDs for smooth scrolling
#home      → Hero section
#about     → About section
#projects  → Projects section
#blogs     → Blogs section
#contact   → Contact section
```

**React Router:**
```typescript
/          → Index page (all sections)
/*         → Fallback to Index
```

---

## Features

### Implemented Features

#### 1. Responsive Navigation
- **Mobile**: Hamburger menu with slide-in drawer
- **Desktop**: Horizontal nav with smooth scroll
- **Scroll Detection**: Changes style on scroll
- **Active Links**: Highlights current section

#### 2. Dark/Light Theme
- **Toggle**: Fixed position button (bottom-right)
- **Persistence**: Saves preference to localStorage
- **System Integration**: Can detect OS preference
- **Smooth Transition**: All elements transition smoothly

#### 3. Hero Section
- **Responsive Layout**: Grid system (1 col mobile, 2 col desktop)
- **Dynamic Content**: Pulls from portfolio.json
- **CTA Buttons**: "View My Work" + Resume download (commented)
- **Image Support**: Placeholder for profile image
- **3D Model Ready**: Three.js code prepared but commented

#### 4. About Section
- **Professional Summary**: Rich HTML support in text
- **Skill Categories**: 7 categories displayed
  - Languages
  - Databases
  - Frontend Frameworks
  - Backend Frameworks
  - DevOps
  - Tools
  - Technologies
- **Animated Progress Bars**: Shows skill percentages
- **Technology Tags**: Lists specific technologies

#### 5. Projects Portfolio
- **Category Filtering**: All, Frontend, Backend, Full Stack
- **3D Card Effects**: Mouse-based perspective transforms
- **Glassmorphism Cards**: Backdrop blur effects
- **Tech Stack Display**: Technology badges
- **Links**: GitHub & Live demo (currently placeholders)
- **Hover Animations**: Scale & lift effects

#### 6. Blog Section
- **Card Layout**: Grid of blog articles
- **Metadata**: Date, read time, description
- **Images**: Support for blog thumbnails
- **Links**: Currently placeholder "#"

#### 7. Contact Form
- **Form Fields**: Name, Email, Message
- **Validation**: React Hook Form + Zod schema
- **Backend Integration**: Supabase database
- **Email Notifications**: Via Resend API
- **IP Tracking**: Stores user IP address
- **User Agent**: Captures browser info
- **Toast Feedback**: Success/error messages
- **Contact Details Display**: Email, phone, location with map link

#### 8. Social Integration
- **GitHub**: Profile link
- **LinkedIn**: Profile link
- **Twitter**: Profile link
- **Resume Download**: PDF file download

#### 9. Animations
- **Scroll Animations**: Intersection Observer triggers
- **Hover Effects**: 3D transforms, scale, shadows
- **Loading States**: Smooth transitions
- **Page Transitions**: Fade-in effects

### Partially Implemented

#### 10. 3D Model Viewer
- **Status**: Code present but commented out
- **Technology**: Three.js + GLTFLoader
- **Features Ready**:
  - Model loading (GLB format)
  - Interactive rotation (mouse drag)
  - Auto-rotation when idle
  - Optimized lighting setup
  - Responsive canvas sizing
- **Files Available**:
  - `model.glb` (4.1MB)
  - `modelwithanimation.glb` (4.2MB)

**To Enable:**
Uncomment lines 2-126 in `src/components/Hero.tsx`

### Not Yet Implemented

- **Authentication System**: Supabase Auth UI installed but not integrated
- **Blog Routing**: Individual blog post pages
- **Project Detail Pages**: Detailed project views
- **Real Project Links**: GitHub and live demo URLs
- **Real Blog Links**: Actual blog post URLs
- **Charts/Analytics**: Recharts library installed but unused
- **Resume Upload**: Dynamic resume management

---

## Configuration

### Vite Configuration (`vite.config.ts`)

```typescript
export default defineConfig({
  server: {
    host: "::",    // Listen on all interfaces
    port: 8080,    // Development server port
  },
  plugins: [
    react(),                    // React SWC plugin
    componentTagger(),          // Lovable development tagger
  ],
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "./src"),  // Import alias
    },
  },
});
```

### Tailwind Configuration (`tailwind.config.ts`)

**Key Customizations:**
- **Dark Mode**: Class-based (`class` strategy)
- **Custom Colors**: Wildflower palette + semantic colors
- **Custom Fonts**: Inter + SF Pro Display
- **Animations**: float, fade-in-up, accordion
- **Plugins**: tailwindcss-animate

### TypeScript Configuration

**Path Aliases:**
```json
{
  "paths": {
    "@/*": ["./src/*"]
  }
}
```

**Usage Example:**
```typescript
import Hero from '@/components/Hero';
import portfolioData from '@/data/portfolio.json';
```

### ESLint Configuration

**Rules:**
- React Hooks rules enforced
- React Refresh patterns
- TypeScript strict mode

### shadcn/ui Configuration (`components.json`)

```json
{
  "style": "default",
  "rsc": false,
  "tsx": true,
  "tailwind": {
    "config": "tailwind.config.ts",
    "css": "src/index.css",
    "baseColor": "slate",
    "cssVariables": true
  },
  "aliases": {
    "components": "@/components",
    "utils": "@/lib/utils"
  }
}
```

---

## Deployment

### Current Setup: GitHub Pages

**Workflow File:** `.github/workflows/nextjs.yml`

**⚠️ CRITICAL ISSUE:** The workflow references Next.js commands but this is a Vite project!

**Current (Incorrect):**
```yaml
- name: Build with Next.js
  run: npx next build

- name: Upload artifact
  uses: actions/upload-pages-artifact@v3
  with:
    path: ./out  # Next.js output directory
```

**Should Be (Correct for Vite):**
```yaml
- name: Build with Vite
  run: npm run build

- name: Upload artifact
  uses: actions/upload-pages-artifact@v3
  with:
    path: ./dist  # Vite output directory
```

### Deployment Process

1. **Trigger**: Push to `master` branch
2. **Build**: Runs build command (needs fixing)
3. **Upload**: Uploads artifact to GitHub Pages
4. **Deploy**: Deploys to GitHub Pages environment

### Manual Deployment

```bash
# Build production bundle
npm run build

# Preview build locally
npm run preview

# Commit changes
git add .
git commit -m "Your commit message"

# Push to master (triggers deployment)
git push origin master
```

### Deployment Checklist

- [ ] Update portfolio.json with real data
- [ ] Replace placeholder images
- [ ] Add real project links
- [ ] Add real blog links
- [ ] Fix GitHub workflow (Vite commands)
- [ ] Test all forms and links
- [ ] Verify Supabase connection
- [ ] Test email notifications
- [ ] Check mobile responsiveness
- [ ] Verify dark mode on all sections
- [ ] Test 3D model performance (if enabled)

---

## Known Issues

### 1. GitHub Workflow Mismatch
**Severity:** High
**Issue:** Workflow uses Next.js commands for a Vite project
**Impact:** Build may fail or use incorrect output directory
**Fix Required:** Update `.github/workflows/nextjs.yml`

```yaml
# Change line 30
static_site_generator: next
# To:
static_site_generator: vite  # Or remove this line

# Change line 33
run: npx next build
# To:
run: npm run build

# Change line 38
path: ./out
# To:
path: ./dist
```

### 2. 3D Model Commented Out
**Severity:** Low
**Issue:** Three.js 3D model code is present but disabled
**Impact:** Missing visual feature, large GLB files unused
**Options:**
- Enable the 3D model (uncomment Hero.tsx lines 2-126)
- Remove Three.js dependencies if not needed
- Remove GLB files to reduce repo size

### 3. Placeholder Content
**Severity:** Medium
**Issue:** Many links point to "#" placeholder
**Affected:**
- Blog post links
- Project GitHub URLs
- Project live demo URLs
**Fix Required:** Update portfolio.json with real URLs

### 4. Unused Dependencies
**Severity:** Low
**Issue:** Some installed packages are not used
**Examples:**
- Recharts (data visualization library)
- Some Supabase Auth components
- React Resizable Panels
- Input OTP
**Impact:** Larger bundle size
**Fix:** Remove unused dependencies or implement features

### 5. Resume Download Button Commented
**Severity:** Low
**Issue:** Resume download button in Hero is commented out (lines 154-161)
**Impact:** Users can only download from Footer
**Fix:** Uncomment or remove the dead code

### 6. Missing Environment Variables Template
**Severity:** Medium
**Issue:** No `.env.example` file for developers
**Impact:** New developers don't know what env vars are needed
**Fix:** Create `.env.example` with placeholder values

### 7. No Loading States
**Severity:** Low
**Issue:** Contact form has no loading spinner during submission
**Impact:** Poor UX on slow networks
**Fix:** Add loading state to submit button

### 8. No Error Boundaries
**Severity:** Medium
**Issue:** No React Error Boundaries implemented
**Impact:** White screen if any component crashes
**Fix:** Add Error Boundary wrapper components

---

## Improvement Roadmap

### Phase 1: Critical Fixes (Priority: High)

1. **Fix GitHub Workflow**
   - Update to Vite build commands
   - Test deployment pipeline
   - Verify artifact upload

2. **Environment Setup**
   - Create `.env.example` file
   - Document all required env variables
   - Add environment validation

3. **Content Updates**
   - Replace all placeholder content
   - Add real project URLs
   - Update blog links
   - Replace placeholder images

4. **Error Handling**
   - Add Error Boundaries
   - Improve form validation messages
   - Add loading states to forms
   - Handle network errors gracefully

### Phase 2: Enhanced Functionality (Priority: Medium)

5. **Enable 3D Model**
   - Uncomment Three.js code
   - Test performance on mobile
   - Add loading indicator
   - Optimize model file size
   - Add fallback for low-end devices

6. **Blog System**
   - Create blog post pages
   - Add routing for individual posts
   - Implement markdown support
   - Add blog search/filter
   - Add pagination

7. **Project Details**
   - Create project detail pages
   - Add image galleries
   - Add technology deep-dives
   - Include challenges & solutions
   - Add testimonials/reviews

8. **Enhanced Contact**
   - Add form rate limiting
   - Add CAPTCHA (prevent spam)
   - Add file upload for resumes
   - Add calendar integration (scheduling)
   - Email confirmation to sender

9. **Performance Optimization**
   - Implement lazy loading
   - Add image optimization
   - Code splitting
   - Reduce bundle size
   - Add service worker (PWA)

### Phase 3: Advanced Features (Priority: Low-Medium)

10. **Analytics Integration**
    - Add Google Analytics
    - Track user interactions
    - Add Hotjar or similar
    - Create analytics dashboard

11. **SEO Optimization**
    - Add meta tags
    - Implement JSON-LD schema
    - Create sitemap.xml
    - Add robots.txt
    - Optimize for social sharing (Open Graph)

12. **Accessibility (a11y)**
    - Add ARIA labels
    - Keyboard navigation improvements
    - Screen reader optimization
    - Color contrast verification
    - Add skip links

13. **Advanced Animations**
    - Page transition animations
    - Scroll-triggered animations
    - Parallax effects
    - Cursor follower effects
    - Loading animations

14. **Authentication System**
    - Implement Supabase Auth
    - Add admin dashboard
    - Content management system
    - Dynamic portfolio updates
    - Blog post creation interface

15. **Data Visualization**
    - Implement Recharts
    - Add skill proficiency graphs
    - Project timeline visualization
    - GitHub contribution graph
    - Analytics charts

### Phase 4: Advanced Enhancements (Priority: Low)

16. **Internationalization (i18n)**
    - Multi-language support
    - Language switcher
    - Translated content
    - RTL support

17. **Advanced Search**
    - Full-text search
    - Search across projects/blogs
    - Autocomplete suggestions
    - Search analytics

18. **Interactive Features**
    - Live chat integration
    - Newsletter subscription
    - Comments system for blogs
    - Reactions/likes
    - Share buttons

19. **Content Features**
    - Case studies
    - Video portfolio
    - Testimonials carousel
    - Client logos
    - Skills certifications

20. **Technical Enhancements**
    - GraphQL API integration
    - Real-time updates (WebSockets)
    - Offline mode (PWA)
    - Push notifications
    - Dark/light/auto theme detection

---

## Best Practices

### Code Quality

**Component Structure:**
```typescript
// 1. Imports
import { useState } from 'react';
import { Button } from '@/components/ui/button';

// 2. Types/Interfaces
interface ComponentProps {
  title: string;
  onSubmit: () => void;
}

// 3. Component
const Component = ({ title, onSubmit }: ComponentProps) => {
  // 4. Hooks
  const [isOpen, setIsOpen] = useState(false);

  // 5. Handlers
  const handleClick = () => {
    // Logic here
  };

  // 6. Render
  return (
    <div>
      {/* JSX */}
    </div>
  );
};

// 7. Export
export default Component;
```

**Styling Conventions:**
```typescript
// ✅ Good: Semantic class names
<div className="flex items-center justify-between gap-4 p-6">

// ✅ Good: Responsive design
<div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3">

// ✅ Good: Dark mode support
<div className="bg-white dark:bg-wildflower-dark">

// ❌ Avoid: Inline styles (unless dynamic)
<div style={{ color: 'red' }}>
```

**Data Fetching:**
```typescript
// ✅ Good: Use React Query
const { data, isLoading, error } = useQuery({
  queryKey: ['contacts'],
  queryFn: fetchContacts
});

// ✅ Good: Handle loading and error states
if (isLoading) return <Spinner />;
if (error) return <ErrorMessage error={error} />;
```

### Performance

**Image Optimization:**
- Use WebP format with fallbacks
- Lazy load images below fold
- Provide width/height to prevent layout shift
- Use responsive images with srcset

**Code Splitting:**
```typescript
// Use React.lazy for route-based splitting
const BlogPost = lazy(() => import('./pages/BlogPost'));
```

**Bundle Size:**
- Remove unused dependencies
- Use tree-shaking
- Analyze bundle with `vite-bundle-visualizer`

### Security

**Environment Variables:**
- Never commit `.env` file
- Use `VITE_` prefix for client-side vars
- Keep API keys server-side when possible

**Form Validation:**
- Always validate on client AND server
- Sanitize user inputs
- Use Zod schemas

**Database Security:**
- Enable Row Level Security (RLS)
- Use proper authentication
- Validate data before insertion

### Accessibility

**Semantic HTML:**
```typescript
// ✅ Good
<nav>
  <ul>
    <li><a href="#home">Home</a></li>
  </ul>
</nav>

// ❌ Avoid
<div className="nav">
  <div onClick={goHome}>Home</div>
</div>
```

**ARIA Labels:**
```typescript
<button aria-label="Close menu" onClick={closeMenu}>
  <X />
</button>
```

**Keyboard Navigation:**
- All interactive elements should be keyboard accessible
- Implement proper focus states
- Use `tabIndex` appropriately

---

## Maintenance

### Regular Tasks

**Weekly:**
- Review contact form submissions
- Check error logs in Supabase
- Monitor website performance
- Update blog content

**Monthly:**
- Update dependencies (`npm outdated`)
- Review analytics data
- Check broken links
- Backup database

**Quarterly:**
- Security audit
- Performance audit
- SEO audit
- Accessibility audit
- Content refresh

### Dependency Updates

```bash
# Check outdated packages
npm outdated

# Update minor/patch versions
npm update

# Update major versions (carefully)
npm install package@latest

# Test after updates
npm run build
npm run preview
```

### Backup Strategy

**Code:**
- GitHub repository (already backed up)
- Local backups of important branches

**Data:**
- Regular Supabase database exports
- Download contact form data
- Backup portfolio.json changes

**Assets:**
- Keep original high-res images
- Version control for design files
- Backup 3D models source files

---

## Contact & Support

**Developer:** Akhil Parekh
**Email:** parekhkahil11@gmail.com
**GitHub:** https://github.com/parekhakhil
**LinkedIn:** https://linkedin.com/in/parekhakhil

---

## Additional Resources

### Documentation Links

- **React:** https://react.dev
- **TypeScript:** https://www.typescriptlang.org
- **Vite:** https://vitejs.dev
- **Tailwind CSS:** https://tailwindcss.com
- **shadcn/ui:** https://ui.shadcn.com
- **Framer Motion:** https://www.framer.com/motion
- **Supabase:** https://supabase.com/docs
- **Three.js:** https://threejs.org/docs

### Useful Commands

```bash
# Add new shadcn/ui component
npx shadcn-ui@latest add [component-name]

# Generate Supabase types
supabase gen types typescript --project-id [project-ref] > src/integrations/supabase/types.ts

# Analyze bundle size
npm run build -- --mode=analyze

# Run production build locally
npm run build && npm run preview
```

---

## Changelog

### Current Version: 0.0.0

**Initial Release:**
- Portfolio website created with Lovable
- React + TypeScript + Vite setup
- Supabase backend integration
- Contact form with email notifications
- Dark/light theme support
- Responsive design
- 49 shadcn/ui components
- 3D model support (prepared)

---

## License

This project is private and proprietary to Akhil Parekh. All rights reserved.

---

**Last Updated:** November 28, 2025
**Documentation Version:** 1.0.0
**Analyzed by:** Claude (Anthropic AI)
