import React from 'react';

const HIGHLIGHTS = [
  'Packages from ₹999',
  '45-minute visit',
  'Report is yours to keep',
  'No obligation to buy'
];

export default function Hero() {
  return (
    <div className="hero-stage">
      <section id="top" className="wrap hero">
        <div className="hero-l">
          <span className="badge-live">
            <i />
            Check Karo India · Health Score Check
          </span>

          <h1>
            Know your <span>Health Score</span> in just 45 minutes.
          </h1>

          <p className="lead">
            A complete, clinical-grade check of your body: blood test, body composition, strength, stamina and posture.
            You get your personal Health Report Card, explained by our experts. Packages start at ₹999.
          </p>

          <div style={{ display: 'flex', gap: '12px', flexWrap: 'wrap' }}>
            <a className="btn btn-primary btn-lg" href="#book">
              Book my slot
              <svg
                width="18"
                height="18"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.4"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path d="M5 12h14M13 6l6 6-6 6" />
              </svg>
            </a>
            <a className="btn btn-ghost btn-lg" href="#how">
              Watch 45-min tour
            </a>
          </div>

          <div className="ticks-light">
            {HIGHLIGHTS.map((item) => (
              <span key={item}>
                <svg
                  width="14"
                  height="14"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="#4E680A"
                  strokeWidth="2.8"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <path d="M20 6 9 17l-5-5" />
                </svg>
                {item}
              </span>
            ))}
          </div>
        </div>

        <div className="hero-r">
          <div className="hero-visual">
            <div className="hero-photo-frame">
              <img
                src="/images/hero-vitals-check.jpg"
                alt="Indian doctor checking resting blood pressure and pulse oximeter vitals on a fitness client"
              />
              <div className="hero-photo-scrim" />
            </div>

            <div className="hero-float-hud">
              <div className="hero-hud-top">
                <div style={{ display: 'flex', alignItems: 'center', gap: '14px' }}>
                  <div style={{ position: 'relative', width: '76px', height: '76px', flex: 'none' }}>
                    <svg
                      width="76"
                      height="76"
                      viewBox="0 0 132 132"
                      role="img"
                      aria-label="Sample Health Score: 78 out of 100"
                    >
                      <defs>
                        <linearGradient id="scoreArcGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                          <stop offset="0%" stopColor="#4E680A" />
                          <stop offset="100%" stopColor="#99C229" />
                        </linearGradient>
                      </defs>
                      <circle cx="66" cy="66" r="54" fill="none" stroke="#E8EFE5" strokeWidth="14" />
                      <circle
                        className="score-arc-anim"
                        cx="66"
                        cy="66"
                        r="54"
                        fill="none"
                        stroke="url(#scoreArcGrad)"
                        strokeWidth="14"
                        strokeLinecap="round"
                        strokeDasharray="265 340"
                        transform="rotate(-90 66 66)"
                      />
                    </svg>
                    <div
                      style={{
                        position: 'absolute',
                        inset: 0,
                        display: 'flex',
                        flexDirection: 'column',
                        alignItems: 'center',
                        justifyContent: 'center'
                      }}
                    >
                      <span className="disp" style={{ fontSize: '23px', fontWeight: 800, lineHeight: 1, color: 'var(--ink)' }}>
                        78
                      </span>
                    </div>
                  </div>

                  <div style={{ display: 'flex', flexDirection: 'column', gap: '3px' }}>
                    <span style={{ fontSize: '10.5px', fontWeight: 700, letterSpacing: '.1em', color: 'var(--deep)', textTransform: 'uppercase' }}>
                      Sample Health Card
                    </span>
                    <span className="disp" style={{ fontSize: '18px', fontWeight: 800, color: 'var(--ink)' }}>
                      Health Age: 41 yrs
                    </span>
                    <span style={{ fontSize: '12px', color: '#9A3412', fontWeight: 700 }}>
                      9 years older than actual age
                    </span>
                  </div>
                </div>

                <span
                  style={{
                    fontSize: '10px',
                    padding: '4px 9px',
                    borderRadius: '999px',
                    background: 'var(--bg-tint)',
                    border: '1px solid rgba(153, 194, 41, 0.45)',
                    color: 'var(--deep)',
                    fontWeight: 700,
                    letterSpacing: '.06em',
                    alignSelf: 'flex-start'
                  }}
                >
                  SAMPLE
                </span>
              </div>

              <div className="hero-hud-metrics">
                <div className="hero-mini-stat">
                  <small>HbA1c</small>
                  <b>
                    <i style={{ background: '#D97706' }} />
                    5.9%
                  </b>
                </div>
                <div className="hero-mini-stat">
                  <small>Vitamin D</small>
                  <b>
                    <i style={{ background: '#DC2626' }} />
                    14 ng/mL
                  </b>
                </div>
                <div className="hero-mini-stat">
                  <small>VO2 max</small>
                  <b>
                    <i style={{ background: '#16A34A' }} />
                    38 · Good
                  </b>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
