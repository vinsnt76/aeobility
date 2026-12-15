'use client';

import { useEffect, useRef } from 'react';
import { usePathname } from 'next/navigation';
import Clarity from '@microsoft/clarity';
import { trackConversion } from '@/lib/analytics';

const CLARITY_PROJECT_ID = process.env.NEXT_PUBLIC_CLARITY_ID || 'zk016zby6e';

function getRouteSection(pathname: string): string {
  if (!pathname || pathname === '/') return 'home';
  const segment = pathname.split('/').filter(Boolean)[0];
  return segment || 'home';
}

export default function MicrosoftClarity() {
  const initialized = useRef(false);
  const pathname = usePathname();

  useEffect(() => {
    if (initialized.current || !CLARITY_PROJECT_ID) return;
    Clarity.init(CLARITY_PROJECT_ID);
    Clarity.consentV2({
      ad_Storage: 'granted',
      analytics_Storage: 'granted',
    });
    initialized.current = true;
  }, []);

  useEffect(() => {
    if (!initialized.current || !pathname) return;
    Clarity.setTag('route_section', getRouteSection(pathname));
    Clarity.setTag('route_path', pathname);
  }, [pathname]);

  useEffect(() => {
    const handleTelClick = (event: MouseEvent) => {
      const target = event.target as HTMLElement | null;
      const anchor = target?.closest?.('a[href^="tel:"]') as HTMLAnchorElement | null;
      if (!anchor) return;

      const phoneNumber = anchor.getAttribute('href')?.replace(/^tel:/i, '') || '0480286282';
      const linkLocation = anchor.closest('header')
        ? 'navbar'
        : anchor.closest('footer')
          ? 'footer'
          : 'page_body';

      trackConversion('phone_click', {
        event_category: 'engagement',
        event_label: phoneNumber,
        phone_number: phoneNumber,
        link_location: linkLocation,
        page_path: window.location.pathname,
      });
    };

    document.addEventListener('click', handleTelClick, { capture: true });
    return () => document.removeEventListener('click', handleTelClick, { capture: true });
  }, []);

  return null;
}
