'use client';

import { useState } from 'react';
import SplashScreen from './SplashScreen';

interface PageClientLayoutProps {
  children: React.ReactNode;
}

export default function PageClientLayout({ children }: PageClientLayoutProps) {
  const [splashDone, setSplashDone] = useState(false);

  return (
    <>
      {!splashDone && <SplashScreen onComplete={() => setSplashDone(true)} />}
      <div style={{ opacity: splashDone ? 1 : 0, transition: 'opacity 0.4s ease' }}>
        {children}
      </div>
    </>
  );
}
