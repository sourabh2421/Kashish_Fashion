'use client';

import React from 'react';
import Link from 'next/link';

export default function SiteFooter() {
  return (
    <footer className="bg-maroon text-ivory border-t-2 border-gold pt-16 pb-8 font-sans">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-10 pb-12 border-b border-gold/30">
          
          {/* Brand & Story */}
          <div className="md:col-span-1 space-y-4">
            <h3 className="font-serif text-2xl font-bold tracking-wider text-ivory">
              KASHISH
            </h3>
            <p className="text-xs leading-relaxed text-ivory/80">
              Celebrated Indian bridal & haute couture since 1994. Every piece is an ode to ancient Indian hand-weaving, zardozi embroidery, and timeless royal aesthetics.
            </p>
            <div className="pt-2 flex items-center gap-3 text-gold">
              <span className="text-[11px] font-serif uppercase tracking-widest text-gold">
                Handcrafted in India
              </span>
            </div>
          </div>

          {/* Quick Collections */}
          <div className="space-y-3">
            <h4 className="font-serif text-sm font-semibold uppercase tracking-widest text-gold">
              Collections
            </h4>
            <ul className="space-y-2 text-xs text-ivory/80">
              <li>
                <Link href="/collection?category=bridal" className="hover:text-gold transition-colors">
                  Bridal Lehenga Couture
                </Link>
              </li>
              <li>
                <Link href="/collection?category=party-wear" className="hover:text-gold transition-colors">
                  Sequin & Mirror Partywear
                </Link>
              </li>
              <li>
                <Link href="/collection?category=festive" className="hover:text-gold transition-colors">
                  Festive Kurta & Shararas
                </Link>
              </li>
              <li>
                <Link href="/collection?category=sarees" className="hover:text-gold transition-colors">
                  Heritage Banarasi Sarees
                </Link>
              </li>
            </ul>
          </div>

          {/* Client Experience */}
          <div className="space-y-3">
            <h4 className="font-serif text-sm font-semibold uppercase tracking-widest text-gold">
              Client Care
            </h4>
            <ul className="space-y-2 text-xs text-ivory/80">
              <li>
                <Link href="/collection" className="hover:text-gold transition-colors">
                  Bridal Styling Consultation
                </Link>
              </li>
              <li>
                <Link href="/collection" className="hover:text-gold transition-colors">
                  Bespoke Made-to-Order
                </Link>
              </li>
              <li>
                <Link href="/collection" className="hover:text-gold transition-colors">
                  Shipping & Delivery Timeline
                </Link>
              </li>
              <li>
                <Link href="/collection" className="hover:text-gold transition-colors">
                  Care & Preservation Guide
                </Link>
              </li>
            </ul>
          </div>

          {/* Boutique Atelier Info */}
          <div className="space-y-3">
            <h4 className="font-serif text-sm font-semibold uppercase tracking-widest text-gold">
              Flagship Atelier
            </h4>
            <p className="text-xs text-ivory/80 leading-relaxed">
              42 Royal Heritage Way, Defense Colony<br />
              New Delhi — 110024, India
            </p>
            <p className="text-xs text-ivory/80">
              <strong className="text-gold font-medium">Hours:</strong> Mon–Sat 11:00 AM – 8:00 PM
            </p>
            <p className="text-xs text-ivory/80">
              <strong className="text-gold font-medium">Concierge:</strong> +91 (011) 4982-3000
            </p>
          </div>

        </div>

        {/* Bottom Credits & Copyright */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between text-[11px] text-ivory/60 gap-4">
          <p>© {new Date().getFullYear()} Kashish Fashion Atelier. All Rights Reserved.</p>
          <div className="flex items-center space-x-6 text-gold/80">
            <span>Privacy Policy</span>
            <span className="text-gold/30">•</span>
            <span>Terms of Service</span>
            <span className="text-gold/30">•</span>
            <span>Authenticity Guarantee</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
