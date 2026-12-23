import React, { useState, useEffect, useRef } from 'react';
import { CheckCircle2, ArrowRight, ShieldCheck, BookOpen, Sparkles } from 'lucide-react';
import Container from '../common/Container';
import Button from '../common/Button';
import Badge from '../common/Badge';

export default function AboutSection() {
  const [imageError, setImageError] = useState(false);
  const [isImageVisible, setIsImageVisible] = useState(false);
  const imageFrameRef = useRef(null);

  useEffect(() => {
    const el = imageFrameRef.current;
    if (!el || typeof IntersectionObserver === 'undefined') {
      setIsImageVisible(true);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setIsImageVisible(true);
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.2 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const handleExploreCourses = (e) => {
    if (e && e.preventDefault) {
      e.preventDefault();
    }
    const target = document.getElementById('courses');
    if (target) {
      target.scrollIntoView({ behavior: 'instant', block: 'start' });
      if (window.history && window.history.pushState) {
        window.history.pushState(null, '', '#courses');
      }
    }
  };

  const highlights = [
    'Word-by-word pronunciation and Makharij correction',
    'Special patience and encouragement for slow learners',
    'Safe, comfortable home learning for sisters and children',
    'Male and female Quran scholars available upon request',
  ];

  return (
    <section className="about-section" id="about" aria-label="About the Academy">
      <Container size="xl">
        <div className="about-section__grid">
          {/* Left Column: Editorial Image Composition */}
          <div className="about-section__image-col">
            <div
              ref={imageFrameRef}
              className={`about-section__image-frame ${isImageVisible ? 'about-section__image-frame--visible' : ''}`}
            >
              {!imageError ? (
                <img
                  src="/quran-about.jpg"
                  alt="Online Quran learning desk with open Holy Quran and laptop"
                  className="about-section__image"
                  onError={() => setImageError(true)}
                  loading="lazy"
                />
              ) : (
                <div className="about-section__image-fallback">
                  <BookOpen size={56} />
                  <span>Dedicated Quran Study</span>
                </div>
              )}
              <div className="about-section__badge-overlay">
                <div className="about-section__badge-icon" aria-hidden="true">
                  <ShieldCheck size={20} />
                </div>
                <div>
                  <div className="about-section__badge-title">Dedicated Guidance</div>
                  <div className="about-section__badge-sub">Personalized 1-on-1 Focus</div>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Editorial Text Content */}
          <div className="about-section__content-col">
            <div className="about-section__badge-wrap">
              <Badge variant="emerald" size="sm" icon={<Sparkles size={13} />}>
                About Our Academy
              </Badge>
            </div>

            <h2 className="about-section__title">
              Nurturing Quranic Literacy with Excellence, Patience, and Care
            </h2>

            <p className="about-section__lead">
              At Al-Amir Online Quran Academy, we believe every Muslim deserves access to authentic, high-quality
              Quranic education regardless of age, background, or geographic location.
            </p>

            <p className="about-section__body">
              Learning the Holy Quran online provides families with unprecedented convenience, eliminating
              daily travel while offering one-on-one personalized attention. Our curriculum emphasizes
              the foundational science of <strong>Tajweed</strong>—ensuring accurate phonetic articulation
              and reverent pronunciation from the very first lesson.
            </p>

            <p className="about-section__body">
              We understand that every student progresses at their own pace. Our certified tutors foster a
              gentle, encouraging atmosphere where young beginners and adult learners feel supported,
              confident, and motivated to excel.
            </p>

            {/* Key Pillars Checklist */}
            <ul className="about-section__list" aria-label="Academy key features">
              {highlights.map((h, i) => (
                <li key={i} className="about-section__list-item">
                  <CheckCircle2 size={18} className="about-section__check-icon" aria-hidden="true" />
                  <span>{h}</span>
                </li>
              ))}
            </ul>

            <div className="about-section__cta-wrap">
              <Button
                variant="primary"
                size="md"
                href="#courses"
                icon={<ArrowRight size={16} />}
                iconPosition="right"
                onClick={handleExploreCourses}
              >
                Explore Our Courses
              </Button>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}