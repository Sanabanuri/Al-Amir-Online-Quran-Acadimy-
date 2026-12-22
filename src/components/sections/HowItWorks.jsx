import React from 'react';
import { CalendarCheck, Clock, BookOpen, ArrowRight } from 'lucide-react';
import Container from '../common/Container';
import SectionHeading from '../common/SectionHeading';
import Button from '../common/Button';

const STEPS = [
  {
    stepNumber: '01',
    icon: CalendarCheck,
    title: 'Book a Free Trial',
    desc: 'Submit a simple registration request to schedule an introductory evaluation session with no upfront commitment.',
  },
  {
    stepNumber: '02',
    icon: Clock,
    title: 'Choose a Convenient Schedule',
    desc: 'Coordinate with our academic team to select class timings, days of the week, and tutor preferences that fit your household.',
  },
  {
    stepNumber: '03',
    icon: BookOpen,
    title: 'Start Learning with Your Teacher',
    desc: 'Join your live, interactive 1-on-1 virtual classroom and begin your personalized Quranic recitation journey.',
  },
];

export default function HowItWorks() {
  const handleTrialClick = (e) => {
    if (e && e.preventDefault) {
      e.preventDefault();
    }
    const target = document.getElementById('trial') || document.getElementById('contact');
    if (target) {
      target.scrollIntoView({ behavior: 'instant', block: 'start' });
      if (window.history && window.history.pushState) {
        window.history.pushState(null, '', '#trial');
      }
    }
  };

  return (
    <section className="how-it-works-section" id="how-it-works" aria-label="How It Works">
      <Container size="xl">
        <SectionHeading
          eyebrow="Simple 3-Step Process"
          heading="How It Works"
          description="Embarking on your Quran learning journey is designed to be smooth, convenient, and completely hassle-free."
          align="center"
        />

        <div className="how-it-works__timeline">
          {STEPS.map((step, idx) => {
            const Icon = step.icon;
            return (
              <div key={idx} className="how-it-works__step-card">
                <div className="how-it-works__badge-row">
                  <span className="how-it-works__number">{step.stepNumber}</span>
                  <div className="how-it-works__icon" aria-hidden="true">
                    <Icon size={22} />
                  </div>
                </div>
                <h3 className="how-it-works__step-title">{step.title}</h3>
                <p className="how-it-works__step-desc">{step.desc}</p>
              </div>
            );
          })}
        </div>

        <div className="how-it-works__cta-row">
          <Button
            variant="secondary"
            size="lg"
            href="#trial"
            icon={<ArrowRight size={16} />}
            iconPosition="right"
            onClick={handleTrialClick}
          >
            Start with Free Trial
          </Button>
        </div>
      </Container>
    </section>
  );
}