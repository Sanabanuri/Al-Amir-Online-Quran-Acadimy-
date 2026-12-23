import React, { useState, useEffect, useRef } from 'react';
import Container from '../common/Container';
import SectionHeading from '../common/SectionHeading';
import CourseCard from '../common/CourseCard';
import { courses } from '../../data/courses';

export default function CoursesSection() {
  const [isGridVisible, setIsGridVisible] = useState(false);
  const gridRef = useRef(null);

  useEffect(() => {
    const el = gridRef.current;
    if (!el || typeof IntersectionObserver === 'undefined') {
      setIsGridVisible(true);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setIsGridVisible(true);
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.1 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <section className="courses-section" id="courses" aria-label="Our Quran Courses">
      <Container size="xl">
        <SectionHeading
          eyebrow="Structured Learning Paths"
          heading="Explore Our Online Quran Courses"
          description="From introductory phonetics in Noorani Qaida to full Quran memorization and Tafseer, our courses provide comprehensive study for learners of all levels."
          align="center"
        />

        <div
          ref={gridRef}
          className={`courses-section__grid ${isGridVisible ? 'courses-section__grid--visible' : ''}`}
        >
          {courses.map((course, index) => (
            <CourseCard key={course.id} course={course} index={index} />
          ))}
        </div>
      </Container>
    </section>
  );
}