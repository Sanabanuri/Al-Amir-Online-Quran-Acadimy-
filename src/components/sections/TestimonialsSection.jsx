import React, { useState, useEffect } from 'react';
import { ChevronLeft, ChevronRight, Info } from 'lucide-react';
import Container from '../common/Container';
import SectionHeading from '../common/SectionHeading';
import TestimonialCard from '../common/TestimonialCard';
import { sampleTestimonials } from '../../data/testimonials';
import './TestimonialsSection.css';

export default function TestimonialsSection() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const total = sampleTestimonials.length;

  const handlePrev = () => {
    setCurrentIndex((prev) => (prev === 0 ? total - 1 : prev - 1));
  };

  const handleNext = () => {
    setCurrentIndex((prev) => (prev === total - 1 ? 0 : prev + 1));
  };

  return (
    <section className="testimonials-section" id="testimonials" aria-label="Student & Parent Testimonials">
      <Container size="xl">
        <SectionHeading
          eyebrow="Student & Parent Voices"
          heading="What Families Say About Learning With Us"
          description="Discover how one-on-one personalized tutoring and supportive female & male teachers empower learners of all ages to connect with the Holy Quran."
          align="center"
        />

        {/* Informative Sample Notice */}
        <div className="testimonials-notice" role="note">
          <Info size={16} className="testimonials-notice__icon" aria-hidden="true" />
          <span>Representative sample reflections illustrating typical student learning experiences.</span>
        </div>

        {/* Carousel Container */}
        <div className="testimonials-carousel" role="region" aria-roledescription="carousel" aria-label="Testimonials Carousel">
          <div className="testimonials-carousel__viewport">
            <div
              className="testimonials-carousel__track"
              style={{
                transform: `translateX(-${currentIndex * 100}%)`,
              }}
            >
              {sampleTestimonials.map((item, idx) => (
                <div
                  key={item.id}
                  className="testimonials-carousel__slide"
                  role="group"
                  aria-roledescription="slide"
                  aria-label={`${idx + 1} of ${total}`}
                  aria-hidden={idx !== currentIndex}
                >
                  <TestimonialCard testimonial={item} />
                </div>
              ))}
            </div>
          </div>

          {/* Carousel Controls */}
          <div className="testimonials-carousel__controls">
            <button
              type="button"
              className="testimonials-carousel__btn"
              onClick={handlePrev}
              aria-label="Previous testimonial"
            >
              <ChevronLeft size={20} />
            </button>

            <div className="testimonials-carousel__dots" role="tablist" aria-label="Testimonial slides">
              {sampleTestimonials.map((_, idx) => (
                <button
                  key={idx}
                  type="button"
                  role="tab"
                  className={`testimonials-carousel__dot ${idx === currentIndex ? 'testimonials-carousel__dot--active' : ''}`}
                  onClick={() => setCurrentIndex(idx)}
                  aria-label={`Go to testimonial slide ${idx + 1}`}
                  aria-selected={idx === currentIndex}
                />
              ))}
            </div>

            <button
              type="button"
              className="testimonials-carousel__btn"
              onClick={handleNext}
              aria-label="Next testimonial"
            >
              <ChevronRight size={20} />
            </button>
          </div>
        </div>
      </Container>
    </section>
  );
}