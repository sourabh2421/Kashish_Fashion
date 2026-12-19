# Kashish Fashion

A front-end e-commerce storefront for a luxury Indian bridal and haute-couture label — bridal lehengas, festive wear, party wear, and sarees — built with Next.js and TypeScript.

This is a front-end build: the product catalogue is local data, cart and auth state are persisted client-side with Zustand, and checkout/auth are simulated in the UI.

## Features

- Home page with animated GSAP hero, category tiles, live-sale banner, new arrivals and newsletter signup
- Collection page with category filtering and sorting by price or rating
- Product detail pages with gallery, quantity stepper, accordions and recommendations
- Cart drawer persisted across reloads (Zustand persist)
- Checkout page with simulated order-placement flow
- Auth modal UI (phone-OTP, email, Google — simulated)

## Tech Stack

- Next.js 16 (App Router), React 19, TypeScript
- Tailwind CSS 4
- Zustand, GSAP

## Getting Started

```bash
git clone https://github.com/sourabh2421/Kashish_Fashion.git
cd Kashish_Fashion
npm install
npm run dev
```

Open http://localhost:3000.

## Author

Sourabh Singh — [github.com/sourabh2421](https://github.com/sourabh2421)
