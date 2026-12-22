import React, { useState } from 'react';
import { ChevronDown, HelpCircle, ArrowRight } from 'lucide-react';
import Container from '../common/Container';
import SectionHeading from '../common/SectionHeading';
import Button from '../common/Button';
import { faqItems } from '../../data/faq';
import './FAQSection.css';

export default function FAQSection() {
  // Support single active accordion open or toggle
  const [openId, setOpenId] = useState(faqItems[0]?.id || null);

  const toggleAccordion = (id) => {
    setOpenId((prev) => (prev === id ? null : id));
  };

  const handleContactClick = (e) => {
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
    <section className="faq-section" id="faq" aria-label="Frequently Asked Questions">
      <Container size="lg">
        <SectionHeading
          eyebrow="Got Questions?"
          heading="Frequently Asked Questions"
          description="Everything you need to know about our 1-on-1 virtual Quran classes, curriculum selection, tutor arrangements, and technical setup."
          align="center"
        />

        <div className="faq-accordion" role="region" aria-label="FAQ Questions List">
          {faqItems.map((item) => {
            const isOpen = openId === item.id;
            return (
              <div
                key={item.id}
                className={`faq-item ${isOpen ? 'faq-item--open' : ''}`}
              >
                <h3 className="faq-item__heading">
                  <button
                    type="button"
                    className="faq-item__trigger"
                    onClick={() => toggleAccordion(item.id)}
                    aria-expanded={isOpen}
                    aria-controls={`faq-answer-${item.id}`}
                    id={`faq-question-${item.id}`}
                  >
                    <span className="faq-item__question-text">{item.question}</span>
                    <span className="faq-item__icon-wrap" aria-hidden="true">
                      <ChevronDown
                        size={20}
                        className={`faq-item__chevron ${isOpen ? 'faq-item__chevron--rotated' : ''}`}
                      />
                    </span>
                  </button>
                </h3>

                <div
                  id={`faq-answer-${item.id}`}
                  className={`faq-item__content ${isOpen ? 'faq-item__content--open' : ''}`}
                  role="region"
                  aria-labelledby={`faq-question-${item.id}`}
                  hidden={!isOpen}
                >
                  <div className="faq-item__body">
                    <p className="faq-item__answer">{item.answer}</p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Bottom Support CTA */}
        <div className="faq-support-box">
          <div className="faq-support-box__icon" aria-hidden="true">
            <HelpCircle size={24} />
          </div>
          <div className="faq-support-box__text">
            <h4 className="faq-support-box__title">Still have questions?</h4>
            <p className="faq-support-box__desc">Our academic support team is here to assist you anytime.</p>
          </div>
          <Button
            variant="outline"
            size="md"
            href="#contact"
            icon={<ArrowRight size={15} />}
            iconPosition="right"
            onClick={handleContactClick}
          >
            Contact Admissions
          </Button>
        </div>
      </Container>
    </section>
  );
}