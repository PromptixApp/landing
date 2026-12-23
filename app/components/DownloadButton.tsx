'use client';

import { DownloadSimple } from '@phosphor-icons/react';
import { getCookieConsent } from '@/lib/cookie-consent';

declare global {
  interface Window {
    twq?: (
      command: string,
      eventName: string,
      parameters?: Record<string, unknown>
    ) => void;
    gtag?: (command: string, event: string, parameters: Record<string, unknown>) => void;
  }
}

const DOWNLOAD_URL = 'https://download.promptix.app';

type DownloadButtonProps = {
  label: string;
  className?: string;
  showIcon?: boolean;
};

export default function DownloadButton({
  label,
  className = '',
  showIcon = true,
}: DownloadButtonProps) {
  return (
    <a
      href={DOWNLOAD_URL}
      target="_blank"
      rel="noopener noreferrer"
      className={`pressable px-hover-opacity inline-flex items-center justify-center gap-2 rounded-full bg-[var(--accent)] px-6 py-3 text-sm font-medium text-[var(--accent-text)] shadow-[0_2px_10px_-2px_rgba(0,0,0,0.35)] ${className}`}
      onClick={(e) => {
        e.preventDefault();
        const accepted = getCookieConsent() === true;
        if (accepted) window.twq?.('event', 'tw-qcagk-qcagn', {});
        if (!accepted || !window.gtag) {
          window.location.href = DOWNLOAD_URL;
          return;
        }

        let started = false;
        const download = () => {
          if (started) return;
          started = true;
          window.location.href = DOWNLOAD_URL;
        };
        setTimeout(download, 900);
        window.gtag('event', 'conversion', {
          send_to: 'AW-17526347150/-hXmCMvKo_cbEI6rm6VB',
          value: 1.0,
          currency: 'USD',
          event_callback: download,
        });
      }}
    >
      {showIcon && <DownloadSimple className="size-4" weight="bold" />}
      {label}
    </a>
  );
}
