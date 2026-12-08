import React from 'react';

export default function BottomCTA() {
  return (
    <section className="sec-light" style={{ paddingTop: 0 }}>
      <div className="wrap">
        <div
          style={{
            background: 'linear-gradient(135deg, #F4F9E6 0%, #E7F1C8 100%)',
            borderRadius: 'var(--radius-xl)',
            padding: '44px 36px',
            display: 'flex',
            flexWrap: 'wrap',
            justifyContent: 'space-between',
            alignItems: 'center',
            gap: '24px',
            border: '1.5px solid rgba(153, 194, 41, 0.55)',
            boxShadow: 'var(--shadow-volt)'
          }}
        >
          <div style={{ display: 'flex', flexDirection: 'column', gap: '8px', maxWidth: '620px' }}>
            <h2 style={{ margin: 0, fontSize: 'clamp(28px, 3.8vw, 40px)', lineHeight: 1.08, fontWeight: 800, color: 'var(--ink)' }}>
              Book your blood test &amp; <span style={{ color: 'var(--red)' }}>health check</span>.
            </h2>
            <span style={{ fontSize: '16.5px', lineHeight: 1.6, color: 'var(--text2)', fontWeight: 600 }}>
              Blood tests, body composition and fitness checks in one 45-minute visit. Packages start at <strong style={{ color: 'var(--deep)' }}>₹999</strong>.
            </span>
          </div>
          <a className="btn btn-primary btn-lg" href="#book">
            Enquire &amp; book →
          </a>
        </div>
      </div>
    </section>
  );
}
