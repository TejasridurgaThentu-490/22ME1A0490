import React, { useEffect } from 'react';
import { useParams } from 'react-router-dom';
import { findUrlByShortcode, addClick } from '../services/UrlService';
import Logger from '../middleware/logger';

function RedirectHandler() {
  const { shortcode } = useParams();

  useEffect(() => {
    const entry = findUrlByShortcode(shortcode);
    if (!entry) {
      alert('Invalid shortcode');
      return;
    }
    const now = new Date();
    const expiry = new Date(entry.expiresAt);
    if (now > expiry) {
      alert('Link has expired');
      return;
    }

    const click = {
      timestamp: now.toISOString(),
      referrer: document.referrer,
      location: 'Unavailable',
    };
    addClick(shortcode, click);
    Logger.log('Redirected click', click);

    window.location.href = entry.longUrl;
  }, [shortcode]);

  return <div>Redirecting...</div>;
}

export default RedirectHandler;
