# PRD – Hotel Paradise Inn Website

## Project Overview
Premium luxury hotel landing website for "Hotel Paradise Inn" / "Paradise Inn Homestays". 
Goal: Maximize direct bookings via WhatsApp.

**Date Started:** March 2026
**Status:** MVP Complete

---

## Architecture

- **Frontend:** React (Create React App + CRACO)
- **Backend:** None required (pure static frontend, WhatsApp redirect)
- **Styling:** TailwindCSS + Custom CSS animations (Playfair Display + Plus Jakarta Sans fonts)
- **Hosting:** Emergent Cloud (preview.emergentagent.com)

---

## User Personas

1. **Family Traveler** – Wants comfortable, affordable family accommodations. Looks for easy booking and transparent pricing.
2. **Couple/Weekend Trip** – Seeks romantic, premium aesthetic at honest price. Led by visual design.
3. **Business Traveler** – Needs reliable WiFi, AC, clean rooms. Values quick response time.

---

## Core Requirements (Static)

- Use ONLY uploaded logo and hotel images (no stock photos)
- Conversion-focused design — drive WhatsApp bookings
- Color palette: Navy (#0F172A), Gold (#D4AF37), Off-white (#FAFAF9)
- Mobile-first responsive
- SEO-friendly headings
- WhatsApp number: 9000083725

---

## What's Been Implemented

### Phase 1 (MVP) — March 2026

**Components Built:**
- `Header.jsx` — Sticky header (transparent → dark navy on scroll), **premium text-based brand logo** (gold gradient Playfair Display + Montserrat), nav links with gold underline hover, mobile hamburger, improved padding
- `Footer.jsx` — Updated with matching text-based brand logo (larger size for footer)
- `About.jsx` — Asymmetric layout with room image + 4 highlights with gold checkmarks
- `Rooms.jsx` — 3 room cards (Deluxe ₹1500, Super Deluxe ₹2500, Family ₹4000) with uploaded images, price badges, amenity tags, WhatsApp enquiry buttons
- `Gallery.jsx` — Bento grid with all 4 uploaded images (row-span/col-span layout)
- `WhyChooseUs.jsx` — 4 feature cards on dark navy background
- `Testimonials.jsx` — 3 realistic review cards with star ratings
- `LocationMap.jsx` — Google Maps embed + info strip (address, phone, check-in times)
- `Contact.jsx` — Final CTA + booking form that redirects to WhatsApp on submit
- `Footer.jsx` — Dark navy footer with logo, quick links, contact info, social icons
- `WhatsAppFloat.jsx` — Sticky green WhatsApp button (bottom-right, pulsing animation)

**Utilities:**
- `constants.js` — All image URLs, WhatsApp URL, hotel info
- `hooks/useScrollReveal.js` — IntersectionObserver-based scroll animation hook
- `index.css` — Google Fonts (Playfair Display + Plus Jakarta Sans), custom animations, scroll reveal
- `tailwind.config.js` — Extended with gold/navy color tokens

**Images Used:**
- Hero: Hotel Lobby (corridor with chandelier)
- Deluxe Room card + About section: Room with warm wood interiors
- Super Deluxe Room card: Mirror panel room
- Family Room card + Gallery: Hotel lobby
- Gallery: All 4 uploaded images in bento grid
- Bathroom image: Gallery showcase

**WhatsApp Integration:**
- Hero "Book on WhatsApp" button → `wa.me/919000083725?text=...`
- Header "Book Now" button → WhatsApp
- Each room "Enquire on WhatsApp" button → room-specific message
- Contact form submit → WhatsApp with form data
- Final CTA "Chat on WhatsApp" button
- Sticky float button

---

## Testing Results (Iteration 1)

- ✅ All sections render correctly
- ✅ WhatsApp links work (phone: 919000083725)
- ✅ All 3 room cards with correct prices
- ✅ Gallery shows all 4 images in bento layout
- ✅ Mobile responsive with hamburger menu
- ✅ Scroll animations working
- ✅ Contact form redirects to WhatsApp
- ✅ Why Choose Us contrast fixed
- ⚠️ Native date picker (low priority design issue)
- ⚠️ Logo has black background (intentional design choice)

---

## Prioritized Backlog

### P0 (Critical – Blocks Launch)
- None — all critical features implemented

### P1 (Important)
- Custom styled date picker for contact form (luxury feel)
- Add real Google Maps embed URL when available from hotel owner
- Add real social media links (Instagram, Facebook)

### P2 (Nice to Have)
- Add animated room price counter on scroll
- Add seasonal offer/deal banner
- Add lightbox for gallery images (click to expand)
- Add loading skeleton for images
- Consider adding more room photos if provided
- SEO meta tags optimization
- Add structured data (JSON-LD) for hotel schema

---

## Next Action Items

1. Replace placeholder Google Maps link with actual hotel Maps embed URL
2. Add real Instagram/Facebook links in Footer social icons
3. Consider adding more room images if hotel provides them
4. Deploy to production and get hotel owner feedback
