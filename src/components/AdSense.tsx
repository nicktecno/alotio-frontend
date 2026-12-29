'use client';

import { useEffect } from 'react';
import Script from 'next/script';
import { usePathname } from 'next/navigation';
import { ADSENSE_CLIENT } from '@/lib/adsense';

const CONSENT_KEY = 'alotio-cookie-consent';
const CONSENT_EVENT = 'alotio:cookie-consent-change';

/**
 * Rotas de aplicativo/autenticação/formulários/checkout/parceiros onde o Google AdSense
 * proíbe ou atrapalha a execução de Auto Ads (política de anúncios em telas sem conteúdo editorial,
 * áreas restritas ou página de parceiro concorrente).
 */
const DISALLOWED_AD_PREFIXES = [
  '/login',
  '/cadastro',
  '/esqueci-senha',
  '/redefinir-senha',
  '/dashboard',
  '/admin',
  '/lojista',
  '/fatura',
  '/acompanhamento',
  '/contrato',
  '/contato',
  '/privacidade',
  '/termos-de-uso',
  '/termos-transportador',
  '/seguro',
];

export function isAdSenseAllowedPath(pathname: string | null): boolean {
  if (!pathname) return false;
  return !DISALLOWED_AD_PREFIXES.some(
    (prefix) => pathname === prefix || pathname.startsWith(`${prefix}/`) || pathname.startsWith(`${prefix}-`),
  );
}

function syncConsentFlag() {
  if (typeof window === 'undefined') return;
  const consent = window.localStorage.getItem(CONSENT_KEY);
  const win = window as unknown as {
    adsbygoogle?: unknown[] & { requestNonPersonalizedAds?: number };
  };
  win.adsbygoogle = win.adsbygoogle || [];
  win.adsbygoogle.requestNonPersonalizedAds = consent === 'accepted' ? 0 : 1;
}

export default function AdSense() {
  const pathname = usePathname();
  const allowed = isAdSenseAllowedPath(pathname);

  useEffect(() => {
    if (typeof document === 'undefined') return;
    document.body.classList.toggle('adsense-disabled', !allowed);
    if (!allowed) {
      document.querySelectorAll('.google-auto-placed').forEach((el) => el.remove());
    }
  }, [allowed, pathname]);

  useEffect(() => {
    syncConsentFlag();
    const onConsentChange = () => syncConsentFlag();
    window.addEventListener(CONSENT_EVENT, onConsentChange);
    window.addEventListener('storage', onConsentChange);
    return () => {
      window.removeEventListener(CONSENT_EVENT, onConsentChange);
      window.removeEventListener('storage', onConsentChange);
    };
  }, []);

  if (!ADSENSE_CLIENT || !allowed) return null;

  return (
    <Script
      id="google-adsense"
      src={`https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=${ADSENSE_CLIENT}`}
      strategy="afterInteractive"
      crossOrigin="anonymous"
    />
  );
}
