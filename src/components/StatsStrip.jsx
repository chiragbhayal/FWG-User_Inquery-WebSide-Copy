import React from 'react';

const TICKER_ITEMS = [
  '10+ Health Checks',
  'Blood Biomarkers (HbA1c, Thyroid, Vit D)',
  'Body Composition Scan',
  'VO2 Max & Stamina',
  'Grip & Core Strength',
  'Posture & Mobility',
  '1-on-1 Expert Counselling',
  'Adajan · Katargam · Vesu'
];

export default function StatsStrip() {
  return (
    <>
      <div className="marquee-bar" aria-hidden="true">
        <div className="marquee-track">
          {[...TICKER_ITEMS, ...TICKER_ITEMS].map((item, idx) => (
            <span className="marquee-item" key={idx}>
              <i />
              {item}
            </span>
          ))}
        </div>
      </div>

      <section className="wrap stats-bento-wrap" style={{ paddingTop: '28px' }} aria-label="Key highlights">
        <div className="volt-band">
          <div className="volt-band-inner">
            <div className="volt-stats">
              <div>
                <span className="disp">10+</span>
                <small>health checks in one visit</small>
              </div>
              <div>
                <span className="disp">45 min</span>
                <small>on-site health check</small>
              </div>
              <div>
                <span className="disp">₹999+</span>
                <small>transparent package pricing</small>
              </div>
            </div>

            <div className="volt-cta-group">
              <span
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '7px',
                  padding: '7px 13px',
                  borderRadius: '999px',
                  background: '#FFFFFF',
                  border: '1px solid var(--red-border)',
                  fontSize: '12.5px',
                  fontWeight: 600,
                  color: 'var(--ink)',
                  whiteSpace: 'nowrap'
                }}
              >
                <span style={{ width: '7px', height: '7px', borderRadius: '50%', background: 'var(--red)' }} aria-hidden="true" />
                Need help choosing a package?
              </span>
              <a className="btn btn-primary" href="tel:+918866842520" style={{ minHeight: '42px', padding: '0 18px', fontSize: '14px' }}>
                Speak to our team →
              </a>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
