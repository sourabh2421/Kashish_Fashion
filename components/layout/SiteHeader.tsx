'use client';

import React, { useState, useEffect, Suspense } from 'react';
import Link from 'next/link';
import { usePathname, useSearchParams } from 'next/navigation';
import { useCartStore } from '@/lib/store/cartStore';
import { useAuthStore } from '@/lib/store/authStore';

function NavContent() {
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const { items, openDrawer } = useCartStore();
  const { user, openAuthModal, logout } = useAuthStore();

  const [mounted, setMounted] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [userDropdownOpen, setUserDropdownOpen] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  const totalItemCount = mounted
    ? items.reduce((sum, item) => sum + item.quantity, 0)
    : 0;

  const navLinks = [
    { name: 'Home', href: '/' },
    { name: 'All Collection', href: '/collection' },
    { name: 'Bridal', href: '/collection?category=bridal' },
    { name: 'Party Wear', href: '/collection?category=party-wear' },
    { name: 'Festive', href: '/collection?category=festive' },
    { name: 'Sarees', href: '/collection?category=sarees' },
  ];

  const checkIsActive = (href: string) => {
    if (href === '/') return pathname === '/';
    if (href === '/collection') {
      return pathname === '/collection' && !searchParams.get('category');
    }
    if (href.includes('?category=')) {
      const cat = href.split('?category=')[1];
      return pathname === '/collection' && searchParams.get('category') === cat;
    }
    return pathname === href;
  };

  return (
    <header className="sticky top-0 z-40 w-full border-b border-gold/30 bg-ivory/95 backdrop-blur-md transition-all">
      {/* Top Banner Announcement */}
      <div className="bg-maroon text-ivory py-1.5 px-4 text-center text-[11px] font-sans tracking-widest uppercase flex items-center justify-center gap-2">
        <span className="relative flex h-2 w-2">
          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-red-400 opacity-75" />
          <span className="relative inline-flex rounded-full h-2 w-2 bg-gold" />
        </span>
        <span>🔴 LIVE SALE IS ON: MINIMUM 30% OFF ALL HAUTE COUTURE &nbsp;|&nbsp; COMPLIMENTARY SHIPPING</span>
      </div>

      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8 h-20">
        {/* Mobile Menu Button */}
        <button
          type="button"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          className="lg:hidden p-2 text-charcoal hover:text-maroon focus:outline-none cursor-pointer"
          aria-label="Toggle navigation menu"
        >
          <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            {mobileMenuOpen ? (
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M6 18L18 6M6 6l12 12" />
            ) : (
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4 6h16M4 12h16M4 18h16" />
            )}
          </svg>
        </button>

        {/* Brand Logo */}
        <div className="flex-1 lg:flex-initial text-center lg:text-left">
          <Link href="/" className="inline-block group">
            <span className="font-serif text-2xl sm:text-3xl font-bold tracking-tight text-maroon group-hover:text-[#520b14] transition-colors">
              KASHISH
            </span>
            <span className="block text-[9px] uppercase tracking-[0.3em] text-gold font-sans font-medium text-center">
              HAUTE COUTURE
            </span>
          </Link>
        </div>

        {/* Desktop Navigation Links */}
        <nav className="hidden lg:flex items-center space-x-8">
          {navLinks.map((link) => {
            const isActive = checkIsActive(link.href);
            return (
              <Link
                key={link.name}
                href={link.href}
                className={`font-sans text-xs font-medium uppercase tracking-widest transition-colors duration-150 relative py-1 ${
                  isActive
                    ? 'text-maroon font-semibold'
                    : 'text-charcoal/80 hover:text-maroon'
                }`}
              >
                {link.name}
                {isActive && (
                  <span className="absolute bottom-0 left-0 right-0 h-[2px] bg-gold rounded-full" />
                )}
              </Link>
            );
          })}
        </nav>

        {/* Right Action Icons (Wishlist, Cart, User Account) */}
        <div className="flex items-center space-x-3 sm:space-x-5">
          {/* Wishlist indicator (Heart) */}
          <Link
            href="/collection"
            className="p-2 text-charcoal hover:text-maroon transition-colors hidden sm:block"
            title="Wishlist"
          >
            <svg className="w-5 h-5 stroke-current" fill="none" viewBox="0 0 24 24" strokeWidth="1.5">
              <path strokeLinecap="round" strokeLinejoin="round" d="M21 8.25c0-2.485-2.099-4.5-4.688-4.5-1.935 0-3.597 1.126-4.312 2.733-.715-1.607-2.377-2.733-4.313-2.733C5.1 3.75 3 5.765 3 8.25c0 7.22 9 12 9 12s9-4.78 9-12z" />
            </svg>
          </Link>

          {/* USER ACCOUNT BUTTON & DROPDOWN */}
          <div className="relative">
            {mounted && user?.isLoggedIn ? (
              <div>
                <button
                  type="button"
                  onClick={() => setUserDropdownOpen(!userDropdownOpen)}
                  className="flex items-center gap-2 p-1.5 rounded-[4px] border border-gold/40 bg-gold/10 text-maroon hover:border-maroon transition-all cursor-pointer"
                  title={`Account: ${user.name}`}
                >
                  <span className="w-7 h-7 flex items-center justify-center rounded-[4px] bg-maroon text-ivory text-xs font-serif font-bold">
                    {user.name.split(' ').map((n) => n[0]).join('')}
                  </span>
                  <span className="hidden md:inline-block text-xs font-sans font-medium max-w-[100px] truncate">
                    {user.name.split(' ')[0]}
                  </span>
                  <svg className="w-3.5 h-3.5 stroke-maroon hidden md:block" fill="none" viewBox="0 0 24 24" strokeWidth="2">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
                  </svg>
                </button>

                {/* User Dropdown Menu */}
                {userDropdownOpen && (
                  <div className="absolute right-0 mt-2 w-56 bg-ivory border border-gold/40 rounded-[4px] shadow-xl py-2 z-50 text-xs font-sans space-y-1">
                    <div className="px-4 py-2 border-b border-gold/20">
                      <div className="font-serif font-bold text-maroon text-sm">{user.name}</div>
                      <div className="text-[11px] text-charcoal/60 truncate">{user.phone || user.email}</div>
                    </div>

                    <Link
                      href="/checkout"
                      onClick={() => setUserDropdownOpen(false)}
                      className="block px-4 py-2 text-charcoal hover:bg-gold/10 hover:text-maroon transition-colors"
                    >
                      📦 My Orders
                    </Link>

                    <Link
                      href="/collection"
                      onClick={() => setUserDropdownOpen(false)}
                      className="block px-4 py-2 text-charcoal hover:bg-gold/10 hover:text-maroon transition-colors"
                    >
                      ❤️ Saved Wishlist
                    </Link>

                    <button
                      type="button"
                      onClick={() => {
                        setUserDropdownOpen(false);
                        logout();
                      }}
                      className="w-full text-left px-4 py-2 text-red-700 hover:bg-red-50 transition-colors font-medium border-t border-gold/20"
                    >
                      🚪 Log Out
                    </button>
                  </div>
                )}
              </div>
            ) : (
              <button
                type="button"
                onClick={openAuthModal}
                className="flex items-center gap-1.5 p-2 text-charcoal hover:text-maroon transition-colors cursor-pointer group"
                aria-label="Log In or Register"
                title="Log In / Register"
              >
                <svg
                  className="w-6 h-6 stroke-current text-charcoal group-hover:text-maroon transition-colors"
                  fill="none"
                  viewBox="0 0 24 24"
                  strokeWidth="1.5"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M15.75 6a3.75 3.75 0 11-7.5 0 3.75 3.75 0 017.5 0zM4.501 20.118a7.5 7.5 0 0114.998 0A17.933 17.933 0 0112 21.75c-2.676 0-5.216-.584-7.499-1.632z"
                  />
                </svg>
                <span className="hidden md:inline-block text-xs font-sans font-medium uppercase tracking-wider">
                  Log In
                </span>
              </button>
            )}
          </div>

          {/* Cart Bag Drawer Trigger */}
          <button
            type="button"
            onClick={openDrawer}
            className="relative flex items-center p-2 text-charcoal hover:text-maroon transition-colors cursor-pointer group"
            aria-label="Open Cart Bag"
          >
            <svg
              className="w-6 h-6 stroke-current text-charcoal group-hover:text-maroon transition-colors"
              fill="none"
              viewBox="0 0 24 24"
              strokeWidth="1.5"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M15.75 10.5V6a3.75 3.75 0 10-7.5 0v4.5m11.356-1.993l1.263 12c.07.665-.45 1.243-1.119 1.243H4.25a1.125 1.125 0 01-1.12-1.243l1.264-12A1.125 1.125 0 015.513 7.5h12.974c.576 0 1.059.435 1.119.993z"
              />
            </svg>
            {totalItemCount > 0 && (
              <span className="absolute -top-1 -right-1 flex h-5 w-5 items-center justify-center rounded-[4px] bg-maroon text-[10px] font-bold text-ivory border border-gold/40">
                {totalItemCount}
              </span>
            )}
          </button>
        </div>
      </div>

      {/* Mobile Drawer Menu */}
      {mobileMenuOpen && (
        <div className="lg:hidden border-t border-gold/20 bg-ivory px-4 py-4 space-y-3">
          {navLinks.map((link) => (
            <Link
              key={link.name}
              href={link.href}
              onClick={() => setMobileMenuOpen(false)}
              className="block font-sans text-xs uppercase tracking-widest text-charcoal hover:text-maroon py-2 border-b border-gold/10"
            >
              {link.name}
            </Link>
          ))}
        </div>
      )}
    </header>
  );
}

export default function SiteHeader() {
  return (
    <Suspense fallback={null}>
      <NavContent />
    </Suspense>
  );
}
