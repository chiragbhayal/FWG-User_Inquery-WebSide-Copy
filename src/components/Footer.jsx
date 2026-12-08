import React, { useState } from 'react';

export default function Footer() {
  const [trackingStopped, setTrackingStopped] = useState(false);
  return (
    <footer>
      <div className="wrap foot">
        <div style={{ display: 'flex', flexDirection: 'column', gap: '14px', maxWidth: '440px' }}>
          <a
            href="#top"
            aria-label="Fitness with Gomzi home"
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '14px',
              textDecoration: 'none'
            }}
          >
            <img
              src="/logo.png"
              alt="Fitness with Gomzi"
              style={{ height: '44px', width: 'auto', display: 'block', objectFit: 'contain', flexShrink: 0 }}
            />
            <div style={{ display: 'flex', flexDirection: 'column', gap: '3px' }}>
              <span className="disp" style={{ fontSize: '19px', fontWeight: 800, color: 'var(--ink)', letterSpacing: '-0.01em', lineHeight: 1.2 }}>
                Fitness with Gomzi
              </span>
              <span style={{ fontSize: '11px', fontWeight: 700, color: 'var(--deep)', letterSpacing: '.08em', textTransform: 'uppercase', lineHeight: 1 }}>
                Rapid Fitness Transformer
              </span>
            </div>
          </a>
          <span style={{ fontSize: '14px', lineHeight: 1.6, color: 'var(--muted)' }}>
            Personal training, clinical nutrition and health coaching. Part of FG Group.
          </span>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '8px', fontSize: '14px', maxWidth: '320px' }}>
          <b style={{ color: 'var(--ink)' }}>Head Office</b>
          <span style={{ lineHeight: 1.6, color: 'var(--muted)' }}>
            2, GOMZI Abhushan Bungalows, Char Rasta, near Alkapuri, Shraddha Society, Katargam, Surat, Gujarat 395008
          </span>
          <a href="tel:+918866842520">
            +91 88668 42520
          </a>
          <a href="https://wa.me/918866842520" target="_blank" rel="noopener noreferrer">
            Chat on WhatsApp
          </a>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '8px', fontSize: '14px' }}>
          <b style={{ color: 'var(--ink)' }}>Branches</b>
          <a href="#branches" style={{ color: 'var(--text2)' }}>
            Adajan
          </a>
          <a href="#branches" style={{ color: 'var(--text2)' }}>
            Katargam
          </a>
          <a href="#branches" style={{ color: 'var(--text2)' }}>
            Vesu
          </a>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '8px', fontSize: '14px' }}>
          <b style={{ color: 'var(--ink)' }}>Campaign</b>
          <span style={{ color: 'var(--muted)' }}>Health Score 100 · Check Karo India</span>
          <a href="#faq">
            Privacy &amp; FAQs
          </a>
          <a
            href="https://fggroup.in/cookie-policy"
            target="_blank"
            rel="noopener noreferrer"
            style={{ color: 'var(--text2)' }}
          >
            Cookie &amp; Data Policy
          </a>
          <button
            type="button"
            onClick={() => {
              // Withdraws the agreement given by the cookie banner or the booking form: the visitor
              // tracker stops sharing details and visit activity with the CRM from this browser.
              try {
                if (window.fgTracker && window.fgTracker.rejectCookies) window.fgTracker.rejectCookies();
                else {
                  if (window.fgTracker && window.fgTracker.setConsent) window.fgTracker.setConsent(false);
                  else localStorage.setItem('fg_lead_consent', '0');
                  localStorage.removeItem('fg_vid');
                }
              } catch {}
              setTrackingStopped(true);
            }}
            style={{ background: 'none', border: 0, padding: 0, textAlign: 'left', cursor: 'pointer', font: 'inherit', color: 'var(--muted)' }}
          >
            {trackingStopped ? 'Tracking stopped on this device' : 'Stop tracking on this device'}
          </button>
        </div>
      </div>

      <div style={{ borderTop: '1px solid var(--line)' }}>
        <div className="wrap" style={{ paddingTop: '18px', paddingBottom: '18px', fontSize: '12px', color: 'var(--muted)' }}>
          This is a health and fitness screening, not a medical diagnosis. © {new Date().getFullYear()} FG Group
        </div>
      </div>
    </footer>
  );
}
