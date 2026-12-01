/* FBSJ GA4 — coleta somente após consentimento explícito do visitante. */
(() => {
  'use strict';
  const GA_MEASUREMENT_ID = 'G-8KWCHTZBD3';
  const CONSENT_KEY = 'fbsj_analytics_consent_v1';
  let analyticsStarted = false;

  function startAnalytics() {
    if (analyticsStarted) return;
    analyticsStarted = true;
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
      if (link && link.href.startsWith('https://wa.me/')) {
        window.gtag('event', 'whatsapp_click', { link_url: link.href });
      }
    });
    window.addEventListener('fbsj:lead-success', (event) => {
      window.gtag('event', 'generate_lead', {
        lead_source: event.detail && event.detail.source ? event.detail.source : 'website'
      });
    });
  }

  function showConsentBanner() {
    if (document.getElementById('fbsj-analytics-consent')) return;
    const style = document.createElement('style');
    style.textContent = '#fbsj-analytics-consent{position:fixed;z-index:99999;left:16px;right:16px;bottom:16px;max-width:720px;margin:auto;padding:16px;background:#fff;color:#172033;border:1px solid #d8deea;border-radius:12px;box-shadow:0 8px 32px rgba(0,0,0,.2);font:14px/1.5 Arial,sans-serif}#fbsj-analytics-consent p{margin:0 0 12px}#fbsj-analytics-consent .actions{display:flex;gap:8px;flex-wrap:wrap}#fbsj-analytics-consent button{padding:10px 14px;border:1px solid #173b70;border-radius:7px;background:#173b70;color:#fff;font-weight:600}#fbsj-analytics-consent button.secondary{background:#fff;color:#173b70}#fbsj-analytics-consent a{color:#173b70;text-decoration:underline}';
    document.head.appendChild(style);
    const banner = document.createElement('section');
    banner.id = 'fbsj-analytics-consent';
    banner.setAttribute('role', 'dialog');
    banner.setAttribute('aria-label', 'Preferências de privacidade');
    banner.innerHTML = '<p><strong>Privacidade e medição de acesso</strong><br>Podemos usar o Google Analytics para entender como o site é utilizado e melhorar nossos serviços. A medição só será ativada se você aceitar. Consulte nossa <a href="/politica-de-privacidade.html">Política de Privacidade</a>.</p><div class="actions"><button type="button" data-consent="accepted">Aceitar medição</button><button type="button" class="secondary" data-consent="rejected">Recusar</button></div>';
    banner.addEventListener('click', (event) => {
      const button = event.target.closest('button[data-consent]');
      if (!button) return;
      const choice = button.getAttribute('data-consent');
      try { localStorage.setItem(CONSENT_KEY, choice); } catch (_) {}
      banner.remove();
      if (choice === 'accepted') startAnalytics();
    });
    document.body.appendChild(banner);
  }

  function init() {
    let consent = null;
    try { consent = localStorage.getItem(CONSENT_KEY); } catch (_) {}
    if (consent === 'accepted') startAnalytics();
    else if (consent !== 'rejected') showConsentBanner();
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init, { once: true });
  else init();
})();