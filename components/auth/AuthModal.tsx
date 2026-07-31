'use client';

import React, { useState, useEffect } from 'react';
import { useAuthStore } from '@/lib/store/authStore';
import Button from '@/components/ui/Button';

export default function AuthModal() {
  const {
    isAuthModalOpen,
    closeAuthModal,
    loginWithPhone,
    loginWithEmail,
    loginWithGoogle,
  } = useAuthStore();

  const [loginMethod, setLoginMethod] = useState<'phone' | 'email'>('phone');
  const [phoneStep, setPhoneStep] = useState<'enter-phone' | 'enter-otp'>('enter-phone');

  const [phoneNumber, setPhoneNumber] = useState('');
  const [otpDigits, setOtpDigits] = useState(['', '', '', '']);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [resendTimer, setResendTimer] = useState(30);

  // Countdown timer for OTP resend
  useEffect(() => {
    let timer: NodeJS.Timeout;
    if (phoneStep === 'enter-otp' && resendTimer > 0) {
      timer = setInterval(() => {
        setResendTimer((prev) => prev - 1);
      }, 1000);
    }
    return () => clearInterval(timer);
  }, [phoneStep, resendTimer]);

  const handleSendOtp = (e: React.FormEvent) => {
    e.preventDefault();
    if (phoneNumber.trim().length >= 10) {
      setPhoneStep('enter-otp');
      setResendTimer(30);
    }
  };

  const handleOtpChange = (index: number, value: string) => {
    if (value.length > 1) value = value[value.length - 1];
    const newDigits = [...otpDigits];
    newDigits[index] = value;
    setOtpDigits(newDigits);

    // Auto-focus next input
    if (value && index < 3) {
      const nextInput = document.getElementById(`otp-input-${index + 1}`);
      nextInput?.focus();
    }
  };

  const handleVerifyOtp = (e: React.FormEvent) => {
    e.preventDefault();
    loginWithPhone(phoneNumber);
    resetForm();
  };

  const handleEmailSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (email && email.includes('@')) {
      loginWithEmail(email);
      resetForm();
    }
  };

  const handleGoogleLogin = () => {
    loginWithGoogle();
    resetForm();
  };

  const resetForm = () => {
    setPhoneStep('enter-phone');
    setPhoneNumber('');
    setOtpDigits(['', '', '', '']);
    setEmail('');
    setPassword('');
  };

  // Close on Escape key
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && isAuthModalOpen) {
        closeAuthModal();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isAuthModalOpen, closeAuthModal]);

  if (!isAuthModalOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      {/* Backdrop */}
      <div
        onClick={() => {
          closeAuthModal();
          resetForm();
        }}
        className="fixed inset-0 bg-charcoal/70 backdrop-blur-xs transition-opacity"
        aria-hidden="true"
      />

      {/* Modal Card */}
      <div className="relative z-10 w-full max-w-md bg-ivory rounded-[4px] border border-gold/40 shadow-2xl p-6 sm:p-8 space-y-6">
        {/* Close Button */}
        <button
          type="button"
          onClick={() => {
            closeAuthModal();
            resetForm();
          }}
          className="absolute top-4 right-4 p-1.5 text-charcoal/60 hover:text-maroon rounded-[4px] transition-colors cursor-pointer"
          aria-label="Close authentication modal"
        >
          <svg className="w-5 h-5 stroke-current" fill="none" viewBox="0 0 24 24" strokeWidth="1.5">
            <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
          </svg>
        </button>

        {/* Modal Header */}
        <div className="text-center space-y-1">
          <span className="text-[10px] uppercase tracking-[0.25em] text-gold font-sans font-bold">
            Kashish Atelier
          </span>
          <h2 className="font-serif text-2xl sm:text-3xl font-bold text-maroon">
            Welcome to Kashish
          </h2>
          <p className="text-xs text-charcoal/70 font-sans">
            Log in to manage your haute couture orders & wishlist
          </p>
        </div>

        {/* Method Switch Tabs: Phone vs Email */}
        <div className="flex border-b border-gold/30">
          <button
            type="button"
            onClick={() => {
              setLoginMethod('phone');
              setPhoneStep('enter-phone');
            }}
            className={`flex-1 py-2 text-xs font-sans uppercase tracking-wider text-center font-medium border-b-2 transition-colors cursor-pointer ${
              loginMethod === 'phone'
                ? 'border-maroon text-maroon font-semibold'
                : 'border-transparent text-charcoal/60 hover:text-maroon'
            }`}
          >
            📱 Phone (OTP)
          </button>

          <button
            type="button"
            onClick={() => setLoginMethod('email')}
            className={`flex-1 py-2 text-xs font-sans uppercase tracking-wider text-center font-medium border-b-2 transition-colors cursor-pointer ${
              loginMethod === 'email'
                ? 'border-maroon text-maroon font-semibold'
                : 'border-transparent text-charcoal/60 hover:text-maroon'
            }`}
          >
            ✉️ Email
          </button>
        </div>

        {/* PRIMARY METHOD: Phone Number + OTP */}
        {loginMethod === 'phone' && (
          <div className="space-y-4">
            {phoneStep === 'enter-phone' ? (
              <form onSubmit={handleSendOtp} className="space-y-4">
                <div>
                  <label className="block text-xs font-sans uppercase tracking-wider text-charcoal/80 mb-1">
                    Mobile Number *
                  </label>
                  <div className="flex items-center gap-2">
                    <span className="px-3 py-2.5 bg-[#F5EBD9] border border-gold/40 text-xs font-medium text-maroon rounded-[4px]">
                      🇮🇳 +91
                    </span>
                    <input
                      type="tel"
                      required
                      maxLength={10}
                      placeholder="98765 43210"
                      value={phoneNumber}
                      onChange={(e) => setPhoneNumber(e.target.value.replace(/\D/g, ''))}
                      className="flex-1 px-3 py-2.5 text-xs font-sans bg-ivory border border-gold/40 rounded-[4px] focus:outline-none focus:border-maroon"
                    />
                  </div>
                </div>

                <Button type="submit" variant="primary" size="md" fullWidth disabled={phoneNumber.length < 10}>
                  Send OTP Code
                </Button>
              </form>
            ) : (
              <form onSubmit={handleVerifyOtp} className="space-y-4">
                <div className="text-center space-y-1">
                  <p className="text-xs text-charcoal/80 font-sans">
                    Enter the 4-digit code sent to <strong className="text-maroon">+91 {phoneNumber}</strong>
                  </p>
                  <button
                    type="button"
                    onClick={() => setPhoneStep('enter-phone')}
                    className="text-[11px] text-gold hover:text-maroon underline font-sans"
                  >
                    Change phone number
                  </button>
                </div>

                {/* 4-Digit Input */}
                <div className="flex justify-center gap-3 py-2">
                  {otpDigits.map((digit, idx) => (
                    <input
                      key={idx}
                      id={`otp-input-${idx}`}
                      type="text"
                      inputMode="numeric"
                      maxLength={1}
                      value={digit}
                      onChange={(e) => handleOtpChange(idx, e.target.value)}
                      className="w-12 h-12 text-center text-lg font-bold font-serif bg-ivory border border-gold/50 rounded-[4px] focus:border-maroon focus:outline-none focus:ring-1 focus:ring-maroon text-maroon"
                    />
                  ))}
                </div>

                <Button type="submit" variant="primary" size="md" fullWidth>
                  Verify & Continue
                </Button>

                <div className="text-center">
                  {resendTimer > 0 ? (
                    <span className="text-[11px] text-charcoal/60 font-sans">
                      Resend OTP in <strong className="text-maroon">{resendTimer}s</strong>
                    </span>
                  ) : (
                    <button
                      type="button"
                      onClick={() => setResendTimer(30)}
                      className="text-xs font-sans text-maroon font-semibold hover:underline cursor-pointer"
                    >
                      Resend OTP Now
                    </button>
                  )}
                </div>
              </form>
            )}
          </div>
        )}

        {/* SECONDARY METHOD: Email Login */}
        {loginMethod === 'email' && (
          <form onSubmit={handleEmailSubmit} className="space-y-4">
            <div>
              <label className="block text-xs font-sans uppercase tracking-wider text-charcoal/80 mb-1">
                Email Address *
              </label>
              <input
                type="email"
                required
                placeholder="priya.sharma@example.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full px-3 py-2.5 text-xs font-sans bg-ivory border border-gold/40 rounded-[4px] focus:outline-none focus:border-maroon"
              />
            </div>

            <div>
              <label className="block text-xs font-sans uppercase tracking-wider text-charcoal/80 mb-1">
                Password *
              </label>
              <input
                type="password"
                required
                placeholder="••••••••"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full px-3 py-2.5 text-xs font-sans bg-ivory border border-gold/40 rounded-[4px] focus:outline-none focus:border-maroon"
              />
            </div>

            <Button type="submit" variant="primary" size="md" fullWidth>
              Log In With Email
            </Button>
          </form>
        )}

        {/* Divider */}
        <div className="relative flex py-1 items-center">
          <div className="flex-grow border-t border-gold/30" />
          <span className="flex-shrink mx-3 text-[10px] uppercase font-sans tracking-widest text-charcoal/50">
            Or Continue With
          </span>
          <div className="flex-grow border-t border-gold/30" />
        </div>

        {/* GOOGLE LOGIN BUTTON */}
        <button
          type="button"
          onClick={handleGoogleLogin}
          className="w-full py-2.5 px-4 flex items-center justify-center gap-3 bg-ivory border border-gold/50 rounded-[4px] text-xs font-sans font-medium text-charcoal hover:bg-gold/10 hover:border-gold transition-all cursor-pointer shadow-xs"
        >
          {/* Google SVG Logo */}
          <svg className="w-4 h-4" viewBox="0 0 24 24">
            <path
              fill="#4285F4"
              d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
            />
            <path
              fill="#34A853"
              d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
            />
            <path
              fill="#FBBC05"
              d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.06H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.94l2.85-2.22.81-.63z"
            />
            <path
              fill="#EA4335"
              d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.06l3.66 2.84c.87-2.6 3.3-4.52 6.16-4.52z"
            />
          </svg>
          <span>Continue with Google</span>
        </button>
      </div>
    </div>
  );
}
