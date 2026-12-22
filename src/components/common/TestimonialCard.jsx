import React from 'react';
import { Star, Quote } from 'lucide-react';
import Badge from './Badge';

export default function TestimonialCard({ testimonial }) {
  return (
    <article className="testimonial-card" aria-label={`Testimonial from ${testimonial.name}`}>
      <div className="testimonial-card__header">
        <div className="testimonial-card__stars" aria-label={`Rating: ${testimonial.rating} out of 5 stars`}>
          {[...Array(testimonial.rating)].map((_, i) => (
            <Star key={i} size={15} fill="currentColor" className="testimonial-card__star" />
          ))}
        </div>
        <Badge variant="subtle" size="sm">
          {testimonial.sampleLabel}
        </Badge>
      </div>

      <div className="testimonial-card__quote-wrap">
        <Quote size={24} className="testimonial-card__quote-icon" aria-hidden="true" />
        <p className="testimonial-card__quote">"{testimonial.quote}"</p>
      </div>

      <div className="testimonial-card__author">
        <div className="testimonial-card__avatar" aria-hidden="true">
          {testimonial.name.replace(/^(Sister|Brother)\s+/, '').charAt(0)}
        </div>
        <div className="testimonial-card__meta">
          <h4 className="testimonial-card__name">{testimonial.name}</h4>
          <p className="testimonial-card__relation">{testimonial.relation}</p>
          <span className="testimonial-card__course">{testimonial.course}</span>
        </div>
      </div>
    </article>
  );
}