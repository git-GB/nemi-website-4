# Custom Branding Guide

This guide shows you how to customize the Payload CMS admin interface with your own branding, colors, and styling.

## 🎨 Overview

Payload CMS allows extensive customization of the admin interface, including:
- Custom colors and themes
- Logo and branding elements
- Typography and spacing
- Component styling
- Dark/light mode support

## 🎯 What You'll Learn

- How to apply custom colors to the admin interface
- Creating and implementing custom logos
- Styling different admin components
- Setting up responsive design
- Implementing dark mode support

## 🚀 Step 1: Basic Configuration

### 1.1 Update Payload Config

First, update your `payload.config.ts` to include basic branding:

```typescript
export default buildConfig({
  admin: {
    user: Users.slug,
    meta: {
      titleSuffix: '- Your Company Admin',
    },
    // Add custom components if you have logo files
    components: {
      graphics: {
        Logo: '/images/your-logo.svg',
        Icon: '/images/your-icon.svg',
      },
    },
  },
  // ... rest of your config
})
```

### 1.2 Create Admin CSS File

Create `styles/admin.css` for your custom styling:

```css
/* Your Custom Admin Styling */
```

## 🎨 Step 2: Color System Setup

### 2.1 Define Your Brand Colors

Start by defining your brand colors as CSS variables:

```css
/* styles/admin.css */

/* Brand Color Variables */
:root {
  /* Primary Brand Colors */
  --brand-primary: #f97316;        /* Orange */
  --brand-secondary: #ea580c;      /* Dark Orange */
  --brand-accent: #fb923c;         /* Light Orange */
  
  /* Neutral Colors */
  --brand-dark: #1f2937;           /* Dark Grey */
  --brand-dark-light: #374151;     /* Medium Dark Grey */
  --brand-dark-lighter: #4b5563;   /* Lighter Dark Grey */
  --brand-white: #ffffff;          /* Pure White */
  --brand-light: #f9fafb;          /* Off White */
  --brand-border: #e5e7eb;         /* Light Border */
}
```

### 2.2 Override Payload Theme Colors

Map your brand colors to Payload's theme system:

```css
/* Override Payload's default theme colors */
[data-theme="light"] {
  /* Elevation colors (backgrounds) */
  --theme-elevation-0: var(--brand-white);
  --theme-elevation-50: var(--brand-light);
  --theme-elevation-100: #f3f4f6;
  --theme-elevation-200: var(--brand-border);
  --theme-elevation-300: #d1d5db;
  --theme-elevation-400: #9ca3af;
  --theme-elevation-500: var(--brand-dark-lighter);
  --theme-elevation-600: var(--brand-dark-light);
  --theme-elevation-700: var(--brand-dark);
  --theme-elevation-800: #111827;
  --theme-elevation-900: #000000;
  --theme-elevation-1000: #000000;
  
  /* Success colors (using your primary brand) */
  --theme-success-50: #fff7ed;
  --theme-success-100: #ffedd5;
  --theme-success-200: #fed7aa;
  --theme-success-300: #fdba74;
  --theme-success-400: #fb923c;
  --theme-success-500: var(--brand-primary);
  --theme-success-600: var(--brand-secondary);
  --theme-success-700: #c2410c;
  --theme-success-800: #9a3412;
  --theme-success-900: #7c2d12;
  
  /* Warning colors (using your accent) */
  --theme-warning-50: #fff7ed;
  --theme-warning-100: #ffedd5;
  --theme-warning-200: #fed7aa;
  --theme-warning-300: #fdba74;
  --theme-warning-400: #fb923c;
  --theme-warning-500: var(--brand-primary);
  --theme-warning-600: var(--brand-secondary);
  --theme-warning-700: #c2410c;
  --theme-warning-800: #9a3412;
  --theme-warning-900: #7c2d12;
  
  /* Error colors (using your dark brand) */
  --theme-error-50: #f9fafb;
  --theme-error-100: #f3f4f6;
  --theme-error-200: #e5e7eb;
  --theme-error-300: #d1d5db;
  --theme-error-400: #9ca3af;
  --theme-error-500: var(--brand-dark-lighter);
  --theme-error-600: var(--brand-dark-light);
  --theme-error-700: var(--brand-dark);
  --theme-error-800: #111827;
  --theme-error-900: #000000;
  
  /* Text colors */
  --theme-text-primary: var(--brand-dark);
  --theme-text-secondary: var(--brand-dark-lighter);
  --theme-text-tertiary: #9ca3af;
  
  /* Background colors */
  --theme-bg-primary: var(--brand-white);
  --theme-bg-secondary: var(--brand-light);
  --theme-bg-tertiary: #f3f4f6;
  
  /* Border colors */
  --theme-border-color: var(--brand-border);
  --theme-border-color-light: #f3f4f6;
}
```

## 🎨 Step 3: Header and Navigation Styling

### 3.1 Custom Header

Style the main navigation header:

```css
/* Custom Header Styling */
.nav {
  background: linear-gradient(135deg, var(--brand-primary) 0%, var(--brand-secondary) 100%);
  border-bottom: 3px solid var(--brand-accent);
  box-shadow: 0 2px 8px rgba(249, 115, 22, 0.2);
}

.nav__brand h1 {
  color: var(--brand-white);
  font-weight: 700;
  font-size: 1.25rem;
  text-shadow: 0 1px 2px rgba(0, 0, 0, 0.1);
}
```

### 3.2 Custom Logo

Create a CSS-based logo if you don't have image files:

```css
/* Custom Logo Styling */
.nav__brand {
  display: flex;
  align-items: center;
  gap: 0.75rem;
  position: relative;
}

.nav__brand::before {
  content: "K"; /* Replace with your company initial */
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 32px;
  height: 32px;
  background: var(--brand-white);
  color: var(--brand-primary);
  border-radius: 8px;
  font-weight: 900;
  font-size: 1.25rem;
  margin-right: 0.5rem;
  box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
}

.nav__brand img {
  height: 32px;
  width: auto;
  max-width: 120px;
}
```

### 3.3 Sidebar Navigation

Style the sidebar navigation:

```css
/* Custom Sidebar Styling */
.nav__group {
  background: var(--brand-white);
  border-right: 1px solid var(--brand-border);
  box-shadow: 2px 0 8px rgba(0, 0, 0, 0.05);
}

.nav__group-item {
  color: var(--brand-dark);
  transition: all 0.3s ease;
  font-weight: 500;
}

.nav__group-item:hover {
  background: var(--brand-primary);
  color: var(--brand-white);
  transform: translateX(4px);
  box-shadow: 0 2px 8px rgba(249, 115, 22, 0.3);
}

.nav__group-item--active {
  background: var(--brand-primary);
  color: var(--brand-white);
  border-left: 4px solid var(--brand-accent);
  box-shadow: 0 2px 8px rgba(249, 115, 22, 0.3);
}
```

## 🎨 Step 4: Button and Form Styling

### 4.1 Custom Buttons

Style primary and secondary buttons:

```css
/* Custom Button Styling */
.btn--style-primary {
  background: var(--brand-primary);
  border-color: var(--brand-primary);
  color: var(--brand-white);
  font-weight: 600;
  border-radius: 8px;
  transition: all 0.3s ease;
}

.btn--style-primary:hover {
  background: var(--brand-secondary);
  border-color: var(--brand-secondary);
  transform: translateY(-2px);
  box-shadow: 0 6px 20px rgba(249, 115, 22, 0.4);
}

.btn--style-secondary {
  background: var(--brand-dark);
  border-color: var(--brand-dark);
  color: var(--brand-white);
  font-weight: 600;
  border-radius: 8px;
  transition: all 0.3s ease;
}

.btn--style-secondary:hover {
  background: var(--brand-dark-light);
  border-color: var(--brand-dark-light);
  transform: translateY(-2px);
  box-shadow: 0 6px 20px rgba(31, 41, 55, 0.4);
}
```

### 4.2 Form Elements

Style form inputs and fields:

```css
/* Custom Form Styling */
.field-type-text input:focus,
.field-type-textarea textarea:focus,
.field-type-email input:focus {
  border-color: var(--brand-primary);
  box-shadow: 0 0 0 3px rgba(249, 115, 22, 0.15);
  outline: none;
}

input[type="text"]:focus,
input[type="email"]:focus,
input[type="password"]:focus,
textarea:focus,
select:focus {
  border-color: var(--brand-primary);
  box-shadow: 0 0 0 3px rgba(249, 115, 22, 0.15);
  outline: none;
}

input[type="checkbox"],
input[type="radio"] {
  accent-color: var(--brand-primary);
}
```

## 🎨 Step 5: Table and Data Display

### 5.1 Custom Tables

Style data tables:

```css
/* Custom Table Styling */
.table {
  border-radius: 12px;
  overflow: hidden;
  box-shadow: 0 4px 6px rgba(0, 0, 0, 0.05);
}

.table th {
  background: linear-gradient(135deg, var(--brand-primary) 0%, var(--brand-secondary) 100%);
  color: var(--brand-white);
  font-weight: 700;
  text-transform: uppercase;
  font-size: 0.875rem;
  letter-spacing: 0.05em;
  padding: 1rem;
}

.table tr:nth-child(even) {
  background: var(--brand-light);
}

.table tr:hover {
  background: rgba(249, 115, 22, 0.08);
  transform: scale(1.01);
  transition: all 0.2s ease;
}
```

### 5.2 Status Badges

Style status indicators:

```css
/* Custom Status Badges */
.badge--style-success {
  background: var(--brand-primary);
  color: var(--brand-white);
  font-weight: 600;
  border-radius: 20px;
  padding: 0.25rem 0.75rem;
}

.badge--style-warning {
  background: var(--brand-accent);
  color: var(--brand-white);
  font-weight: 600;
  border-radius: 20px;
  padding: 0.25rem 0.75rem;
}

.badge--style-error {
  background: var(--brand-dark);
  color: var(--brand-white);
  font-weight: 600;
  border-radius: 20px;
  padding: 0.25rem 0.75rem;
}
```

## 🎨 Step 6: Cards and Layout Components

### 6.1 Custom Cards

Style content cards:

```css
/* Custom Card Styling */
.card {
  border: 1px solid var(--brand-border);
  border-radius: 8px;
  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.1);
  transition: all 0.2s ease;
}

.card:hover {
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
  transform: translateY(-2px);
}
```

### 6.2 Loading States

Style loading indicators:

```css
/* Custom Loading Spinner */
.spinner {
  border-color: var(--brand-primary);
  border-top-color: transparent;
  border-width: 3px;
}

.loading-spinner {
  width: 2rem;
  height: 2rem;
  border: 2px solid var(--brand-border);
  border-top: 2px solid var(--brand-primary);
  border-radius: 50%;
  animation: spin 1s linear infinite;
  margin-right: 0.75rem;
}

@keyframes spin {
  0% { transform: rotate(0deg); }
  100% { transform: rotate(360deg); }
}
```

## 🎨 Step 7: Typography and Text

### 7.1 Custom Typography

Style headings and text:

```css
/* Custom Typography */
h1, h2, h3, h4, h5, h6 {
  color: var(--brand-dark);
  font-weight: 700;
}

h1 {
  color: var(--brand-primary);
  font-size: 2rem;
  margin-bottom: 1rem;
}

h2 {
  color: var(--brand-secondary);
  font-size: 1.5rem;
  margin-bottom: 0.75rem;
}

/* Custom Code Blocks */
code {
  background: var(--brand-light);
  color: var(--brand-primary);
  padding: 0.25rem 0.5rem;
  border-radius: 6px;
  font-family: 'Monaco', 'Menlo', 'Ubuntu Mono', monospace;
  font-weight: 600;
}

/* Custom Link Styling */
a {
  color: var(--brand-primary);
  text-decoration: none;
  transition: color 0.3s ease;
  font-weight: 500;
}

a:hover {
  color: var(--brand-secondary);
  text-decoration: underline;
}
```

## 🎨 Step 8: Scrollbars and UI Elements

### 8.1 Custom Scrollbars

Style scrollbars to match your brand:

```css
/* Custom Scrollbar */
::-webkit-scrollbar {
  width: 8px;
}

::-webkit-scrollbar-track {
  background: var(--brand-light);
}

::-webkit-scrollbar-thumb {
  background: var(--brand-primary);
  border-radius: 4px;
}

::-webkit-scrollbar-thumb:hover {
  background: var(--brand-secondary);
}
```

### 8.2 Focus States

Style focus indicators:

```css
/* Custom Focus States */
*:focus {
  outline: 2px solid var(--brand-primary);
  outline-offset: 2px;
}
```

## 🌙 Step 9: Dark Mode Support

### 9.1 Dark Mode Variables

Add dark mode support:

```css
/* Dark Mode Support */
@media (prefers-color-scheme: dark) {
  :root {
    --theme-elevation-0: var(--brand-dark);
    --theme-elevation-50: var(--brand-dark-light);
    --theme-elevation-100: var(--brand-dark-lighter);
    --theme-elevation-200: #6b7280;
    --theme-elevation-300: #9ca3af;
    --theme-elevation-400: #d1d5db;
    --theme-elevation-500: #e5e7eb;
    --theme-elevation-600: #f3f4f6;
    --theme-elevation-700: #f9fafb;
    --theme-elevation-800: var(--brand-white);
    --theme-elevation-900: var(--brand-white);
    --theme-elevation-1000: var(--brand-white);
  }
  
  .nav {
    background: linear-gradient(135deg, var(--brand-secondary) 0%, var(--brand-primary) 100%);
  }
  
  .card {
    background: var(--brand-dark-light);
    border-color: var(--brand-dark-lighter);
  }
  
  .table th {
    background: linear-gradient(135deg, var(--brand-secondary) 0%, var(--brand-primary) 100%);
  }
  
  .table tr:nth-child(even) {
    background: var(--brand-dark-light);
  }
  
  .nav__group {
    background: var(--brand-dark);
  }
  
  .nav__group-item {
    color: var(--brand-white);
  }
}
```

## 📱 Step 10: Responsive Design

### 10.1 Mobile Optimization

Add responsive styles:

```css
/* Responsive Design */
@media (max-width: 768px) {
  .nav__brand h1 {
    font-size: 1rem;
  }
  
  .nav__brand::before {
    width: 24px;
    height: 24px;
    font-size: 1rem;
  }
  
  .table {
    font-size: 0.875rem;
  }
  
  .card {
    margin: 0.5rem;
  }
}
```

## 🎨 Step 11: Advanced Customizations

### 11.1 Custom Animations

Add smooth animations:

```css
/* Custom Animations */
.page-transition-enter {
  opacity: 0;
  transform: translateY(20px);
}

.page-transition-enter-active {
  opacity: 1;
  transform: translateY(0);
  transition: opacity 300ms, transform 300ms;
}

/* Hover Effects */
.btn--style-primary,
.btn--style-secondary {
  transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
}

.btn--style-primary:hover,
.btn--style-secondary:hover {
  transform: translateY(-2px);
  box-shadow: 0 10px 25px rgba(0, 0, 0, 0.15);
}
```

### 11.2 Custom File Upload

Style file upload areas:

```css
/* Custom File Upload */
.file-upload {
  border: 2px dashed var(--brand-border);
  border-radius: 8px;
  padding: 2rem;
  text-align: center;
  transition: all 0.2s ease;
}

.file-upload:hover {
  border-color: var(--brand-primary);
  background: rgba(249, 115, 22, 0.05);
}
```

## 🎨 Step 12: Toast Notifications

### 12.1 Custom Toast Styles

Style notification messages:

```css
/* Custom Toast Notifications */
.toast--style-success {
  background: var(--brand-primary);
  color: var(--brand-white);
  border-radius: 8px;
  box-shadow: 0 4px 12px rgba(249, 115, 22, 0.3);
}

.toast--style-error {
  background: var(--brand-dark);
  color: var(--brand-white);
  border-radius: 8px;
  box-shadow: 0 4px 12px rgba(31, 41, 55, 0.3);
}
```

## 🎨 Step 13: Pagination and Navigation

### 13.1 Custom Pagination

Style pagination controls:

```css
/* Custom Pagination */
.pagination {
  display: flex;
  gap: 0.5rem;
  align-items: center;
}

.pagination button {
  padding: 0.5rem 0.75rem;
  border: 1px solid var(--brand-border);
  background: var(--brand-white);
  color: var(--brand-dark);
  border-radius: 6px;
  transition: all 0.2s ease;
}

.pagination button:hover {
  background: var(--brand-primary);
  color: var(--brand-white);
  border-color: var(--brand-primary);
}

.pagination button.active {
  background: var(--brand-primary);
  color: var(--brand-white);
  border-color: var(--brand-primary);
}
```

## 🎨 Step 14: Breadcrumbs and Navigation

### 14.1 Custom Breadcrumbs

Style breadcrumb navigation:

```css
/* Custom Breadcrumb */
.breadcrumb {
  display: flex;
  align-items: center;
  gap: 0.5rem;
  color: var(--brand-dark-lighter);
  font-size: 0.875rem;
}

.breadcrumb a {
  color: var(--brand-primary);
  text-decoration: none;
}

.breadcrumb a:hover {
  color: var(--brand-secondary);
  text-decoration: underline;
}

.breadcrumb-separator {
  color: var(--brand-dark-lighter);
}
```

## 🎨 Step 15: Empty States and Error Handling

### 15.1 Custom Empty States

Style empty state messages:

```css
/* Custom Empty State */
.empty-state {
  text-align: center;
  padding: 3rem 1rem;
  color: var(--brand-dark-lighter);
}

.empty-state h3 {
  color: var(--brand-dark);
  margin-bottom: 0.5rem;
}

.empty-state p {
  margin-bottom: 1.5rem;
}

/* Custom Error State */
.error-state {
  text-align: center;
  padding: 2rem;
  color: var(--brand-dark);
}

.error-state h3 {
  color: var(--brand-dark);
  margin-bottom: 0.5rem;
}

/* Custom Success State */
.success-state {
  text-align: center;
  padding: 2rem;
  color: var(--brand-primary);
}

.success-state h3 {
  color: var(--brand-primary);
  margin-bottom: 0.5rem;
}
```

## 🎨 Step 16: Complete Example

Here's a complete example of a branded admin CSS file:

```css
/* Complete Custom Admin Styling */

/* Brand Color Variables */
:root {
  --brand-primary: #f97316;
  --brand-secondary: #ea580c;
  --brand-accent: #fb923c;
  --brand-dark: #1f2937;
  --brand-dark-light: #374151;
  --brand-dark-lighter: #4b5563;
  --brand-white: #ffffff;
  --brand-light: #f9fafb;
  --brand-border: #e5e7eb;
}

/* Override Payload's default theme colors */
[data-theme="light"] {
  --theme-elevation-0: var(--brand-white);
  --theme-elevation-50: var(--brand-light);
  --theme-elevation-100: #f3f4f6;
  --theme-elevation-200: var(--brand-border);
  --theme-elevation-300: #d1d5db;
  --theme-elevation-400: #9ca3af;
  --theme-elevation-500: var(--brand-dark-lighter);
  --theme-elevation-600: var(--brand-dark-light);
  --theme-elevation-700: var(--brand-dark);
  --theme-elevation-800: #111827;
  --theme-elevation-900: #000000;
  --theme-elevation-1000: #000000;
  
  --theme-success-50: #fff7ed;
  --theme-success-100: #ffedd5;
  --theme-success-200: #fed7aa;
  --theme-success-300: #fdba74;
  --theme-success-400: #fb923c;
  --theme-success-500: var(--brand-primary);
  --theme-success-600: var(--brand-secondary);
  --theme-success-700: #c2410c;
  --theme-success-800: #9a3412;
  --theme-success-900: #7c2d12;
  
  --theme-text-primary: var(--brand-dark);
  --theme-text-secondary: var(--brand-dark-lighter);
  --theme-text-tertiary: #9ca3af;
  
  --theme-bg-primary: var(--brand-white);
  --theme-bg-secondary: var(--brand-light);
  --theme-bg-tertiary: #f3f4f6;
  
  --theme-border-color: var(--brand-border);
  --theme-border-color-light: #f3f4f6;
}

/* Custom Header Styling */
.nav {
  background: linear-gradient(135deg, var(--brand-primary) 0%, var(--brand-secondary) 100%);
  border-bottom: 3px solid var(--brand-accent);
  box-shadow: 0 2px 8px rgba(249, 115, 22, 0.2);
}

.nav__brand h1 {
  color: var(--brand-white);
  font-weight: 700;
  font-size: 1.25rem;
  text-shadow: 0 1px 2px rgba(0, 0, 0, 0.1);
}

.nav__brand::before {
  content: "K";
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 32px;
  height: 32px;
  background: var(--brand-white);
  color: var(--brand-primary);
  border-radius: 8px;
  font-weight: 900;
  font-size: 1.25rem;
  margin-right: 0.5rem;
  box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
}

/* Custom Sidebar Styling */
.nav__group {
  background: var(--brand-white);
  border-right: 1px solid var(--brand-border);
  box-shadow: 2px 0 8px rgba(0, 0, 0, 0.05);
}

.nav__group-item {
  color: var(--brand-dark);
  transition: all 0.3s ease;
  font-weight: 500;
}

.nav__group-item:hover {
  background: var(--brand-primary);
  color: var(--brand-white);
  transform: translateX(4px);
  box-shadow: 0 2px 8px rgba(249, 115, 22, 0.3);
}

.nav__group-item--active {
  background: var(--brand-primary);
  color: var(--brand-white);
  border-left: 4px solid var(--brand-accent);
  box-shadow: 0 2px 8px rgba(249, 115, 22, 0.3);
}

/* Custom Button Styling */
.btn--style-primary {
  background: var(--brand-primary);
  border-color: var(--brand-primary);
  color: var(--brand-white);
  font-weight: 600;
  border-radius: 8px;
  transition: all 0.3s ease;
}

.btn--style-primary:hover {
  background: var(--brand-secondary);
  border-color: var(--brand-secondary);
  transform: translateY(-2px);
  box-shadow: 0 6px 20px rgba(249, 115, 22, 0.4);
}

/* Custom Table Styling */
.table {
  border-radius: 12px;
  overflow: hidden;
  box-shadow: 0 4px 6px rgba(0, 0, 0, 0.05);
}

.table th {
  background: linear-gradient(135deg, var(--brand-primary) 0%, var(--brand-secondary) 100%);
  color: var(--brand-white);
  font-weight: 700;
  text-transform: uppercase;
  font-size: 0.875rem;
  letter-spacing: 0.05em;
  padding: 1rem;
}

.table tr:nth-child(even) {
  background: var(--brand-light);
}

.table tr:hover {
  background: rgba(249, 115, 22, 0.08);
  transform: scale(1.01);
  transition: all 0.2s ease;
}

/* Custom Form Styling */
input[type="text"]:focus,
input[type="email"]:focus,
input[type="password"]:focus,
textarea:focus,
select:focus {
  border-color: var(--brand-primary);
  box-shadow: 0 0 0 3px rgba(249, 115, 22, 0.15);
  outline: none;
}

/* Custom Scrollbar */
::-webkit-scrollbar {
  width: 8px;
}

::-webkit-scrollbar-track {
  background: var(--brand-light);
}

::-webkit-scrollbar-thumb {
  background: var(--brand-primary);
  border-radius: 4px;
}

::-webkit-scrollbar-thumb:hover {
  background: var(--brand-secondary);
}

/* Responsive Design */
@media (max-width: 768px) {
  .nav__brand h1 {
    font-size: 1rem;
  }
  
  .nav__brand::before {
    width: 24px;
    height: 24px;
    font-size: 1rem;
  }
  
  .table {
    font-size: 0.875rem;
  }
}

/* Dark Mode Support */
@media (prefers-color-scheme: dark) {
  :root {
    --theme-elevation-0: var(--brand-dark);
    --theme-elevation-50: var(--brand-dark-light);
    --theme-elevation-100: var(--brand-dark-lighter);
    --theme-elevation-200: #6b7280;
    --theme-elevation-300: #9ca3af;
    --theme-elevation-400: #d1d5db;
    --theme-elevation-500: #e5e7eb;
    --theme-elevation-600: #f3f4f6;
    --theme-elevation-700: #f9fafb;
    --theme-elevation-800: var(--brand-white);
    --theme-elevation-900: var(--brand-white);
    --theme-elevation-1000: var(--brand-white);
  }
  
  .nav {
    background: linear-gradient(135deg, var(--brand-secondary) 0%, var(--brand-primary) 100%);
  }
  
  .card {
    background: var(--brand-dark-light);
    border-color: var(--brand-dark-lighter);
  }
  
  .table th {
    background: linear-gradient(135deg, var(--brand-secondary) 0%, var(--brand-primary) 100%);
  }
  
  .table tr:nth-child(even) {
    background: var(--brand-dark-light);
  }
  
  .nav__group {
    background: var(--brand-dark);
  }
  
  .nav__group-item {
    color: var(--brand-white);
  }
}
```

## 🎉 Branding Complete!

You now have a fully customized Payload CMS admin interface that matches your brand! The styling includes:

- ✅ Custom color scheme
- ✅ Branded header and navigation
- ✅ Custom buttons and forms
- ✅ Styled tables and data display
- ✅ Responsive design
- ✅ Dark mode support
- ✅ Smooth animations and transitions

## 🔄 Next Steps

1. **Test Your Branding**: Access the admin panel and verify all styling
2. **Fine-tune Colors**: Adjust colors to match your exact brand guidelines
3. **Add Custom Logo**: Replace the CSS logo with your actual logo files
4. **Extend Styling**: Add more custom components as needed

## 🆘 Troubleshooting

Common branding issues:

- **Colors Not Applying**: Check CSS specificity and variable names
- **Logo Not Showing**: Verify file paths and image formats
- **Responsive Issues**: Test on different screen sizes
- **Dark Mode Problems**: Check media query syntax

For more help, see the [Troubleshooting Guide](./troubleshooting.md).

---

Your Payload CMS admin interface now reflects your brand identity and provides a professional, cohesive experience for content creators!
