# Job Finder Platform - Design Guidelines

## Design Approach
**System-Based Approach** inspired by professional job platforms (LinkedIn, Indeed) combined with modern SaaS dashboard aesthetics. Prioritizing clarity, efficiency, and trust-building through clean, professional design patterns.

## Core Design Principles
1. **Professional Trust**: Establish credibility through clean layouts and consistent patterns
2. **Scan-Friendly**: Information hierarchy optimized for quick job discovery
3. **Dual-Purpose Balance**: Cohesive design serving both admin productivity and user exploration
4. **Action-Oriented**: Clear CTAs guiding users toward applications and admins toward management

---

## Color Palette

### Light Mode
- **Primary Brand**: 214 100% 45% (Professional blue - trust and reliability)
- **Primary Hover**: 214 100% 38%
- **Accent**: 142 76% 36% (Success green for active jobs/approvals)
- **Background**: 0 0% 98%
- **Surface**: 0 0% 100%
- **Border**: 220 13% 91%
- **Text Primary**: 222 47% 11%
- **Text Secondary**: 215 16% 47%

### Dark Mode
- **Primary Brand**: 214 100% 55%
- **Primary Hover**: 214 100% 62%
- **Accent**: 142 76% 45%
- **Background**: 222 47% 11%
- **Surface**: 217 33% 17%
- **Border**: 217 33% 25%
- **Text Primary**: 210 40% 98%
- **Text Secondary**: 217 20% 65%

### Status Colors
- **Active/Approved**: 142 76% 36% (green)
- **Pending**: 43 100% 50% (amber)
- **Expired/Rejected**: 0 84% 60% (red)
- **Scholarship**: 262 83% 58% (purple)
- **Internship**: 214 100% 45% (blue)
- **Local Job**: 24 100% 50% (orange)

---

## Typography

### Font Families
- **Primary**: 'Inter', system-ui, -apple-system, sans-serif
- **Headings**: 'Inter', weight 600-700
- **Body**: 'Inter', weight 400-500
- **Monospace**: 'JetBrains Mono' (for job IDs, dates)

### Scale
- **Hero/Landing**: text-5xl md:text-6xl, font-bold
- **Page Titles**: text-3xl md:text-4xl, font-semibold
- **Section Headers**: text-2xl, font-semibold
- **Card Titles**: text-lg md:text-xl, font-semibold
- **Body Text**: text-base, font-normal
- **Meta/Labels**: text-sm, font-medium
- **Captions**: text-xs, text-secondary

---

## Layout System

### Spacing Primitives
Core units: **2, 4, 6, 8, 12, 16** (e.g., p-4, gap-6, my-8, px-16)
- Tight spacing: 2-4 units (cards, lists)
- Standard spacing: 6-8 units (sections, forms)
- Generous spacing: 12-16 units (page sections, hero)

### Grid Systems
- **Dashboard Panels**: 12-column grid with sidebar (w-64 fixed on desktop, hidden on mobile)
- **Job Listings**: Single column mobile, 2-column md, 3-column lg
- **Admin Tables**: Full-width responsive tables with horizontal scroll on mobile
- **Max Container Width**: max-w-7xl mx-auto px-4 md:px-6 lg:px-8

---

## Component Library

### Navigation
**Admin Sidebar**: Fixed left navigation, dark surface, grouped menu items with icons (Dashboard, Jobs, Applications, Settings)
**User Header**: Top sticky navbar, logo left, search center, profile/notifications right
**Breadcrumbs**: Always visible in admin panel for context

### Data Display
**Job Cards**: Elevated cards (shadow-sm hover:shadow-md) with company logo, job title, department badge, type badge, location, deadline, quick actions
**Data Tables**: Striped rows, sortable headers, row actions (edit/delete), pagination
**Statistics Cards**: Numeric highlight, trend indicator, icon, label (dashboard KPIs)
**Status Badges**: Rounded-full px-3 py-1 text-xs with semantic colors

### Forms & Inputs
**Text Inputs**: Outlined style, focus:ring-2 ring-primary, consistent h-11 height
**Select Dropdowns**: Chevron icon, same styling as text inputs
**Rich Text Editor**: For job descriptions (Tiptap or similar)
**File Upload**: Drag-drop zone with preview for resumes/documents
**Filter Panel**: Collapsible on mobile, permanent sidebar on desktop with checkboxes/chips

### Buttons & Actions
**Primary CTA**: bg-primary text-white px-6 py-2.5 rounded-lg hover:bg-primary-hover
**Secondary**: variant="outline" with border-primary text-primary
**Destructive**: bg-red-600 text-white (delete actions)
**Icon Buttons**: w-10 h-10 rounded-full (notifications, menu toggle)

### Overlays
**Modals**: Centered, max-w-2xl, backdrop blur, slide-in animation (job details, confirmations)
**Toasts**: Top-right corner, auto-dismiss, color-coded by type
**Dropdowns**: Shadow-lg, rounded-lg, appear below trigger

---

## Page-Specific Layouts

### Landing Page (Public)
- **Hero**: Full-width gradient background (primary to accent), centered headline "Find Your Next Opportunity", search bar with type/department filters, CTA buttons
- **Featured Jobs**: 3-column grid showcasing latest opportunities
- **Categories**: Department chips with job counts
- **How It Works**: 3-step process with icons
- **Stats Section**: Jobs posted, students helped, success rate
- **CTA Footer**: Sign up prompt with visual distinction

### User Dashboard
- **Search Bar**: Prominent at top with advanced filters (type, department, location, deadline)
- **Saved Jobs**: Quick access panel on right sidebar
- **Job Feed**: Infinite scroll with filter chips, card-based layout
- **Application Status**: Dedicated tab showing applied jobs with status tracking

### Admin Dashboard
- **KPI Cards**: 4-card row (Total Jobs, Active, Applications, Pending Approvals)
- **Charts Section**: Job postings over time, applications by department (Chart.js)
- **Recent Activity**: Table of latest applications/posts
- **Quick Actions**: Floating action button for "Post New Job"

### Job Detail View
- **Header**: Company logo, job title, type/department badges, save/apply actions
- **Two-Column**: Left (description, requirements, benefits), Right (meta info, company details, similar jobs)
- **Application Form**: Inline or modal with resume upload, cover letter

---

## Images

### Hero Section
**Large Hero Image**: Yes - Professional workspace/students collaborating (1920x800px), subtle overlay gradient for text legibility, positioned as background with content overlay

### Additional Images
- **Company Logos**: 80x80px circular avatars in job cards
- **Department Icons**: 24x24px SVG icons (Heroicons) for categories
- **Empty States**: Illustrations for "no jobs found", "no applications"
- **Profile Avatars**: 40x40px circular for user profiles
- **Dashboard Illustrations**: Small accent graphics for KPI cards

---

## Responsive Behavior
- **Mobile**: Single column, bottom tab navigation for users, hamburger menu for admin
- **Tablet**: 2-column grids, collapsible filters
- **Desktop**: Full multi-column layouts, permanent sidebars, hover interactions

## Accessibility
- WCAG AA contrast ratios maintained
- Focus indicators on all interactive elements (ring-2 ring-offset-2)
- Keyboard navigation for forms and tables
- Screen reader labels for icons and actions
- Dark mode toggle respects system preferences