import React from 'react';
import Container from '../common/Container';
import SectionHeading from '../common/SectionHeading';
import CourseCard from '../common/CourseCard';
import { courses } from '../../data/courses';

export default function CoursesSection() {
  return (
    <section className="courses-section" id="courses" aria-label="Our Quran Courses">
      <Container size="xl">
        <SectionHeading
          eyebrow="Structured Learning Paths"
          heading="Explore Our Online Quran Courses"
          description="From introductory phonetics in Noorani Qaida to full Quran memorization and Tafseer, our courses provide comprehensive study for learners of all levels."
          align="center"
        />

        <div className="courses-section__grid">
          {courses.map((course) => (
            <CourseCard key={course.id} course={course} />
          ))}
        </div>
      </Container>
    </section>
  );
}