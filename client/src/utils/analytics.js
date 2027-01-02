const GA4_ID = import.meta.env.VITE_GA4_MEASUREMENT_ID || 'G-RMT4PBXGRS';

export const trackEvent = (eventName, params = {}) => {
  if (typeof window === 'undefined') return;
  window.dataLayer = window.dataLayer || [];
  if (typeof window.gtag === 'function') {
    window.gtag('event', eventName, params);
  } else {
    window.dataLayer.push({ event: eventName, ...params });
  }
};

export const trackPageView = (pagePath) => {
  if (typeof window === 'undefined') return;
  if (typeof window.gtag === 'function' && GA4_ID) {
    window.gtag('config', GA4_ID, { page_path: pagePath });
  } else {
    trackEvent('page_view', { page_path: pagePath });
  }
};

export const initAnalytics = () => {
  if (typeof window === 'undefined' || typeof document === 'undefined') return;

  // Global click tracking for Call, WhatsApp & Company Profile PDF conversion buttons
  document.addEventListener(
    'click',
    (e) => {
      const anchor = e.target?.closest?.('a');
      if (!anchor) return;
      const href = anchor.getAttribute('href') || '';
      if (href.startsWith('tel:')) {
        trackEvent('phone_click', { link_url: href, page_path: window.location.pathname });
      } else if (href.includes('wa.me') || href.includes('whatsapp.com')) {
        trackEvent('whatsapp_click', { link_url: href, page_path: window.location.pathname });
      } else if (href.includes('company-profile.pdf')) {
        trackEvent('company_profile_download', { link_url: href, page_path: window.location.pathname });
      }
    },
    { passive: true }
  );

  if (!GA4_ID) return;

  const loadGtag = () => {
    if (document.getElementById('ga4-gtag-script')) return;
    window.dataLayer = window.dataLayer || [];
    window.gtag = function gtag() {
      window.dataLayer.push(arguments);
    };
    window.gtag('js', new Date());
    window.gtag('config', GA4_ID, { anonymize_ip: true });

    const script = document.createElement('script');
    script.id = 'ga4-gtag-script';
    script.async = true;
    script.src = `https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(GA4_ID)}`;
    document.head.appendChild(script);
  };

  if (document.readyState === 'complete') {
    setTimeout(loadGtag, 1500);
  } else {
    window.addEventListener('load', () => setTimeout(loadGtag, 1500), { once: true });
  }
};
