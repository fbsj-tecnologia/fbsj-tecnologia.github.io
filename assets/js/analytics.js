/* FBSJ GA4 — configurável; não coleta dados enquanto o ID estiver vazio. */
(() => {
  'use strict';
  const GA_MEASUREMENT_ID = ''; // Inserir o ID real G-XXXXXXXXXX antes de ativar em produção.
  if (!/^G-[A-Z0-9]+$/.test(GA_MEASUREMENT_ID)) return;
  const load = () => {
    window.dataLayer = window.dataLayer || [];
    window.gtag = function(){ window.dataLayer.push(arguments); };
    window.gtag('js', new Date());
    window.gtag('config', GA_MEASUREMENT_ID, { anonymize_ip: true });
    const script = document.createElement('script');
    script.async = true;
    script.src = 'https://www.googletagmanager.com/gtag/js?id=' + encodeURIComponent(GA_MEASUREMENT_ID);
    document.head.appendChild(script);
    document.addEventListener('click', (event) => {
      const link = event.target.closest('a[href]');
      if (link?.href.startsWith('https://wa.me/')) window.gtag('event', 'whatsapp_click', { link_url: link.href });
    });
    window.addEventListener('fbsj:lead-success', (event) => {
      window.gtag('event', 'generate_lead', { lead_source: event.detail?.source || 'website' });
    });
  };
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', load, { once: true });
  else load();
})();
