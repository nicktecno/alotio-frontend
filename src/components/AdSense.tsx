'use client';

import Script from 'next/script';
import { usePathname } from 'next/navigation';

const ADSENSE_CLIENT = process.env.NEXT_PUBLIC_ADSENSE_CLIENT;

/**
 * Rotas de aplicativo/autenticação/formulários/checkout onde o Google AdSense
 * proíbe a execução de Auto Ads (política de anúncios em telas sem conteúdo editorial
 * ou áreas restritas).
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
  '/contrato',
  '/contato',
  '/privacidade',
  '/termos-de-uso',
  '/termos-transportador',
];

export function isAdSenseAllowedPath(pathname: string | null): boolean {
  if (!pathname) return false;
  return !DISALLOWED_AD_PREFIXES.some(
    (prefix) => pathname === prefix || pathname.startsWith(`${prefix}/`) || pathname.startsWith(`${prefix}-`),
  );
}

export default function AdSense() {
  const pathname = usePathname();
  if (!ADSENSE_CLIENT || !isAdSenseAllowedPath(pathname)) return null;

  return (
    <Script
      id="google-adsense"
      src={`https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=${ADSENSE_CLIENT}`}
      strategy="afterInteractive"
      crossOrigin="anonymous"
    />
  );
}
