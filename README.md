# KalaamiAI - كلامي الذكي Landing Page

A stunning, modern landing page for KalaamiAI - كلامي الذكي, featuring advanced 3D animations, glassmorphism effects, and smooth interactions. Built with pure HTML, CSS, and JavaScript, specifically designed for the Saudi Arabian market.

## ✨ Features

- 🎨 **Modern Arabic Design**: Dark theme with purple/blue gradients and RTL support
- 🌟 **3D Effects**: Floating shapes, parallax effects, and card tilt animations
- 💎 **Glassmorphism**: Beautiful frosted glass effects throughout
- 🎯 **Smooth Animations**: Scroll-triggered animations and transitions
- 📱 **Fully Responsive**: Works perfectly on all devices
- ⚡ **High Performance**: Optimized for speed and efficiency
- 🇸🇦 **Saudi-Focused**: Content and design tailored for Saudi businesses
- 🎪 **Interactive**: Testimonial slider, FAQ accordion, demo booking, and more
- 📞 **Cal.com Integration**: Direct booking integration for demos

## 🚀 Quick Start

1. **Open the page**: Simply open `index.html` in a modern web browser
2. **No build process needed**: Pure HTML/CSS/JS - works immediately
3. **Book a demo**: Click any demo button to access the Cal.com booking page
4. **Customize**: Follow the guide below to add your images and customize content

## 📁 File Structure

```
KalaamiAI/
├── index.html          # Main HTML file with Arabic/English content
├── demo.html           # Dedicated demo booking page with Calendly
├── style.css           # All styles, animations, and Arabic RTL support
├── script.js           # Interactive features and animations
├── 3d-effects.css      # 3D animation effects
├── three-scene.js      # Three.js 3D scene
└── README.md           # This file
```

## 🖼️ Adding Images

### 1. Logo
The logo now uses text-based design with Arabic and English:

```html
<!-- KalaamiAI logo in navigation -->
<div class="logo-text-container">
    <span class="logo-text-en">KalaamiAI</span>
    <span class="logo-text-ar">كلامي الذكي</span>
</div>
```

### 2. Company Logos
Replace placeholder company logos in `images/companies/`:

```html
<!-- Saudi company logos -->
<div class="company-logo">
    <img src="images/companies/saudi-company1.png" alt="شركة سعودية">
</div>
```

## 🎨 Customization Guide

### Arabic RTL Support
The page includes full RTL support for Arabic content:

```css
.hero-title,
.hero-description,
.section-title {
    direction: rtl;
    text-align: right;
}
```

### Saudi-Focused Colors
Edit CSS variables in `style.css`:

```css
:root {
    --primary-gradient: linear-gradient(135deg, #6366F1 0%, #8B5CF6 100%);
    --saudi-green: #006C35;
    --saudi-white: #FFFFFF;
    /* Saudi flag inspired colors */
}
```

### Demo Booking Integration
The Cal.com integration is already set up:

```javascript
// Demo booking buttons
onclick="window.open('https://cal.com/arabic-ai-voice-agent/', '_blank')"
```

## 🇸🇦 Saudi Market Features

### Content Localization
- **Bilingual**: Arabic and English content
- **Cultural Context**: Saudi business practices and preferences
- **Local Statistics**: Saudi-specific metrics (35M+ Arabic speakers)
- **Regional Focus**: Saudi dialects and business needs

### SEO for Saudi Market
Optimized for Saudi search terms:

```html
<meta name="keywords" content="Arabic AI, Saudi Arabia, voice agent, كلامي الذكي, AI صوتي, خدمة عملاء ذكية, السعودية">
<meta name="geo.region" content="SA">
<meta name="geo.country" content="Saudi Arabia">
```

## 📞 Demo Booking System

### Demo Booking System

### Dedicated Demo Page
- **Separate Page**: `demo.html` - Complete demo booking experience
- **Calendly Integration**: Embedded Calendly widget for seamless booking
- **Arabic Support**: Full Arabic interface with RTL support
- **Saudi Time Zone**: Configured for Saudi Arabia timezone
- **Multiple CTAs**: All demo buttons redirect to the dedicated demo page

### Booking Features
- 30-minute demo sessions
- Arabic and English support
- Instant confirmation
- Calendar integration
- No credit card required
- Live chat preview
- Business needs analysis
- Implementation roadmap

## 🔧 Advanced Features

### Arabic Typography
- **Font Support**: Optimized for Arabic text rendering
- **RTL Layout**: Right-to-left reading direction
- **Mixed Content**: Seamless Arabic-English text mixing

### Saudi Business Context
- **Local Compliance**: References to Saudi data protection laws
- **Business Integration**: Saudi CRM and business tool compatibility
- **Cultural Awareness**: Saudi business etiquette and practices

## 📱 Responsive Arabic Design

The page is fully responsive with Arabic RTL support:
- **Desktop**: Full Arabic/English layout
- **Tablet**: Optimized Arabic text sizing
- **Mobile**: Touch-friendly Arabic interface

## 🌐 Deployment for Saudi Market

### Domain Recommendations
- `.sa` domain for local presence
- Arabic subdomain: `ar.kalaamiai.com`
- CDN with Middle East servers

### Performance for Saudi Users
- **Regional CDN**: Serve from Middle East servers
- **Arabic Font Optimization**: Preload Arabic fonts
- **Local Hosting**: Consider Saudi-based hosting

## 🎯 Saudi Market Features

### Business Integration
- **Saudi CRM Systems**: Integration with local business tools
- **Local Calendar Support**: Hijri calendar compatibility
- **Payment Integration**: Saudi payment gateway support
- **Compliance**: SAMA and CITC compliance ready

### Cultural Adaptation
- **Business Hours**: Saudi working hours (Sunday-Thursday)
- **Holidays**: Saudi national holidays consideration
- **Communication Style**: Formal Arabic business communication
- **Visual Design**: Culturally appropriate imagery and colors

## 📊 Analytics for Saudi Market

Track Saudi-specific metrics:

```html
<!-- Saudi market analytics -->
<script>
gtag('config', 'GA_MEASUREMENT_ID', {
  'country': 'SA',
  'language': 'ar',
  'currency': 'SAR'
});
</script>
```

## 🛠️ Saudi Browser Support

Optimized for popular browsers in Saudi Arabia:
- ✅ Chrome (most popular in Saudi)
- ✅ Safari (iOS users)
- ✅ Samsung Internet (Android users)
- ✅ Firefox
- ✅ Edge

## 📝 Saudi Market To-Do List

- [x] Arabic/English bilingual content
- [x] Cal.com demo booking integration
- [x] Saudi-focused statistics and content
- [x] RTL layout support
- [x] Cultural adaptation
- [ ] Add Saudi company logos
- [ ] Integrate Saudi payment systems
- [ ] Add Hijri calendar support
- [ ] Implement Arabic voice samples
- [ ] Add Saudi testimonials

## 📞 Support (Saudi Arabia)

For questions or support in Arabic/English:
- Email: contact@kalaamiai.com
- Phone: +966 53 123 5255
- Address: Riyadh, Saudi Arabia
- Demo Booking: https://kalaamiai.com/demo

## 📄 License

© 2025 KalaamiAI - كلامي الذكي. جميع الحقوق محفوظة.

---

**صنع بـ ❤️ في المملكة العربية السعودية 🇸🇦**
**Made with ❤️ in Saudi Arabia 🇸🇦**
