import React, { useState } from 'react';
import { Award, Clock, Users, ArrowRight, BookOpen, Star, Sparkles, CheckCircle2 } from 'lucide-react';
import Container from '../common/Container';
import Button from '../common/Button';
import Badge from '../common/Badge';

export default function HeroSection() {
  const [imageError, setImageError] = useState(false);

  const handleTrialClick = (e) => {
    if (e && e.preventDefault) {
      e.preventDefault();
    }
    const target = document.getElementById('trial');
    if (target) {
      target.scrollIntoView({ behavior: 'instant', block: 'start' });
      if (window.history && window.history.pushState) {
        window.history.pushState(null, '', '#trial');
      }
    }
  };

  const benefits = [
    {
      icon: <Award size={18} className="hero__benefit-svg" />,
      title: 'Qualified Teachers',
      desc: 'Certified male & female tutors',
    },
    {
      icon: <Clock size={18} className="hero__benefit-svg" />,
      title: 'Flexible Timings',
      desc: '24/7 convenient schedules',
    },
    {
      icon: <Users size={18} className="hero__benefit-svg" />,
      title: 'Personalized Learning',
      desc: '1-on-1 pace for all ages',
    },
  ];

  return (
    <section className="hero-section" id="top" aria-label="Welcome to Al-Amir Online Quran Academy">
      {/* Subtle Islamic Motif Accent in Background */}
      <div className="hero__bg-ornament" aria-hidden="true" />

      <Container size="xl">
        <div className="hero__grid">
          {/* Left Column: Text & Value Proposition */}
          <div className="hero__content">
            <div className="hero__badge-wrap">
              <Badge variant="gold" size="sm" icon={<Sparkles size={14} />}>
                Learn Quran Online with Expert Teachers
              </Badge>
            </div>

            <h1 className="hero__title">
              Begin Your Beautiful Journey with the{' '}
              <span className="hero__highlight">Holy Quran</span>
            </h1>

            <p className="hero__description">
              Experience engaging, personalized 1-on-1 online Quran classes tailored for children
              and adults. Master Noorani Qaida, Tajweed, Quran reading, and Hifz from certified
              male and female teachers in the comfort of your home.
            </p>

            <div className="hero__actions">
              <Button
                variant="primary"
                size="lg"
                href="#trial"
                icon={<ArrowRight size={18} />}
                iconPosition="right"
                onClick={handleTrialClick}
              >
                Book a Free Trial
              </Button>
              <Button
                variant="outline"
                size="lg"
                href="#courses"
                icon={<BookOpen size={18} />}
              >
                Explore Our Courses
              </Button>
            </div>

            {/* Three Key Benefits */}
            <div className="hero__benefits">
              {benefits.map((b, idx) => (
                <div key={idx} className="hero__benefit-item">
                  <div className="hero__benefit-icon" aria-hidden="true">
                    {b.icon}
                  </div>
                  <div>
                    <h3 className="hero__benefit-title">{b.title}</h3>
                    <p className="hero__benefit-desc">{b.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Right Column: Visual Composition with Floating Cards */}
          <div className="hero__visual">
            <div className="hero__visual-card">
              {/* Decorative Geometric Glow */}
              <div className="hero__visual-glow" aria-hidden="true" />

              {/* Main Quran Banner Image with Fallback */}
              <div className="hero__image-wrapper">
                {!imageError ? (
                  <img
                    src="/quran-hero.jpg"
                    alt="Open Holy Quran on a traditional wooden stand with warm sunlight"
                    className="hero__image"
                    onError={() => setImageError(true)}
                    loading="eager"
                  />
                ) : (
                  <div className="hero__image-fallback">
                    <BookOpen size={64} className="hero__fallback-icon" />
                    <span className="hero__fallback-text">Holy Quran Academy</span>
                  </div>
                )}
                <div className="hero__image-overlay" aria-hidden="true" />
              </div>

              {/* Floating Information Card 1 (Top Right) */}
              <div className="hero__float-card hero__float-card--top">
                <div className="hero__float-icon hero__float-icon--gold" aria-hidden="true">
                  <Star size={18} fill="currentColor" />
                </div>
                <div>
                  <div className="hero__float-title">Certified Tutors</div>
                  <div className="hero__float-subtitle">Male & Female Scholars</div>
                </div>
              </div>

              {/* Floating Information Card 2 (Bottom Left) */}
              <div className="hero__float-card hero__float-card--bottom">
                <div className="hero__float-icon hero__float-icon--emerald" aria-hidden="true">
                  <CheckCircle2 size={18} />
                </div>
                <div>
                  <div className="hero__float-title">1-on-1 Live Classes</div>
                  <div className="hero__float-subtitle">All Ages & Levels Welcome</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}