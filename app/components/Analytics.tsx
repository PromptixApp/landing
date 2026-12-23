'use client';

import Script from 'next/script';

export default function Analytics() {
  return (
    <>
      <Script id="google-tag-init">{`
        window.dataLayer = window.dataLayer || [];
        function gtag(){dataLayer.push(arguments);}
        gtag('js', new Date());
        gtag('config', 'G-8Q65N9RD8E');
        gtag('config', 'AW-17526347150');
      `}</Script>
      <Script src="https://www.googletagmanager.com/gtag/js?id=AW-17526347150" />

      <Script id="yandex-metrica-init">{`
        window.ym = window.ym || function(){(ym.a = ym.a || []).push(arguments)};
        ym.l = Date.now();
        ym(103404911, 'init', {
          webvisor: true, clickmap: true, referrer: document.referrer,
          url: location.href, accurateTrackBounce: true, trackLinks: true
        });
      `}</Script>
      <Script src="https://mc.yandex.ru/metrika/tag.js" />

      <Script id="x-pixel-init">{`
        if (!window.twq) {
          window.twq = function(){
            twq.exe ? twq.exe.apply(twq, arguments) : twq.queue.push(arguments);
          };
          twq.version = '1.1';
          twq.queue = [];
        }
        twq('config', 'qcagk');
      `}</Script>
      <Script src="https://static.ads-twitter.com/uwt.js" />
    </>
  );
}
