import React from 'react';
import { Award, UserCheck, Calendar, HeartHandshake } from 'lucide-react';
import Container from '../common/Container';

const INDICATORS = [
  {
    icon: Award,
    title: 'Qualified Teachers',
    desc: 'Certified male and female tutors with deep Tajweed mastery',
  },
  {
    icon: UserCheck,
    title: 'Personalized Learning',
    desc: '1-on-1 dedicated attention customized to your pace',
  },
  {
    icon: Calendar,
    title: 'Flexible Schedules',
    desc: '24/7 convenient timings to fit school and work routines',
  },
  {
    icon: HeartHandshake,
    title: 'Children & Adults Welcome',
    desc: 'Nurturing classes for young children, teens, and adults',
  },
];

export default function TrustIndicators() {
  return (
    <section className="trust-indicators" aria-label="Key Academy Pillars">
      <Container size="xl">
        <div className="trust-indicators__grid">
          {INDICATORS.map((item, idx) => {
            const Icon = item.icon;
            return (
              <div key={idx} className="trust-indicator-card">
                <div className="trust-indicator-card__icon" aria-hidden="true">
                  <Icon size={22} />
                </div>
                <div className="trust-indicator-card__content">
                  <h3 className="trust-indicator-card__title">{item.title}</h3>
                  <p className="trust-indicator-card__desc">{item.desc}</p>
                </div>
              </div>
            );
          })}
        </div>
      </Container>
    </section>
  );
}