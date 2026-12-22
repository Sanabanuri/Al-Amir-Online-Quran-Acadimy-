import React from 'react';
import { Check, ArrowRight, Info, Sparkles } from 'lucide-react';
import Container from '../common/Container';
import SectionHeading from '../common/SectionHeading';
import Button from '../common/Button';
import Badge from '../common/Badge';
import { samplePricingPlans } from '../../data/pricing';
import './PricingSection.css';

export default function PricingSection() {
  const handlePlanClick = (e, planTitle) => {
    if (e && e.preventDefault) {
      e.preventDefault();
    }
    const target = document.getElementById('contact');
    if (target) {
      target.scrollIntoView({ behavior: 'instant', block: 'start' });
      if (window.history && window.history.pushState) {
        window.history.pushState(null, '', '#contact');
      }
    }
  };

  return (
    <section className="pricing-section" id="pricing" aria-label="Tuition Packages">
      <Container size="xl">
        <SectionHeading
          eyebrow="Tuition & Packages"
          heading="Flexible Plans Tailored to Your Schedule"
          description="Select a class frequency that comfortably integrates into your family routine. Every package features personalized 1-on-1 tutoring with no long-term contracts."
          align="center"
        />

        {/* Informative Sample Disclaimer */}
        <div className="pricing-disclaimer" role="note">
          <Info size={16} className="pricing-disclaimer__icon" aria-hidden="true" />
          <span>
            <strong>Sample Tuition Rates:</strong> Prices below illustrate typical plans. Contact us for exact quotes in your local currency and multi-student family discounts.
          </span>
        </div>

        {/* Pricing Cards Grid */}
        <div className="pricing-grid">
          {samplePricingPlans.map((plan) => (
            <div
              key={plan.id}
              className={`pricing-card ${plan.isPopular ? 'pricing-card--popular' : ''}`}
            >
              {plan.isPopular && (
                <div className="pricing-card__popular-badge">
                  <Badge variant="gold" size="sm" icon={<Sparkles size={13} />}>
                    Most Popular
                  </Badge>
                </div>
              )}

              <div className="pricing-card__header">
                <h3 className="pricing-card__title">{plan.title}</h3>
                <p className="pricing-card__tagline">{plan.tagline}</p>
              </div>

              <div className="pricing-card__price-box">
                <div className="pricing-card__price-wrap">
                  <span className="pricing-card__currency">{plan.samplePrice}</span>
                  <span className="pricing-card__period">/{plan.period.replace('per ', '')}</span>
                </div>
                <div className="pricing-card__sample-tag">*Sample Estimate</div>
              </div>

              <div className="pricing-card__meta">
                <div className="pricing-card__classes-count">{plan.classesCount}</div>
                <div className="pricing-card__duration">{plan.duration}</div>
              </div>

              <ul className="pricing-card__features" aria-label={`Features of ${plan.title}`}>
                {plan.features.map((feat, i) => (
                  <li key={i} className="pricing-card__feature-item">
                    <Check size={16} className="pricing-card__check-icon" aria-hidden="true" />
                    <span>{feat}</span>
                  </li>
                ))}
              </ul>

              <div className="pricing-card__footer">
                <Button
                  variant={plan.isPopular ? 'secondary' : 'outline'}
                  size="md"
                  href="#contact"
                  className="pricing-card__btn"
                  icon={<ArrowRight size={15} />}
                  iconPosition="right"
                  onClick={(e) => handlePlanClick(e, plan.title)}
                >
                  {plan.ctaText}
                </Button>
              </div>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}