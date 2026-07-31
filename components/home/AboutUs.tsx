'use client';

import React, { useRef } from 'react';
import PlaceholderImage from '@/components/ui/PlaceholderImage';
import { useGSAP } from '@gsap/react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export default function AboutUs() {
  const containerRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      if (!containerRef.current) return;
      const prefersReducedMotion = window.matchMedia(
        '(prefers-reduced-motion: reduce)'
      ).matches;
      if (prefersReducedMotion) return;

      const elements = containerRef.current.querySelectorAll('.about-anim');
      gsap.fromTo(
        elements,
        { opacity: 0, y: 30 },
        {
          opacity: 1,
          y: 0,
          duration: 0.8,
          stagger: 0.12,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: containerRef.current,
            start: 'top 80%',
          },
        }
      );
    },
    { scope: containerRef }
  );

  return (
    <section
      ref={containerRef}
      className="py-20 sm:py-28 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto border-t border-gold/40 space-y-16"
    >
      {/* Main Section Header with BIGGER Playfair Display Font */}
      <div className="text-center max-w-4xl mx-auto space-y-4">
        <span className="about-anim inline-block px-4 py-1 rounded-[4px] bg-gold/15 border border-gold/40 text-gold text-xs sm:text-sm font-serif font-semibold uppercase tracking-[0.25em]">
          Heritage & Master Craftsmanship
        </span>

        <h2 className="about-anim font-serif text-4xl sm:text-6xl lg:text-7xl font-bold text-maroon leading-[1.1] tracking-tight">
          30 Years of Royal Indian Haute Couture
        </h2>

        <p className="about-anim text-base sm:text-xl text-charcoal/85 font-sans font-light leading-relaxed max-w-3xl mx-auto pt-2">
          Established in 1994 in New Delhi’s Defense Colony, <strong>Kashish Haute Couture</strong> preserves three decades of royal Indian weaving, zardozi hand-embroidery, and heirloom bridal design.
        </p>

        <div className="about-anim w-24 h-[3px] bg-gold mx-auto mt-4" />
      </div>

      {/* Asymmetric 4-Image Artisan Collage & Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <div className="about-anim space-y-3">
          <div className="rounded-[4px] border border-gold/40 overflow-hidden shadow-md">
            <PlaceholderImage
              src="/products/Gemini_Generated_Image_6i1sbh6i1sbh6i1s.png"
              alt="Royal Zardozi Crimson Velvet Lehenga"
              aspectRatio="3/4"
              objectPosition="top"
            />
          </div>
          <div className="p-4 bg-maroon text-ivory rounded-[4px] border border-gold/40 text-center space-y-1 shadow-sm">
            <div className="font-serif text-3xl sm:text-4xl font-bold text-gold">1994</div>
            <div className="text-xs font-sans uppercase tracking-widest text-ivory/90">
              Flagship Atelier Founded
            </div>
          </div>
        </div>

        <div className="about-anim space-y-3 pt-0 lg:pt-8">
          <div className="p-4 bg-[#F8F2E6] text-charcoal rounded-[4px] border border-gold/40 text-center space-y-1 shadow-sm">
            <div className="font-serif text-3xl sm:text-4xl font-bold text-maroon">150+</div>
            <div className="text-xs font-sans uppercase tracking-widest text-charcoal/80">
              Generational Master Weavers
            </div>
          </div>
          <div className="rounded-[4px] border border-gold/40 overflow-hidden shadow-md">
            <PlaceholderImage
              src="/products/Gemini_Generated_Image_5j7xw95j7xw95j7x.png"
              alt="Varanasi Banarasi Handloom Silk"
              aspectRatio="3/4"
              objectPosition="top"
            />
          </div>
        </div>

        <div className="about-anim space-y-3">
          <div className="rounded-[4px] border border-gold/40 overflow-hidden shadow-md">
            <PlaceholderImage
              src="/products/Gemini_Generated_Image_h6e3qkh6e3qkh6e3.png"
              alt="Midnight Parsi Gara Threadwork"
              aspectRatio="3/4"
              objectPosition="top"
            />
          </div>
          <div className="p-4 bg-[#F8F2E6] text-charcoal rounded-[4px] border border-gold/40 text-center space-y-1 shadow-sm">
            <div className="font-serif text-3xl sm:text-4xl font-bold text-maroon">600 Hrs</div>
            <div className="text-xs font-sans uppercase tracking-widest text-charcoal/80">
              Artisan Labor Per Lehenga
            </div>
          </div>
        </div>

        <div className="about-anim space-y-3 pt-0 lg:pt-8">
          <div className="p-4 bg-maroon text-ivory rounded-[4px] border border-gold/40 text-center space-y-1 shadow-sm">
            <div className="font-serif text-3xl sm:text-4xl font-bold text-gold">100%</div>
            <div className="text-xs font-sans uppercase tracking-widest text-ivory/90">
              Pure Silk & Metallic Zari
            </div>
          </div>
          <div className="rounded-[4px] border border-gold/40 overflow-hidden shadow-md">
            <PlaceholderImage
              src="/products/Gemini_Generated_Image_8dluah8dluah8dlu.png"
              alt="Lucknowi Pearl Embroidery"
              aspectRatio="3/4"
              objectPosition="top"
            />
          </div>
        </div>
      </div>

      {/* Expanded Narrative Story (BIGGER BODY FONTS) */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center bg-[#F8F2E6] p-8 sm:p-12 rounded-[4px] border border-gold/40 shadow-sm">
        {/* Left Story Paragraphs */}
        <div className="lg:col-span-7 space-y-6">
          <div className="about-anim space-y-2">
            <span className="text-xs uppercase tracking-widest text-gold font-sans font-bold">
              The Genesis of Kashish
            </span>
            <h3 className="font-serif text-3xl sm:text-4xl font-bold text-maroon">
              An Ode to Royal Indian Heritage
            </h3>
          </div>

          <p className="about-anim text-base sm:text-lg text-charcoal/85 font-sans leading-relaxed">
            Every garment created inside the Kashish atelier is a living testament to centuries-old royal traditions. We work directly with master weaver families in Varanasi, zardozi embroiderers in Old Delhi, and chikankari artisans in Lucknow who have preserved their trade for generations.
          </p>

          <p className="about-anim text-base sm:text-lg text-charcoal/85 font-sans leading-relaxed">
            Unlike mass-produced luxury, a Kashish bridal lehenga or tissue saree is painstakingly crafted over several months. Micro-coiled gold and silver zari metallic wires are hand-sewn onto plush velvets, while silk threadwork weaves intricate flora, peacocks, and vintage Parsi Gara motifs across fluid drapes.
          </p>

          <div className="about-anim p-4 bg-ivory border-l-4 border-maroon rounded-[4px] space-y-1">
            <h4 className="font-serif font-bold text-maroon text-sm sm:text-base">
              Bespoke Made-to-Measure Excellence
            </h4>
            <p className="text-xs sm:text-sm text-charcoal/80 font-sans">
              Our master cutters personalize every silhouette to your exact measurements, ensuring white-glove custom fittings for brides across India, London, New York, and Dubai.
            </p>
          </div>
        </div>

        {/* Right Craft Breakdown Card */}
        <div className="lg:col-span-5 space-y-4 bg-ivory p-6 sm:p-8 rounded-[4px] border border-gold/40 shadow-xs">
          <h4 className="font-serif text-xl sm:text-2xl font-bold text-maroon border-b border-gold/30 pb-3">
            Our 4 Signature Crafts
          </h4>

          <div className="space-y-4 text-xs sm:text-sm font-sans text-charcoal/80">
            <div className="space-y-1">
              <span className="font-serif font-bold text-maroon text-sm block">
                1. Royal Zardozi Metallic Threadwork
              </span>
              <p className="leading-relaxed">
                Authentic gold and silver alloy threads hand-stitched into plush crimson velvet and raw silk.
              </p>
            </div>

            <div className="space-y-1">
              <span className="font-serif font-bold text-maroon text-sm block">
                2. Kadwa Banarasi Zari Weaving
              </span>
              <p className="leading-relaxed">
                Each motif individually hand-knitted into Varanasi tissue silk on traditional pit looms without loose floating threads.
              </p>
            </div>

            <div className="space-y-1">
              <span className="font-serif font-bold text-maroon text-sm block">
                3. Vintage Parsi Gara Silk Embroidery
              </span>
              <p className="leading-relaxed">
                Single-needle silk threadwork depicting royal peacocks, birds of paradise, and lotus vines.
              </p>
            </div>

            <div className="space-y-1">
              <span className="font-serif font-bold text-maroon text-sm block">
                4. Awadhi Abla Mirrorwork & Chikankari
              </span>
              <p className="leading-relaxed">
                Hand-cut glass mirrors and shadow embroidery over soft rose blush georgette and chiffon.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
