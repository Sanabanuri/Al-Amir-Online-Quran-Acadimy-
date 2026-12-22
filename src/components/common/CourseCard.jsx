import React from 'react';
import {
  BookOpen,
  Compass,
  Sparkles,
  Award,
  BookmarkCheck,
  HeartHandshake,
  ArrowRight,
  Check,
} from 'lucide-react';
import Button from './Button';
import Badge from './Badge';

const ICON_MAP = {
  BookOpen,
  Compass,
  Sparkles,
  Award,
  BookmarkCheck,
  HeartHandshake,
};

export default function CourseCard({ course, onSelectCourse }) {
  const IconComponent = ICON_MAP[course.iconName] || BookOpen;

  const handleLearnMore = (e) => {
    if (e && e.preventDefault) {
      e.preventDefault();
    }
    if (onSelectCourse) {
      onSelectCourse(course);
      return;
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
    <article className="course-card" aria-labelledby={`course-title-${course.id}`}>
      <div className="course-card__header">
        <div className="course-card__icon-wrap" aria-hidden="true">
          <IconComponent size={24} />
        </div>
        <Badge variant="gold" size="sm">
          {course.tag}
        </Badge>
      </div>

      <div className="course-card__body">
        <h3 id={`course-title-${course.id}`} className="course-card__title">
          {course.title}
        </h3>
        <p className="course-card__desc">{course.description}</p>

        {course.features && (
          <ul className="course-card__features" aria-label="Key course features">
            {course.features.map((feat, idx) => (
              <li key={idx} className="course-card__feature-item">
                <Check size={14} className="course-card__check-icon" aria-hidden="true" />
                <span>{feat}</span>
              </li>
            ))}
          </ul>
        )}
      </div>

      <div className="course-card__footer">
        <Button
          variant="outline"
          size="sm"
          href="#contact"
          className="course-card__btn"
          icon={<ArrowRight size={14} />}
          iconPosition="right"
          onClick={handleLearnMore}
        >
          Learn More
        </Button>
      </div>
    </article>
  );
}