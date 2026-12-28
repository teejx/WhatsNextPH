'use client';

import React, { useState, useEffect, useCallback } from 'react';
import Link from 'next/link';
import { Cookie, SlidersHorizontal, X, ShieldCheck } from 'lucide-react';
import {
  DEFAULT_COOKIE_PREFERENCES,
  OPEN_COOKIE_SETTINGS_EVENT,
  getCookiePreferences,
  saveCookiePreferences,
} from '../lib/cookies';

interface CategoryItem {
  key: 'essential' | 'preferences' | 'analytics' | 'marketing';
  title: string;
  description: string;
  locked?: boolean;
}

const COOKIE_CATEGORIES: CategoryItem[] = [
  {
    key: 'essential',
    title: 'Strictly Necessary',
    description:
      'Required for core site functionality, security, rate limiting, and fast page delivery. Always enabled.',
    locked: true,
  },
  {
    key: 'preferences',
    title: 'Preferences & Display',
    description:
      'Remembers your light or dark mode choice and reading display preferences across visits.',
  },
  {
    key: 'analytics',
    title: 'Analytics & Performance',
    description:
      'Helps us understand which stories resonate and monitor page load performance without cross-site tracking.',
  },
  {
    key: 'marketing',
    title: 'Advertising & Sponsorships',
    description:
      'Enables optional editorial sponsor placements and relevant advertising slots when active.',
  },
];

export const CookieBanner: React.FC = () => {
  const [bannerVisible, setBannerVisible] = useState(false);
  const [modalOpen, setModalOpen] = useState(false);
  const [preferences, setPreferences] = useState(DEFAULT_COOKIE_PREFERENCES.preferences);
  const [analytics, setAnalytics] = useState(DEFAULT_COOKIE_PREFERENCES.analytics);
  const [marketing, setMarketing] = useState(DEFAULT_COOKIE_PREFERENCES.marketing);

  const loadStoredIntoDraft = useCallback(() => {
    const saved = getCookiePreferences();
    if (saved) {
      setPreferences(saved.preferences);
      setAnalytics(saved.analytics);
      setMarketing(saved.marketing);
    } else {
      setPreferences(DEFAULT_COOKIE_PREFERENCES.preferences);
      setAnalytics(DEFAULT_COOKIE_PREFERENCES.analytics);
      setMarketing(DEFAULT_COOKIE_PREFERENCES.marketing);
    }
  }, []);

  useEffect(() => {
    const saved = getCookiePreferences();
    let timer: ReturnType<typeof setTimeout> | undefined;

    if (!saved) {
      timer = setTimeout(() => {
        setBannerVisible(true);
      }, 700);
    } else {
      setPreferences(saved.preferences);
      setAnalytics(saved.analytics);
      setMarketing(saved.marketing);
    }

    const handleOpenSettings = () => {
      loadStoredIntoDraft();
      setBannerVisible(false);
      setModalOpen(true);
    };

    window.addEventListener(OPEN_COOKIE_SETTINGS_EVENT, handleOpenSettings);
    return () => {
      if (timer) clearTimeout(timer);
      window.removeEventListener(OPEN_COOKIE_SETTINGS_EVENT, handleOpenSettings);
    };
  }, [loadStoredIntoDraft]);

  useEffect(() => {
    if (!modalOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setModalOpen(false);
        if (!getCookiePreferences()) {
          setBannerVisible(true);
        }
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [modalOpen]);

  const handleAcceptAll = () => {
    saveCookiePreferences({ preferences: true, analytics: true, marketing: true });
    setPreferences(true);
    setAnalytics(true);
    setMarketing(true);
    setBannerVisible(false);
    setModalOpen(false);
  };

  const handleEssentialOnly = () => {
    saveCookiePreferences({ preferences: false, analytics: false, marketing: false });
    setPreferences(false);
    setAnalytics(false);
    setMarketing(false);
    setBannerVisible(false);
    setModalOpen(false);
  };

  const handleSaveCustom = () => {
    saveCookiePreferences({ preferences, analytics, marketing });
    setBannerVisible(false);
    setModalOpen(false);
  };

  const handleOpenCustomize = () => {
    loadStoredIntoDraft();
    setBannerVisible(false);
    setModalOpen(true);
  };

  const handleCloseModal = () => {
    setModalOpen(false);
    if (!getCookiePreferences()) {
      setBannerVisible(true);
    }
  };

  const getCategoryValue = (key: CategoryItem['key']): boolean => {
    if (key === 'essential') return true;
    if (key === 'preferences') return preferences;
    if (key === 'analytics') return analytics;
    return marketing;
  };

  const toggleCategory = (key: CategoryItem['key']) => {
    if (key === 'preferences') setPreferences((v) => !v);
    if (key === 'analytics') setAnalytics((v) => !v);
    if (key === 'marketing') setMarketing((v) => !v);
  };

  return (
    <>
      {bannerVisible && !modalOpen && (
        <aside
          aria-label="Cookie consent banner"
          className="fixed bottom-4 left-4 right-4 sm:left-auto sm:right-6 sm:max-w-md z-40 rounded-xs border border-zinc-200 dark:border-zinc-800 bg-white/95 dark:bg-zinc-900/95 backdrop-blur-md p-5 shadow-2xl transition-all duration-300 animate-in slide-in-from-bottom-4 fade-in"
        >
          <div className="flex items-center gap-2.5">
            <div className="flex h-7 w-7 items-center justify-center rounded-xs bg-zinc-100 dark:bg-zinc-800 text-zinc-950 dark:text-zinc-50 shrink-0">
              <Cookie className="h-4 w-4" />
            </div>
            <div>
              <h3 className="font-sans text-xs font-black uppercase tracking-wider text-zinc-950 dark:text-zinc-50">
                Editorial Privacy & Cookies
              </h3>
              <span className="text-[10px] text-zinc-400 dark:text-zinc-500 font-medium">
                Data Dignity & Minimum Tracking
              </span>
            </div>
          </div>

          <p className="mt-3 text-xs text-zinc-600 dark:text-zinc-400 leading-relaxed">
            We use essential cookies for security and fast delivery, plus optional cookies you control. Read our{' '}
            <Link
              href="/privacy-policy"
              className="underline font-semibold text-zinc-900 dark:text-zinc-200 hover:text-black dark:hover:text-white transition-colors"
            >
              Privacy Policy
            </Link>
            .
          </p>

          <div className="mt-4 flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={handleAcceptAll}
              className="flex-1 sm:flex-none rounded-full bg-zinc-950 dark:bg-zinc-100 px-4 py-2 text-[11px] font-bold uppercase tracking-wider text-white dark:text-zinc-950 hover:bg-zinc-800 dark:hover:bg-zinc-200 transition-colors shadow-xs cursor-pointer text-center"
            >
              Accept All
            </button>
            <button
              type="button"
              onClick={handleEssentialOnly}
              className="flex-1 sm:flex-none rounded-full border border-zinc-200 dark:border-zinc-700 bg-white dark:bg-zinc-800 px-4 py-2 text-[11px] font-bold uppercase tracking-wider text-zinc-800 dark:text-zinc-200 hover:border-zinc-950 dark:hover:border-zinc-500 hover:bg-zinc-50 dark:hover:bg-zinc-700 transition-colors cursor-pointer text-center"
            >
              Essential Only
            </button>
            <button
              type="button"
              onClick={handleOpenCustomize}
              className="inline-flex items-center justify-center gap-1.5 w-full sm:w-auto rounded-full px-3 py-2 text-[11px] font-bold uppercase tracking-wider text-zinc-600 dark:text-zinc-300 hover:text-zinc-950 dark:hover:text-white hover:bg-zinc-100 dark:hover:bg-zinc-800 transition-colors cursor-pointer"
            >
              <SlidersHorizontal className="h-3.5 w-3.5" />
              Customize
            </button>
          </div>
        </aside>
      )}

      {modalOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-xs p-4 animate-in fade-in duration-200"
          role="dialog"
          aria-modal="true"
          aria-labelledby="cookie-preferences-title"
          onClick={(e) => {
            if (e.target === e.currentTarget) handleCloseModal();
          }}
        >
          <div className="w-full max-w-lg rounded-xs border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 shadow-2xl overflow-hidden">
            {/* Header */}
            <div className="flex items-start justify-between gap-4 border-b border-zinc-200 dark:border-zinc-800 px-6 py-5">
              <div className="flex items-center gap-3">
                <div className="flex h-9 w-9 items-center justify-center rounded-xs bg-zinc-100 dark:bg-zinc-900 text-zinc-950 dark:text-zinc-50 shrink-0">
                  <ShieldCheck className="h-5 w-5" />
                </div>
                <div>
                  <h2
                    id="cookie-preferences-title"
                    className="font-sans text-sm sm:text-base font-black uppercase tracking-wider text-zinc-950 dark:text-zinc-50"
                  >
                    Customize Cookie Preferences
                  </h2>
                  <p className="text-[11px] text-zinc-500 dark:text-zinc-400 mt-0.5">
                    Choose which cookies WhatsNextPH may use on this device.
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={handleCloseModal}
                aria-label="Close cookie preferences"
                className="rounded-xs p-1.5 text-zinc-400 hover:text-zinc-950 dark:hover:text-white hover:bg-zinc-100 dark:hover:bg-zinc-900 transition-colors cursor-pointer"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {/* Category Toggles */}
            <div className="divide-y divide-zinc-200 dark:divide-zinc-800 max-h-[60vh] overflow-y-auto px-6">
              {COOKIE_CATEGORIES.map((category) => {
                const enabled = getCategoryValue(category.key);
                return (
                  <div key={category.key} className="py-4 flex items-start justify-between gap-4">
                    <div className="pr-2">
                      <div className="flex items-center gap-2">
                        <span className="font-sans text-xs sm:text-sm font-bold text-zinc-950 dark:text-zinc-50">
                          {category.title}
                        </span>
                        {category.locked && (
                          <span className="rounded-full bg-zinc-100 dark:bg-zinc-800 px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider text-zinc-600 dark:text-zinc-400">
                            Always Active
                          </span>
                        )}
                      </div>
                      <p className="mt-1 text-xs text-zinc-600 dark:text-zinc-400 leading-relaxed">
                        {category.description}
                      </p>
                    </div>

                    <button
                      type="button"
                      role="switch"
                      aria-checked={enabled}
                      aria-label={`Toggle ${category.title} cookies`}
                      disabled={category.locked}
                      onClick={() => toggleCategory(category.key)}
                      className={`relative mt-0.5 inline-flex h-6 w-11 shrink-0 items-center rounded-full border-2 border-transparent transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-zinc-950 dark:focus-visible:ring-zinc-100 ${
                        category.locked
                          ? 'bg-zinc-400 dark:bg-zinc-700 cursor-not-allowed opacity-75'
                          : enabled
                            ? 'bg-zinc-950 dark:bg-zinc-100 cursor-pointer'
                            : 'bg-zinc-200 dark:bg-zinc-800 cursor-pointer'
                      }`}
                    >
                      <span
                        className={`pointer-events-none inline-block h-4 w-4 transform rounded-full shadow-xs transition-transform ${
                          enabled
                            ? 'translate-x-5 bg-white dark:bg-zinc-950'
                            : 'translate-x-0.5 bg-white dark:bg-zinc-400'
                        }`}
                      />
                    </button>
                  </div>
                );
              })}
            </div>

            {/* Footer Actions */}
            <div className="border-t border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900/60 px-6 py-4 flex flex-col-reverse sm:flex-row sm:items-center sm:justify-between gap-2.5">
              <button
                type="button"
                onClick={handleEssentialOnly}
                className="rounded-full border border-zinc-300 dark:border-zinc-700 bg-white dark:bg-zinc-900 px-4 py-2 text-[11px] font-bold uppercase tracking-wider text-zinc-700 dark:text-zinc-200 hover:border-zinc-950 dark:hover:border-zinc-400 transition-colors cursor-pointer"
              >
                Reject Non-Essential
              </button>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={handleSaveCustom}
                  className="flex-1 sm:flex-none rounded-full border border-zinc-950 dark:border-zinc-100 bg-white dark:bg-zinc-950 px-4 py-2 text-[11px] font-bold uppercase tracking-wider text-zinc-950 dark:text-zinc-100 hover:bg-zinc-100 dark:hover:bg-zinc-900 transition-colors cursor-pointer"
                >
                  Save Preferences
                </button>
                <button
                  type="button"
                  onClick={handleAcceptAll}
                  className="flex-1 sm:flex-none rounded-full bg-zinc-950 dark:bg-zinc-100 px-4 py-2 text-[11px] font-bold uppercase tracking-wider text-white dark:text-zinc-950 hover:bg-zinc-800 dark:hover:bg-zinc-200 transition-colors cursor-pointer"
                >
                  Accept All
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
};
