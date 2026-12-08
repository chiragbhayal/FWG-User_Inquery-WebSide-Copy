import React from 'react';
import { useReveal } from '../hooks/useReveal';

const BLOOD_MARKERS = ['Sugar', 'HbA1c', 'Cholesterol', 'Liver', 'Kidney', 'Thyroid', 'Vitamin D', 'B12'];

const CHECK_ITEMS = [
  {
    id: 'blood',
    step: '01',
    title: 'Blood test',
    badge: '35 pts',
    desc: 'Sugar, HbA1c, cholesterol, liver, kidney, thyroid, Vitamin D, B12 and more, by a certified partner lab.',
    icon: '/images/services/blood.webp'
  },
  {
    id: 'body',
    step: '02',
    title: 'Body composition scan',
    badge: '15 pts',
    desc: 'Body fat %, muscle mass, visceral fat, body water and metabolic rate (BMR).',
    icon: '/images/services/body.webp'
  },
  {
    id: 'vitals',
    step: '03',
    title: 'Vitals',
    badge: '10 pts',
    desc: 'Blood pressure, resting heart rate and blood oxygen (SpO2).',
    icon: '/images/services/vitals.webp'
  },
  {
    id: 'strength',
    step: '04',
    title: 'Strength test',
    badge: '10 pts',
    desc: 'Grip strength, push-ups, plank and leg strength, matched to your age.',
    icon: '/images/services/strength.webp'
  },
  {
    id: 'stamina',
    step: '05',
    title: 'Stamina & VO2 max',
    badge: '10 pts',
    desc: 'Step test with heart-rate recovery to estimate your cardio fitness.',
    icon: '/images/services/stamina.webp'
  },
  {
    id: 'posture',
    step: '06',
    title: 'Posture & mobility',
    badge: '10 pts',
    desc: 'Posture analysis, flexibility and joint mobility to spot pain risks early.',
    icon: '/images/services/posture.webp'
  },
  {
    id: 'balance',
    step: '07',
    title: 'Balance & lungs',
    desc: 'Single-leg balance and peak-flow lung capacity test.',
    icon: '/images/services/balance.webp'
  },
  {
    id: 'counselling',
    step: '08',
    title: 'Expert counselling',
    badge: 'Included free',
    desc: 'A one-to-one session to explain your report, plus 3 action steps you can start the same day.',
    icon: '/images/services/counselling.webp'
  }
];

export default function WhatsIncluded() {
  const [ref, visible] = useReveal();

  return (
    <section id="included" className="sec-light">
      <div
        ref={ref}
        className={`wrap reveal${visible ? ' is-in' : ''}`}
        style={{ display: 'flex', flexDirection: 'column', gap: '34px' }}
      >
        <div className="sec-head">
          <span className="eyebrow">WHAT’S INCLUDED</span>
          <h2>A full-body check, not just a weighing scale.</h2>
          <p>
            Looking fit and being healthy are two different things. We measure what’s happening inside, so you know exactly where you stand.
          </p>
        </div>

        {/* Magazine Editorial Feature Banner */}
        <div className="magazine-feature">
          <img
            src="/images/health-consultation.png"
            alt="Indian health specialist reviewing digital biomarker charts on a tablet with a client in a bright clinic"
            className="magazine-feature-img"
          />
          <div style={{ padding: '28px 30px', display: 'flex', flexDirection: 'column', gap: '16px' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '10px', flexWrap: 'wrap' }}>
              <span className="eyebrow">Lab + 1-on-1 Review</span>
              <span
                className="mini-tag"
                style={{ background: 'var(--red-tint)', color: 'var(--red-deep)', borderColor: 'var(--red-border)' }}
              >
                Results in 24–48 hours
              </span>
            </div>
            <h3 style={{ margin: 0, fontSize: '24px', lineHeight: 1.2 }}>
              Blood biomarkers + personal expert walkthrough
            </h3>
            <p style={{ margin: 0, fontSize: '15px', lineHeight: 1.6, color: 'var(--muted)' }}>
              Your certified lab blood panel is combined with your on-site physical stations and explained clearly in a dedicated 1-on-1 counselling session.
            </p>
            <div className="tag-row">
              {BLOOD_MARKERS.map((m) => (
                <span className="mini-tag" style={{ background: '#FFFFFF' }} key={m}>
                  {m}
                </span>
              ))}
            </div>
            <div style={{ paddingTop: '4px' }}>
              <a className="btn btn-primary" href="#book">
                Book your check →
              </a>
            </div>
          </div>
        </div>

        {/* 3D Bento Health Check Cards Grid */}
        <div className="included-bento-grid">
          {CHECK_ITEMS.map((item) => (
            <article className="included-bento-card health-check-detail" id={`check-${item.id}`} key={item.id}>
              <div className="included-bento-media" aria-hidden="true">
                <img
                  src={item.icon}
                  alt=""
                  width="68"
                  height="68"
                  loading="lazy"
                  decoding="async"
                />
              </div>

              <div className="included-bento-body">
                <div className="included-bento-meta">
                  {item.badge && (
                    <span className={`included-bento-badge${item.badge === 'Included free' ? ' is-red' : ''}`}>
                      {item.badge}
                    </span>
                  )}
                  <span className="included-bento-step">{item.step}</span>
                </div>

                <h3>{item.title}</h3>
                <p>{item.desc}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
