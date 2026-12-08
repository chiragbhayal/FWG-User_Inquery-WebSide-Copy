import React from 'react';
import { useReveal } from '../hooks/useReveal';

const BLOOD_MARKERS = ['Sugar', 'HbA1c', 'Cholesterol', 'Liver', 'Kidney', 'Thyroid', 'Vitamin D', 'B12'];

const CHECK_ITEMS = [
  {
    id: 'blood',
    cat: 'lab',
    title: 'Blood test',
    badge: '35 pts',
    desc: 'Sugar, HbA1c, cholesterol, liver, kidney, thyroid, Vitamin D, B12 and more, by a certified partner lab.',
    icon: (
      <svg width="21" height="21" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M12 2.5s6 6.5 6 11a6 6 0 0 1-12 0c0-4.5 6-11 6-11z" />
      </svg>
    )
  },
  {
    id: 'body',
    cat: 'lab',
    title: 'Body composition scan',
    badge: '15 pts',
    desc: 'Body fat %, muscle mass, visceral fat, body water and metabolic rate (BMR).',
    icon: (
      <svg width="21" height="21" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <circle cx="12" cy="5" r="2.5" />
        <path d="M12 8v6M8 22l4-8 4 8M6 11h12" />
      </svg>
    )
  },
  {
    id: 'vitals',
    cat: 'lab',
    title: 'Vitals',
    badge: '10 pts',
    desc: 'Blood pressure, resting heart rate and blood oxygen (SpO2).',
    icon: (
      <svg width="21" height="21" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.7l-1-1.1a5.5 5.5 0 0 0-7.8 7.8L12 21.2l8.8-8.8a5.5 5.5 0 0 0 0-7.8z" />
      </svg>
    )
  },
  {
    id: 'strength',
    cat: 'fitness',
    title: 'Strength test',
    badge: '10 pts',
    desc: 'Grip strength, push-ups, plank and leg strength, matched to your age.',
    icon: (
      <svg width="21" height="21" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M6.5 6.5v11M17.5 6.5v11M3 9v6M21 9v6M6.5 12h11" />
      </svg>
    )
  },
  {
    id: 'stamina',
    cat: 'fitness',
    title: 'Stamina & VO2 max',
    badge: '10 pts',
    desc: 'Step test with heart-rate recovery to estimate your cardio fitness.',
    icon: (
      <svg width="21" height="21" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M3 12h4l2-5 4 10 2-5h6" />
      </svg>
    )
  },
  {
    id: 'posture',
    cat: 'fitness',
    title: 'Posture & mobility',
    badge: '10 pts',
    desc: 'Posture analysis, flexibility and joint mobility to spot pain risks early.',
    icon: (
      <svg width="21" height="21" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M12 3v18M8 7h8M7 12h10M9 17h6" />
      </svg>
    )
  },
  {
    id: 'balance',
    cat: 'fitness',
    title: 'Balance & lungs',
    desc: 'Single-leg balance and peak-flow lung capacity test.',
    icon: (
      <svg width="21" height="21" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M8 3c-3 3-3 7 0 10M16 3c3 3 3 7 0 10M12 13v8M9 21h6" />
      </svg>
    )
  },
  {
    id: 'counselling',
    cat: 'coaching',
    title: 'Expert counselling',
    badge: 'Included free',
    desc: 'A one-to-one session to explain your report, plus 3 action steps you can start the same day.',
    icon: (
      <svg width="21" height="21" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
      </svg>
    )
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
              <span className="mini-tag" style={{ background: '#FFFFFF' }}>Results in 24–48 hours</span>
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

        {/* Clean Borderless Hairline Editorial List */}
        <div className="editorial-rows">
          {CHECK_ITEMS.map((item) => (
            <div className="editorial-row" key={item.id}>
              <div className="ico">{item.icon}</div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '5px', flex: 1 }}>
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '10px' }}>
                  <h3 style={{ margin: 0, fontSize: '17.5px' }}>{item.title}</h3>
                  {item.badge && (
                    <span className="mini-tag" style={{ background: 'var(--bg-tint)', color: 'var(--deep)', borderColor: 'rgba(153, 194, 41, 0.4)' }}>
                      {item.badge}
                    </span>
                  )}
                </div>
                <p style={{ margin: 0, fontSize: '14.5px', lineHeight: 1.58, color: 'var(--muted)' }}>
                  {item.desc}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
