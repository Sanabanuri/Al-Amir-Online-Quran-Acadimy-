import React from 'react';

/**
 * Reusable Badge component for announcements, tags, and trust indicators.
 *
 * @param {Object} props
 * @param {React.ReactNode} props.children
 * @param {'gold' | 'emerald' | 'subtle' | 'outline'} [props.variant='gold']
 * @param {'sm' | 'md'} [props.size='sm']
 * @param {React.ReactNode} [props.icon]
 * @param {string} [props.className='']
 */
export default function Badge({
  children,
  variant = 'gold',
  size = 'sm',
  icon,
  className = '',
  ...rest
}) {
  const variantClass = `quran-badge--${variant}`;
  const sizeClass = size === 'md' ? 'quran-badge--md' : '';
  const combinedClass = `quran-badge ${variantClass} ${sizeClass} ${className}`.trim();

  return (
    <span className={combinedClass} {...rest}>
      {icon && <span className="quran-badge__icon" aria-hidden="true">{icon}</span>}
      <span className="quran-badge__label">{children}</span>
    </span>
  );
}