import React from 'react';
import {
  GraduationCap,
  UserCheck,
  Clock,
  Smile,
  Sliders,
  CheckCircle2,
  Home,
  BarChart2,
  HelpCircle,
} from 'lucide-react';

const FEATURE_ICON_MAP = {
  GraduationCap,
  UserCheck,
  Clock,
  Smile,
  Sliders,
  CheckCircle2,
  Home,
  BarChart2,
};

export default function FeatureCard({ feature }) {
  const IconComponent = FEATURE_ICON_MAP[feature.iconName] || HelpCircle;

  return (
    <div className="feature-card">
      <div className="feature-card__icon" aria-hidden="true">
        <IconComponent size={22} />
      </div>
      <h3 className="feature-card__title">{feature.title}</h3>
      <p className="feature-card__desc">{feature.description}</p>
    </div>
  );
}