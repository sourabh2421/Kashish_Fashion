'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { useCartStore } from '@/lib/store/cartStore';
import PlaceholderImage from '@/components/ui/PlaceholderImage';
import Button from '@/components/ui/Button';
import { formatPrice } from '@/lib/utils';

export default function CheckoutPage() {
  const { items, subtotal } = useCartStore();
  const [isProcessing, setIsProcessing] = useState(false);
  const [orderPlaced, setOrderPlaced] = useState(false);
  const [orderId, setOrderId] = useState('');

  const [formData, setFormData] = useState({
    firstName: 'Priya',
    lastName: 'Sharma',
    email: 'priya.sharma@example.com',
    phone: '+91 98765 43210',
    address: '84 Royal Heritage Enclave, Defense Colony',
    city: 'New Delhi',
    state: 'Delhi',
    pincode: '110024',
    paymentMethod: 'card',
    cardNumber: '4532 •••• •••• 8821',
    cardExpiry: '12/28',
    cardCvv: '921',
    upiId: 'priya@upi',
  });

  const handleInputChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>
  ) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handlePlaceOrder = (e: React.FormEvent) => {
    e.preventDefault();
    setIsProcessing(true);

    // Simulate Payment Gateway API processing delay
    setTimeout(() => {
      setIsProcessing(false);
      const generatedId = `KF-${Math.floor(100000 + Math.random() * 900000)}`;
      setOrderId(generatedId);
      setOrderPlaced(true);
    }, 2000);
  };

  if (isProcessing) {
    return (
      <div className="py-24 px-4 max-w-md mx-auto text-center space-y-6">
        <div className="relative mx-auto flex h-20 w-20 items-center justify-center">
          <div className="absolute inset-0 rounded-full border-4 border-gold/30 border-t-maroon animate-spin" />
          <svg className="w-8 h-8 text-maroon" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
          </svg>
        </div>

        <div className="space-y-2">
          <h2 className="font-serif text-2xl font-bold text-maroon">
            Processing Payment...
          </h2>
          <p className="text-xs text-charcoal/70 font-sans">
            Connecting securely with bank payment gateway. Please do not close or refresh this page.
          </p>
        </div>

        <div className="inline-flex items-center gap-2 px-3 py-1 bg-gold/10 border border-gold/40 rounded-[4px] text-[11px] text-maroon font-sans uppercase tracking-widest">
          🔒 256-Bit SSL Encrypted Transaction
        </div>
      </div>
    );
  }

  if (orderPlaced) {
    return (
      <div className="py-16 px-4 max-w-2xl mx-auto space-y-8">
        <div className="p-8 bg-ivory border border-gold/40 rounded-[4px] shadow-sm text-center space-y-6">
          <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-[4px] bg-maroon text-ivory border border-gold">
            <svg className="w-8 h-8 stroke-gold" fill="none" viewBox="0 0 24 24" strokeWidth="2">
              <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
            </svg>
          </div>

          <div className="space-y-2">
            <span className="text-xs uppercase tracking-widest text-gold font-sans font-bold">
              Payment Successful
            </span>
            <h1 className="font-serif text-3xl font-bold text-maroon">
              Order Confirmed #{orderId}
            </h1>
            <p className="text-xs sm:text-sm text-charcoal/80 max-w-md mx-auto leading-relaxed">
              Thank you, <strong className="text-maroon">{formData.firstName}</strong>. Your royal couture order has been passed to our flagship Delhi atelier for bespoke handcrafting.
            </p>
          </div>

          {/* Receipt Breakdown Card */}
          <div className="p-4 bg-[#F8F2E6] border border-gold/30 rounded-[4px] text-left text-xs text-charcoal space-y-3">
            <div className="flex justify-between border-b border-gold/20 pb-2">
              <span className="font-semibold uppercase tracking-wider text-maroon">Order Details</span>
              <span className="text-charcoal/60">{new Date().toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' })}</span>
            </div>

            <div className="space-y-1 text-charcoal/80">
              <p><strong>Shipping To:</strong> {formData.firstName} {formData.lastName}, {formData.address}, {formData.city}, {formData.state} - {formData.pincode}</p>
              <p><strong>Contact:</strong> {formData.email} | {formData.phone}</p>
              <p><strong>Payment Method:</strong> {formData.paymentMethod === 'card' ? 'Credit Card (Paid)' : formData.paymentMethod === 'upi' ? 'UPI Instant Pay (Paid)' : 'Cash on Delivery'}</p>
              <p><strong>Estimated Delivery:</strong> 3–5 Business Days via Insured Courier</p>
            </div>

            <div className="border-t border-gold/30 pt-2 flex justify-between font-serif text-sm font-bold text-maroon">
              <span>Total Paid Amount</span>
              <span>{formatPrice(subtotal())}</span>
            </div>
          </div>

          <div className="flex justify-center gap-4 pt-2">
            <Link href="/collection">
              <Button variant="primary" size="lg">
                Continue Shopping
              </Button>
            </Link>
          </div>
        </div>
      </div>
    );
  }

  if (items.length === 0) {
    return (
      <div className="py-20 px-4 max-w-md mx-auto text-center space-y-4">
        <h1 className="font-serif text-3xl font-bold text-maroon">
          Your Bag is Empty
        </h1>
        <p className="text-xs text-charcoal/70">
          You have no items in your bag to checkout.
        </p>
        <Link href="/collection">
          <Button variant="primary" size="md">
            Browse Collection
          </Button>
        </Link>
      </div>
    );
  }

  return (
    <div className="py-12 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
      <h1 className="font-serif text-3xl font-bold text-maroon mb-8 text-center sm:text-left">
        Checkout & Payment Gateway
      </h1>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Shipping Form & Payment Gateway (7 cols) */}
        <form onSubmit={handlePlaceOrder} className="lg:col-span-7 space-y-6">
          {/* Shipping Address */}
          <div className="p-6 bg-ivory border border-gold/30 rounded-[4px] space-y-4 shadow-xs">
            <h2 className="font-serif text-lg font-semibold text-maroon border-b border-gold/20 pb-2">
              1. Shipping Address
            </h2>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs uppercase tracking-wider text-charcoal mb-1">
                  First Name *
                </label>
                <input
                  type="text"
                  name="firstName"
                  required
                  value={formData.firstName}
                  onChange={handleInputChange}
                  className="w-full px-3 py-2 text-xs bg-ivory border border-gold/40 rounded-[4px] focus:outline-none focus:border-maroon"
                />
              </div>

              <div>
                <label className="block text-xs uppercase tracking-wider text-charcoal mb-1">
                  Last Name *
                </label>
                <input
                  type="text"
                  name="lastName"
                  required
                  value={formData.lastName}
                  onChange={handleInputChange}
                  className="w-full px-3 py-2 text-xs bg-ivory border border-gold/40 rounded-[4px] focus:outline-none focus:border-maroon"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs uppercase tracking-wider text-charcoal mb-1">
                  Email Address *
                </label>
                <input
                  type="email"
                  name="email"
                  required
                  value={formData.email}
                  onChange={handleInputChange}
                  className="w-full px-3 py-2 text-xs bg-ivory border border-gold/40 rounded-[4px] focus:outline-none focus:border-maroon"
                />
              </div>

              <div>
                <label className="block text-xs uppercase tracking-wider text-charcoal mb-1">
                  Phone Number *
                </label>
                <input
                  type="tel"
                  name="phone"
                  required
                  value={formData.phone}
                  onChange={handleInputChange}
                  className="w-full px-3 py-2 text-xs bg-ivory border border-gold/40 rounded-[4px] focus:outline-none focus:border-maroon"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs uppercase tracking-wider text-charcoal mb-1">
                Street Address *
              </label>
              <input
                type="text"
                name="address"
                required
                value={formData.address}
                onChange={handleInputChange}
                className="w-full px-3 py-2 text-xs bg-ivory border border-gold/40 rounded-[4px] focus:outline-none focus:border-maroon"
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div>
                <label className="block text-xs uppercase tracking-wider text-charcoal mb-1">
                  City *
                </label>
                <input
                  type="text"
                  name="city"
                  required
                  value={formData.city}
                  onChange={handleInputChange}
                  className="w-full px-3 py-2 text-xs bg-ivory border border-gold/40 rounded-[4px] focus:outline-none focus:border-maroon"
                />
              </div>

              <div>
                <label className="block text-xs uppercase tracking-wider text-charcoal mb-1">
                  State *
                </label>
                <select
                  name="state"
                  value={formData.state}
                  onChange={handleInputChange}
                  className="w-full px-3 py-2 text-xs bg-ivory border border-gold/40 rounded-[4px] focus:outline-none focus:border-maroon"
                >
                  <option value="Delhi">Delhi NCR</option>
                  <option value="Maharashtra">Maharashtra</option>
                  <option value="Karnataka">Karnataka</option>
                  <option value="Rajasthan">Rajasthan</option>
                  <option value="Telangana">Telangana</option>
                </select>
              </div>

              <div>
                <label className="block text-xs uppercase tracking-wider text-charcoal mb-1">
                  Pincode *
                </label>
                <input
                  type="text"
                  name="pincode"
                  required
                  value={formData.pincode}
                  onChange={handleInputChange}
                  className="w-full px-3 py-2 text-xs bg-ivory border border-gold/40 rounded-[4px] focus:outline-none focus:border-maroon"
                />
              </div>
            </div>
          </div>

          {/* Payment Method Selector */}
          <div className="p-6 bg-ivory border border-gold/30 rounded-[4px] space-y-4 shadow-xs">
            <h2 className="font-serif text-lg font-semibold text-maroon border-b border-gold/20 pb-2">
              2. Select Payment Method
            </h2>

            <div className="space-y-3">
              {/* Card option */}
              <label className={`block p-4 border rounded-[4px] cursor-pointer transition-all ${
                formData.paymentMethod === 'card'
                  ? 'border-maroon bg-gold/10'
                  : 'border-gold/30 hover:border-gold'
              }`}>
                <div className="flex items-center gap-3">
                  <input
                    type="radio"
                    name="paymentMethod"
                    value="card"
                    checked={formData.paymentMethod === 'card'}
                    onChange={handleInputChange}
                    className="text-maroon focus:ring-maroon"
                  />
                  <div>
                    <div className="text-xs font-semibold text-charcoal">Credit / Debit Card (Visa, Mastercard, Amex)</div>
                    <div className="text-[11px] text-charcoal/60">Instant 256-bit encrypted card authorization</div>
                  </div>
                </div>

                {formData.paymentMethod === 'card' && (
                  <div className="mt-4 pt-3 border-t border-gold/20 grid grid-cols-1 sm:grid-cols-3 gap-3">
                    <div className="sm:col-span-3">
                      <label className="block text-[10px] uppercase text-charcoal mb-1">Card Number</label>
                      <input
                        type="text"
                        name="cardNumber"
                        value={formData.cardNumber}
                        onChange={handleInputChange}
                        className="w-full px-3 py-1.5 text-xs bg-ivory border border-gold/40 rounded-[4px]"
                      />
                    </div>
                    <div>
                      <label className="block text-[10px] uppercase text-charcoal mb-1">Expiry (MM/YY)</label>
                      <input
                        type="text"
                        name="cardExpiry"
                        value={formData.cardExpiry}
                        onChange={handleInputChange}
                        className="w-full px-3 py-1.5 text-xs bg-ivory border border-gold/40 rounded-[4px]"
                      />
                    </div>
                    <div>
                      <label className="block text-[10px] uppercase text-charcoal mb-1">CVV</label>
                      <input
                        type="password"
                        name="cardCvv"
                        maxLength={4}
                        value={formData.cardCvv}
                        onChange={handleInputChange}
                        className="w-full px-3 py-1.5 text-xs bg-ivory border border-gold/40 rounded-[4px]"
                      />
                    </div>
                  </div>
                )}
              </label>

              {/* UPI option */}
              <label className={`block p-4 border rounded-[4px] cursor-pointer transition-all ${
                formData.paymentMethod === 'upi'
                  ? 'border-maroon bg-gold/10'
                  : 'border-gold/30 hover:border-gold'
              }`}>
                <div className="flex items-center gap-3">
                  <input
                    type="radio"
                    name="paymentMethod"
                    value="upi"
                    checked={formData.paymentMethod === 'upi'}
                    onChange={handleInputChange}
                    className="text-maroon focus:ring-maroon"
                  />
                  <div>
                    <div className="text-xs font-semibold text-charcoal">UPI / QR Payment (Google Pay, PhonePe, Paytm)</div>
                    <div className="text-[11px] text-charcoal/60">Pay instantly using any UPI app</div>
                  </div>
                </div>

                {formData.paymentMethod === 'upi' && (
                  <div className="mt-4 pt-3 border-t border-gold/20">
                    <label className="block text-[10px] uppercase text-charcoal mb-1">UPI ID / VPA</label>
                    <input
                      type="text"
                      name="upiId"
                      value={formData.upiId}
                      onChange={handleInputChange}
                      className="w-full px-3 py-1.5 text-xs bg-ivory border border-gold/40 rounded-[4px]"
                    />
                  </div>
                )}
              </label>

              {/* COD option */}
              <label className={`block p-4 border rounded-[4px] cursor-pointer transition-all ${
                formData.paymentMethod === 'cod'
                  ? 'border-maroon bg-gold/10'
                  : 'border-gold/30 hover:border-gold'
              }`}>
                <div className="flex items-center gap-3">
                  <input
                    type="radio"
                    name="paymentMethod"
                    value="cod"
                    checked={formData.paymentMethod === 'cod'}
                    onChange={handleInputChange}
                    className="text-maroon focus:ring-maroon"
                  />
                  <div>
                    <div className="text-xs font-semibold text-charcoal">Cash / Pay on Delivery</div>
                    <div className="text-[11px] text-charcoal/60">Pay via cash or card upon delivery.</div>
                  </div>
                </div>
              </label>
            </div>
          </div>

          <Button type="submit" variant="primary" size="lg" fullWidth>
            Pay & Place Order ({formatPrice(subtotal())})
          </Button>
        </form>

        {/* Right Column: Order Summary (5 cols) */}
        <div className="lg:col-span-5 p-6 bg-[#F8F2E6] border border-gold/40 rounded-[4px] space-y-4 sticky top-28">
          <h2 className="font-serif text-lg font-semibold text-maroon border-b border-gold/30 pb-2">
            Order Summary
          </h2>

          <div className="divide-y divide-gold/20 max-h-80 overflow-y-auto no-scrollbar pr-1">
            {items.map((item) => (
              <div key={`${item.id}-${item.size}`} className="py-3 flex gap-3 items-center">
                <div className="relative w-12 h-16 flex-shrink-0 rounded-[4px] overflow-hidden">
                  <PlaceholderImage src={item.image} alt={item.name} aspectRatio="3/4" />
                </div>
                <div className="flex-1 text-xs space-y-0.5">
                  <div className="font-serif font-semibold text-charcoal line-clamp-1">{item.name}</div>
                  <div className="text-[11px] text-charcoal/60">Size: {item.size} | Qty: {item.quantity}</div>
                </div>
                <div className="font-serif text-xs font-bold text-maroon">
                  {formatPrice(item.price * item.quantity)}
                </div>
              </div>
            ))}
          </div>

          <div className="border-t border-gold/30 pt-4 space-y-2 text-xs text-charcoal">
            <div className="flex justify-between">
              <span>Items Subtotal</span>
              <span>{formatPrice(subtotal())}</span>
            </div>
            <div className="flex justify-between text-emerald-800">
              <span>Shipping & Delivery</span>
              <span>FREE</span>
            </div>
            <div className="border-t border-gold/30 pt-3 flex justify-between items-baseline font-serif text-base font-bold text-maroon">
              <span>Total Payable</span>
              <span>{formatPrice(subtotal())}</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
