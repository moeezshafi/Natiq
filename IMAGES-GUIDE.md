# Image Assets Guide for SaVo Landing Page

This guide explains what images you need to provide and where to place them.

## 📁 Recommended Folder Structure

```
SaVo/
├── images/
│   ├── logo/
│   │   ├── logo.svg
│   │   ├── logo.png
│   │   └── logo-white.svg
│   ├── dashboard/
│   │   └── dashboard-mockup.png
│   ├── companies/
│   │   ├── company1.png
│   │   ├── company2.png
│   │   ├── company3.png
│   │   ├── company4.png
│   │   └── company5.png
│   ├── integrations/
│   │   ├── salesforce.png
│   │   ├── hubspot.png
│   │   ├── slack.png
│   │   ├── teams.png
│   │   ├── zapier.png
│   │   ├── calendar.png
│   │   ├── zoom.png
│   │   └── whatsapp.png
│   ├── testimonials/
│   │   ├── ahmed.jpg
│   │   ├── khalid.jpg
│   │   ├── fatima.jpg
│   │   ├── marwan.jpg
│   │   ├── aicha.jpg
│   │   └── abdullah.jpg
│   └── og/
│       ├── og-image.jpg
│       └── twitter-card.jpg
└── favicon/
    ├── favicon.ico
    ├── favicon-16x16.png
    ├── favicon-32x32.png
    └── apple-touch-icon.png
```

## 🖼️ Image Specifications

### 1. Logo
**File**: `images/logo/logo.svg` or `logo.png`
- **Format**: SVG (preferred) or PNG with transparency
- **Size**: 200x200px minimum
- **Usage**: Navigation bar, footer
- **Note**: Should work on dark backgrounds

### 2. Dashboard Mockup
**File**: `images/dashboard/dashboard-mockup.png`
- **Format**: PNG or WebP
- **Size**: 1600x1000px recommended
- **Usage**: Hero section preview
- **Note**: Make sure it looks good on dark background

### 3. Company Logos (Trusted By Section)
**Files**: `images/companies/company[1-5].png`
- **Format**: SVG or PNG with transparency
- **Size**: 150x50px (width x height)
- **Count**: 5 logos
- **Usage**: "Trusted by" section below hero
- **Note**: Monochrome or white versions work best

### 4. Integration Logos
**Files**: `images/integrations/[service-name].png`
- **Format**: PNG or SVG
- **Size**: 80x80px
- **Count**: 8 logos recommended
- **Suggested Services**:
  - Salesforce
  - HubSpot
  - Slack
  - Microsoft Teams
  - Zapier
  - Google Calendar
  - Zoom
  - WhatsApp Business
- **Usage**: Integrations section

### 5. Testimonial Photos
**Files**: `images/testimonials/[name].jpg`
- **Format**: JPG or WebP
- **Size**: 400x400px (square)
- **Count**: 6 photos
- **Usage**: Testimonials section
- **Note**: Professional headshots work best

### 6. Social Media / OG Images
**Files**:
- `images/og/og-image.jpg` (1200x630px)
- `images/og/twitter-card.jpg` (1200x600px)
- **Format**: JPG
- **Usage**: Social media sharing previews

### 7. Favicons
**Files**:
- `favicon/favicon.ico` (16x16, 32x32, 48x48 multi-size ICO)
- `favicon/favicon-16x16.png`
- `favicon/favicon-32x32.png`
- `favicon/apple-touch-icon.png` (180x180px)

## 🎨 Design Guidelines

### Color Scheme
Your images should complement these colors:
- **Primary**: #6366F1 (Blue)
- **Secondary**: #8B5CF6 (Purple)
- **Accent**: #EC4899 (Pink)
- **Background**: #0A0A1E (Dark Navy)

### Logo Design Tips
1. Should be visible on dark backgrounds
2. Simple and modern
3. Scalable (vector preferred)
4. Include both icon and text version

### Dashboard Mockup Tips
1. Show your actual product interface
2. Use realistic data
3. Highlight key features
4. Add subtle glow/shadow for depth
5. Remove any sensitive information

### Photo Guidelines
1. Use high-quality images
2. Consistent style across all photos
3. Professional appearance
4. Good lighting
5. Compress images for web (use TinyPNG.com)

## 🔄 Implementing Images in Code

### Logo (Navigation & Footer)
Replace in `index.html` around line 17:

```html
<div class="logo-icon">
    <img src="images/logo/logo.svg" alt="SaVo Logo" width="32" height="32">
</div>
```

### Dashboard Mockup
Replace the `.dashboard-mockup` content around line 110:

```html
<div class="dashboard-mockup">
    <img src="images/dashboard/dashboard-mockup.png"
         alt="SaVo Dashboard"
         loading="lazy">
</div>
```

### Company Logos
Update each logo around line 95:

```html
<div class="company-logo">
    <img src="images/companies/company1.png"
         alt="Company Name"
         height="40">
</div>
```

### Integration Icons
Update around line 580:

```html
<div class="integration-icon">
    <img src="images/integrations/salesforce.png"
         alt="Salesforce"
         width="48"
         height="48">
</div>
```

### Testimonial Photos
Update around line 620:

```html
<div class="author-avatar">
    <img src="images/testimonials/ahmed.jpg"
         alt="Ahmed Al-Rashid">
</div>
```

### Favicons
Add to `<head>` section:

```html
<link rel="icon" type="image/x-icon" href="favicon/favicon.ico">
<link rel="icon" type="image/png" sizes="16x16" href="favicon/favicon-16x16.png">
<link rel="icon" type="image/png" sizes="32x32" href="favicon/favicon-32x32.png">
<link rel="apple-touch-icon" sizes="180x180" href="favicon/apple-touch-icon.png">
```

### OG Images
Add to `<head>` section:

```html
<meta property="og:image" content="images/og/og-image.jpg">
<meta property="twitter:image" content="images/og/twitter-card.jpg">
```

## 🛠️ Image Optimization Tools

### Online Tools
- **TinyPNG**: https://tinypng.com/ - Compress PNG/JPG
- **SVGOMG**: https://jakearchibald.github.io/svgomg/ - Optimize SVG
- **Squoosh**: https://squoosh.app/ - Convert to WebP
- **Favicon Generator**: https://realfavicongenerator.net/

### Desktop Tools
- **ImageOptim** (Mac)
- **FileOptimizer** (Windows)
- **GIMP** (Free Photoshop alternative)
- **Figma** (Design tool - free)

## 📐 Creating Images

### If you don't have images yet:

1. **Logo**: Use Canva, Figma, or hire on Fiverr ($5-50)
2. **Dashboard**: Create mockup in Figma or use screenshot
3. **Company Logos**: Use actual client logos (with permission) or create placeholders
4. **Integrations**: Download official logos from each service's brand page
5. **Testimonials**: Use stock photos from Unsplash or Pexels (free) or real customer photos
6. **OG Image**: Create in Canva using template

### Free Stock Photo Resources
- Unsplash: https://unsplash.com/
- Pexels: https://www.pexels.com/
- Pixabay: https://pixabay.com/

## ✅ Checklist

- [ ] Create/obtain SaVo logo
- [ ] Take/create dashboard screenshot
- [ ] Gather 5 company logos
- [ ] Download 8 integration logos
- [ ] Obtain 6 testimonial photos
- [ ] Create OG images for social media
- [ ] Generate favicons
- [ ] Optimize all images
- [ ] Update HTML with image paths
- [ ] Test all images load correctly
- [ ] Check images on mobile devices

## 🚀 Quick Start (Temporary Solution)

While you gather real images, you can:

1. **Use SVG placeholders** (already in code)
2. **Use gradient backgrounds** for avatars (already styled)
3. **Use icon fonts** for logos temporarily
4. **Screenshot your actual product** for dashboard
5. **Use solid colors** for company logos

The current code works perfectly without images - SVGs and gradients are used as placeholders that look professional until you add real images.

## 📞 Need Help?

If you need help with images:
1. Hire a designer on Fiverr or Upwork
2. Use Canva templates
3. Check out Dribbble for inspiration
4. Contact us at contact@savo.ai

---

**Tip**: Start with the logo and dashboard mockup - these are the most important visual elements!
