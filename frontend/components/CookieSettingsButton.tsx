'use client';

import React from 'react';
import { openCookieSettings } from '../lib/cookies';

export const CookieSettingsButton: React.FC = () => {
  return (
    <button
      type="button"
      onClick={openCookieSettings}
      className="text-zinc-400 hover:text-white transition-colors cursor-pointer text-left"
    >
      Cookie Settings
    </button>
  );
};
