import React from 'react';
import Container from '../common/Container';
import SectionHeading from '../common/SectionHeading';
import FeatureCard from '../common/FeatureCard';
import { features } from '../../data/features';

export default function FeaturesSection() {
  return (
    <section className="features-section" id="why-choose-us" aria-label="Why Choose Our Academy">
      <Container size="xl">
        <SectionHeading
          eyebrow="Why Choose Us"
          heading="Dedicated to Providing the Highest Standard of Quranic Education"
          description="We blend traditional Islamic pedagogy with modern interactive online tools to foster deep understanding, tajweed precision, and spiritual growth."
          align="center"
        />

        <div className="features-section__grid">
          {features.map((feature) => (
            <FeatureCard key={feature.id} feature={feature} />
          ))}
        </div>
      </Container>
    </section>
  );
}