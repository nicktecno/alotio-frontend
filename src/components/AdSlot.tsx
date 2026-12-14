'use client';

import { useEffect, useRef } from 'react';
import { usePathname } from 'next/navigation';
import { ADSENSE_CLIENT } from '@/lib/adsense';
import { isAdSenseAllowedPath } from './AdSense';

type AdSlotProps = {
  /** ID do bloco de anúncio criado no painel do AdSense (data-ad-slot). */
  slot?: string;
  format?: string;
  layout?: 'in-article';
  /** Classe aplicada ao wrapper — use para controlar espaçamento/fundo da seção. */
  className?: string;
  /** Classe aplicada ao container interno — padrão centraliza em max-w-5xl. */
  containerClassName?: string;
  /** Rótulo "Publicidade" exigido por boas práticas de transparência. */
  label?: string;
};

export default function AdSlot({
  slot,
  format = 'auto',
  layout,
  className = '',
  containerClassName = 'max-w-5xl mx-auto px-4 sm:px-6 lg:px-8',
  label = 'Publicidade',
}: AdSlotProps) {
  const pathname = usePathname();
  const insRef = useRef<HTMLModElement>(null);
  const allowed = isAdSenseAllowedPath(pathname);
  const insKey = `${pathname ?? ''}-${slot ?? ''}-${layout ?? 'standard'}`;

  useEffect(() => {
    if (!ADSENSE_CLIENT || !slot || !allowed) return;
    const insEl = insRef.current;
    if (!insEl || insEl.getAttribute('data-adsbygoogle-status')) return;

    try {
      const consent =
        typeof window !== 'undefined'
          ? window.localStorage.getItem('alotio-cookie-consent')
          : null;
      const win = window as unknown as {
        adsbygoogle?: unknown[] & { requestNonPersonalizedAds?: number };
      };
      win.adsbygoogle = win.adsbygoogle || [];
      if (consent !== 'accepted') {
        win.adsbygoogle.requestNonPersonalizedAds = 1;
      }
      win.adsbygoogle.push({});
    } catch {
      // Bloqueadores de anúncio podem impedir o carregamento — o slot apenas fica vazio.
    }
  }, [slot, allowed, insKey]);

  if (!ADSENSE_CLIENT || !slot || !allowed) return null;

  const isInArticle = layout === 'in-article';

  return (
    <div className={`ad-slot-container w-full overflow-hidden ${className}`}>
      <div className={containerClassName}>
        <span className="block text-[10px] uppercase tracking-widest text-gray-400 mb-1 text-center">
          {label}
        </span>
        {isInArticle ? (
          <ins
            key={insKey}
            ref={insRef}
            className="adsbygoogle block"
            style={{ display: 'block', textAlign: 'center' }}
            data-ad-layout="in-article"
            data-ad-format="fluid"
            data-ad-client={ADSENSE_CLIENT}
            data-ad-slot={slot}
          />
        ) : (
          <ins
            key={insKey}
            ref={insRef}
            className="adsbygoogle block"
            style={{ display: 'block' }}
            data-ad-client={ADSENSE_CLIENT}
            data-ad-slot={slot}
            data-ad-format={format}
            data-full-width-responsive="true"
          />
        )}
      </div>
    </div>
  );
}
