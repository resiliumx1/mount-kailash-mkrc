# Mount Kailash School - Quick Start Guide

## ⚡ Get Up and Running in 5 Minutes

This guide gets you from files to a live preview as fast as possible.

---

## Step 1: Preview the Website (2 minutes)

### Option A: Double-Click Method (Easiest)
1. Find `mount-kailash-index.html` in your folder
2. Double-click it
3. It should open in your default browser
4. Navigate using the "Apply Now" button to see the enrollment page

### Option B: Live Server (Better for development)
If using VS Code:
1. Install "Live Server" extension
2. Right-click `mount-kailash-index.html`
3. Select "Open with Live Server"
4. Website opens at `http://127.0.0.1:5500`

---

## Step 2: Check What's Working (1 minute)

Open your browser's developer console (F12 or Cmd+Option+I) and verify:

✅ **Fonts Loading**: Google Fonts should load (requires internet)
- Cormorant Garamond (headlines)
- Crimson Text (body)
- Space Grotesk (buttons)

✅ **Styles Applied**: Page should have:
- Olive/terracotta color scheme (not blue/purple)
- Serif fonts in headlines
- Sharp-cornered buttons (not rounded)

✅ **JavaScript Working**: 
- Scroll down, sticky header should appear
- FAQ items should expand/collapse
- Payment options on enrollment page should be selectable

⚠️ **Expected Warnings**: You'll see placeholder boxes for:
- Hero video (shows gray box with text)
- Instructor photos (shows colored placeholders)
- Logos (shows text instead)

**This is normal!** These are waiting for real assets.

---

## Step 3: Test Responsiveness (2 minutes)

### Desktop (1024px+):
- [ ] Hero should show split screen (text left, video right)
- [ ] Mentors in multi-column grid
- [ ] Enrollment page: content left, order summary right

### Tablet (768px-1024px):
Press F12 → Click device toolbar → Choose iPad
- [ ] Hero collapses to single column
- [ ] Grids stack vertically
- [ ] Everything still readable

### Mobile (< 768px):
Choose iPhone in device toolbar
- [ ] Single column layout
- [ ] Buttons full-width
- [ ] Text sizes adjust
- [ ] Still usable!

---

## Step 4: Understand the File Structure

```
Your Folder/
│
├── mount-kailash-index.html       ← Main landing page (START HERE)
├── mount-kailash-enrollment.html  ← Purchase/enrollment page
├── mount-kailash-styles.css       ← All styling (design system)
├── mount-kailash-app.js           ← Landing page interactions
├── mount-kailash-enrollment.js    ← Enrollment page interactions
│
├── MOUNT-KAILASH-README.md        ← Full documentation (READ THIS NEXT)
├── ASSETS-CHECKLIST.md            ← What content you need to gather
├── DESIGN-DIFFERENTIATION.md      ← Why this design is unique
└── QUICK-START.md                 ← You are here!
```

---

## Step 5: Next Actions (Choose Your Path)

### 🎨 **I'm a Designer/Content Person**
→ Read: `ASSETS-CHECKLIST.md`
- Lists all photos, videos, logos needed
- Includes specs and save locations
- Has status checklist

### 💻 **I'm a Developer**
→ Read: `MOUNT-KAILASH-README.md`
- Technical implementation details
- Payment integration guide
- Performance optimization tips

### 📊 **I'm a Project Manager**
→ Read: `ASSETS-CHECKLIST.md` first, then `MOUNT-KAILASH-README.md`
- Understand what's needed (Assets)
- Understand timeline and phases (README)
- Assign tasks to team

### 🎯 **I'm a Stakeholder/Client**
→ Just browse the live preview, then read: `DESIGN-DIFFERENTIATION.md`
- Explains why design choices were made
- Shows how it's different from competitors
- Gives context for aesthetic decisions

---

## Common Questions (Quick Answers)

### Q: Why are there placeholder boxes everywhere?
**A**: Real photos, videos, and logos haven't been added yet. See `ASSETS-CHECKLIST.md` for what's needed.

### Q: Can I change the colors?
**A**: Yes! Edit the CSS variables at the top of `mount-kailash-styles.css`. But read `DESIGN-DIFFERENTIATION.md` first to understand why current colors were chosen.

### Q: The sticky header isn't appearing?
**A**: Scroll past the hero section (about 80% of screen height). It should slide in from the top.

### Q: How do I add real instructor photos?
**A**: 
1. Save photos to `assets/images/instructors/` folder (create it)
2. In HTML, replace: `<div class="mentor-photo-placeholder">...</div>`
3. With: `<img src="assets/images/instructors/name.webp" alt="Name">`

### Q: Payment button doesn't work?
**A**: Correct! It's a placeholder. You need to integrate with Stripe, PayPal, or your payment processor. See `MOUNT-KAILASH-README.md` section "Phase 3: Integrate Payment Processor".

### Q: Can I use this with WordPress/Shopify/etc?
**A**: Yes, but you'll need to convert it:
- **WordPress**: Use a page builder like Elementor and recreate the layout, or integrate as a custom theme
- **Shopify**: Add as a custom page template
- **Webflow**: Import HTML/CSS (easiest migration)

### Q: Is this mobile-friendly?
**A**: Yes! Fully responsive with breakpoints at 1024px and 768px.

### Q: Where do I host this?
**A**: Any web host works:
- **Simple**: Netlify, Vercel, GitHub Pages (free!)
- **Traditional**: Your current web host (cPanel, etc.)
- **Advanced**: AWS S3, Cloudflare Pages

---

## The 3 Most Important Things

1. **READ THE README**: `MOUNT-KAILASH-README.md` has all the details
2. **GATHER ASSETS**: `ASSETS-CHECKLIST.md` shows what you need
3. **TEST EVERYTHING**: On desktop, tablet, and phone before launching

---

## Immediate Action Items (Do Today)

- [ ] **Preview both HTML files** in browser (5 min)
- [ ] **Read MOUNT-KAILASH-README.md** (15 min)
- [ ] **Open ASSETS-CHECKLIST.md** and start tracking what you have (10 min)
- [ ] **Schedule asset gathering** with your team
- [ ] **Assign technical integration tasks** (payment, analytics, etc.)

---

## Launch Checklist (Before Going Live)

### Content:
- [ ] Replace all placeholder text with actual copy
- [ ] Add all 10 instructor photos
- [ ] Add hero background video
- [ ] Add at least 3 testimonials with photos
- [ ] Add institution logos

### Technical:
- [ ] Integrate payment processor (Stripe/PayPal/etc.)
- [ ] Add Google Analytics tracking code
- [ ] Test on iPhone, Android, iPad, desktop
- [ ] Optimize images (convert to WebP)
- [ ] Set up SSL certificate (HTTPS)

### Legal:
- [ ] Add Privacy Policy page
- [ ] Add Terms of Service page
- [ ] Verify payment security compliance (PCI-DSS)
- [ ] Check institution logo usage permissions

### Testing:
- [ ] Click every button
- [ ] Fill out every form
- [ ] Test payment flow (use test mode)
- [ ] Check all links work
- [ ] Proofread all copy

---

## Support & Resources

### Documentation:
- **Full Details**: `MOUNT-KAILASH-README.md`
- **Asset Needs**: `ASSETS-CHECKLIST.md`
- **Design Philosophy**: `DESIGN-DIFFERENTIATION.md`

### Technical Help:
- **Google Fonts**: https://fonts.google.com
- **WebP Conversion**: https://squoosh.app
- **Video Compression**: https://handbrake.fr
- **Browser Testing**: https://browserstack.com

### External Resources:
- **Payment Integration**: Stripe.com/docs
- **Analytics Setup**: Google Analytics 4 documentation
- **Performance Testing**: PageSpeed Insights (Google)

---

## Contact

**Project Questions**: [Project Manager Email]  
**Technical Issues**: [Developer Email]  
**Content/Copy**: [Content Manager Email]  
**School Contact**: support@mountkailashslu.com

---

## Timeline Suggestion

| Week | Tasks | Who |
|------|-------|-----|
| Week 1 | Gather all assets (photos, videos, logos) | Content Team |
| Week 2 | Integrate assets into website, test locally | Developer |
| Week 3 | Payment integration, analytics setup | Developer |
| Week 4 | Final testing, staging site review | Everyone |
| Week 5 | Launch! 🚀 | Everyone |

---

## One Last Thing...

**This design is intentionally different from typical websites.** It uses:
- Serif fonts (not sans-serif)
- Earth tones (not purple/blue)
- Sharp corners (not rounded)
- Slow animations (not fast)

If someone says "this doesn't look modern," that's on purpose! It's meant to feel **timeless, editorial, and sacred**—not trendy.

Read `DESIGN-DIFFERENTIATION.md` for the full explanation.

---

**Now go forth and launch an exceptional website! 🌿**

**Questions? Start with the README.**  
**Need assets? Check the Assets Checklist.**  
**Ready to launch? Follow the Launch Checklist above.**

Good luck! 🚀
