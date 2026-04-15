'use client';

import { ReactNode } from 'react';
import { useInvoiceStore } from '@/lib/store';

export default function StoreProvider({ children }: { children: ReactNode }) {
  // Trigger hydration on mount
  const getState = useInvoiceStore.getState();
  
  return <>{children}</>;
}