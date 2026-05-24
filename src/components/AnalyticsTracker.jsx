import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';

const TRACKING_ID = import.meta.env.VITE_GA_MEASUREMENT_ID;

const AnalyticsTracker = () => {
  const location = useLocation();

  useEffect(() => {
    if (!TRACKING_ID) return;

    if (!window.gtag) {
      const script = document.createElement('script');
      script.async = true;
      script.src = `https://www.googletagmanager.com/gtag/js?id=${TRACKING_ID}`;
      document.head.appendChild(script);

      window.dataLayer = window.dataLayer || [];
      window.gtag = function gtag() {
        window.dataLayer.push(arguments);
      };

      window.gtag('js', new Date());
      window.gtag('config', TRACKING_ID, { send_page_view: false });
    }

    window.gtag('event', 'page_view', {
      page_path: location.pathname + location.search,
      page_title: document.title,
      page_location: window.location.href,
    });
  }, [location]);

  return null;
};

export default AnalyticsTracker;
