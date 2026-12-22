import React from 'react';
import { Sparkles, ArrowRight } from 'lucide-react';
import Container from '../common/Container';

export default function AnnouncementBar() {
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

  return (
    <aside className="announcement-bar" aria-label="Academy Announcement">
      <Container size="xl">
        <div className="announcement-bar__content">
          <div className="announcement-bar__badge">
            <Sparkles size={13} className="announcement-bar__icon" aria-hidden="true" />
            <span>Free Evaluation</span>
          </div>
          <p className="announcement-bar__text">
            Start learning today with <strong>3 Free 1-on-1 Trial Classes</strong>. No commitment required.
          </p>
          <a href="#trial" className="announcement-bar__link" onClick={handleTrialClick}>
            <span>Book Free Trial</span>
            <ArrowRight size={13} aria-hidden="true" />
          </a>
        </div>
      </Container>
    </aside>
  );
}