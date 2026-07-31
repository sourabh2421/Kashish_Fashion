'use client';

import React, { useState } from 'react';
import Button from '@/components/ui/Button';

export default function NewsletterSignup() {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email || !email.includes('@')) return;
    setSubscribed(true);
  };

  return (
    <section className="bg-ivory border-t border-gold/40 py-16 px-4 sm:px-6 lg:px-8">
      <div className="max-w-3xl mx-auto text-center space-y-4">
        <span className="text-xs uppercase tracking-widest text-gold font-sans font-semibold">
          Private Invitations
        </span>
        <h2 className="font-serif text-3xl font-bold text-maroon">
          Join the Royal Kashish Circle
        </h2>
        <p className="text-xs sm:text-sm text-charcoal/70 max-w-lg mx-auto font-sans leading-relaxed">
          Be the first to receive private previews of new bridal couture collections, exclusive trunk show invitations, and royal styling advice.
        </p>

        {subscribed ? (
          <div className="p-4 bg-maroon/10 border border-gold/40 rounded-[4px] max-w-md mx-auto text-maroon text-xs font-serif font-semibold">
            Thank you for subscribing. Welcome to the Kashish Private Circle.
          </div>
        ) : (
          <form
            onSubmit={handleSubmit}
            className="flex flex-col sm:flex-row items-center justify-center gap-3 max-w-md mx-auto pt-4"
          >
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Enter your email address"
              required
              className="w-full sm:w-72 px-4 py-2.5 text-xs font-sans text-charcoal bg-ivory border border-gold/60 focus:border-maroon focus:outline-none rounded-[4px] placeholder:text-charcoal/40"
            />
            <Button type="submit" variant="primary" size="md" className="w-full sm:w-auto">
              Subscribe
            </Button>
          </form>
        )}
      </div>
    </section>
  );
}
