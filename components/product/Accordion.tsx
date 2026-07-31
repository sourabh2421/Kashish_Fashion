'use client';

import React, { useState, useRef } from 'react';
import { useGSAP } from '@gsap/react';
import gsap from 'gsap';

export interface AccordionItem {
  id: string;
  title: string;
  content: React.ReactNode;
}

interface AccordionProps {
  items: AccordionItem[];
  defaultOpenId?: string;
}

export default function Accordion({ items, defaultOpenId }: AccordionProps) {
  const [openId, setOpenId] = useState<string | null>(defaultOpenId || items[0]?.id || null);
  const containerRef = useRef<HTMLDivElement>(null);

  const toggleItem = (id: string) => {
    setOpenId((prev) => (prev === id ? null : id));
  };

  return (
    <div ref={containerRef} className="divide-y divide-gold/30 border-y border-gold/30 my-8">
      {items.map((item) => {
        const isOpen = openId === item.id;
        return (
          <AccordionPanel
            key={item.id}
            item={item}
            isOpen={isOpen}
            onToggle={() => toggleItem(item.id)}
          />
        );
      })}
    </div>
  );
}

function AccordionPanel({
  item,
  isOpen,
  onToggle,
}: {
  item: AccordionItem;
  isOpen: boolean;
  onToggle: () => void;
}) {
  const contentRef = useRef<HTMLDivElement>(null);
  const iconRef = useRef<SVGSVGElement>(null);

  useGSAP(
    () => {
      if (!contentRef.current || !iconRef.current) return;

      const prefersReducedMotion = window.matchMedia(
        '(prefers-reduced-motion: reduce)'
      ).matches;

      if (isOpen) {
        const fullHeight = contentRef.current.scrollHeight;
        if (prefersReducedMotion) {
          gsap.set(contentRef.current, { height: 'auto', opacity: 1 });
          gsap.set(iconRef.current, { rotate: 180 });
        } else {
          gsap.timeline()
            .to(contentRef.current, { height: fullHeight, opacity: 1, duration: 0.3, ease: 'power2.out' }, 0)
            .to(iconRef.current, { rotate: 180, duration: 0.3, ease: 'power2.out' }, 0);
        }
      } else {
        if (prefersReducedMotion) {
          gsap.set(contentRef.current, { height: 0, opacity: 0 });
          gsap.set(iconRef.current, { rotate: 0 });
        } else {
          gsap.timeline()
            .to(contentRef.current, { height: 0, opacity: 0, duration: 0.25, ease: 'power2.in' }, 0)
            .to(iconRef.current, { rotate: 0, duration: 0.25, ease: 'power2.in' }, 0);
        }
      }
    },
    { dependencies: [isOpen] }
  );

  return (
    <div>
      <button
        type="button"
        onClick={onToggle}
        className="w-full py-4 flex items-center justify-between text-left font-serif text-base font-medium text-maroon hover:text-[#520b14] transition-colors focus:outline-none cursor-pointer"
        aria-expanded={isOpen}
      >
        <span>{item.title}</span>
        <svg
          ref={iconRef}
          className="w-4 h-4 stroke-gold flex-shrink-0 transition-transform"
          fill="none"
          viewBox="0 0 24 24"
          strokeWidth="2"
        >
          <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
        </svg>
      </button>

      <div
        ref={contentRef}
        style={{ height: 0, opacity: 0, overflow: 'hidden' }}
        className="text-xs leading-relaxed text-charcoal/80 pb-4 pr-4"
      >
        {item.content}
      </div>
    </div>
  );
}
