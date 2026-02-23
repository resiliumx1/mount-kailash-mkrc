'use client';

import React, { createContext, useContext, useCallback, useState, useEffect } from 'react';
import type { Currency } from '@/lib/currency';

const STORAGE_KEY = 'select-start-currency';

type CurrencyContextType = {
  currency: Currency;
  setCurrency: (c: Currency) => void;
  showBoth: boolean;
  setShowBoth: (v: boolean) => void;
};

const CurrencyContext = createContext<CurrencyContextType | null>(null);

export function CurrencyProvider({ children }: { children: React.ReactNode }) {
  const [currency, setCurrencyState] = useState<Currency>('USD');
  const [showBoth, setShowBoth] = useState(true);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    try {
      const stored = localStorage.getItem(STORAGE_KEY);
      if (stored === 'USD' || stored === 'XCD') setCurrencyState(stored);
      const both = localStorage.getItem(STORAGE_KEY + '-both');
      if (both !== null) setShowBoth(both === 'true');
    } catch {
      // ignore
    }
    setMounted(true);
  }, []);

  const setCurrency = useCallback((c: Currency) => {
    setCurrencyState(c);
    try {
      localStorage.setItem(STORAGE_KEY, c);
    } catch {
      // ignore
    }
  }, []);

  const setShowBothPersist = useCallback((v: boolean) => {
    setShowBoth(v);
    try {
      localStorage.setItem(STORAGE_KEY + '-both', String(v));
    } catch {
      // ignore
    }
  }, []);

  if (!mounted) {
    return <>{children}</>;
  }

  return (
    <CurrencyContext.Provider
      value={{
        currency,
        setCurrency,
        showBoth,
        setShowBoth: setShowBothPersist,
      }}
    >
      {children}
    </CurrencyContext.Provider>
  );
}

const defaultContext: CurrencyContextType = {
  currency: 'USD',
  setCurrency: () => {},
  showBoth: true,
  setShowBoth: () => {},
};

export function useCurrency() {
  const ctx = useContext(CurrencyContext);
  return ctx ?? defaultContext;
}
