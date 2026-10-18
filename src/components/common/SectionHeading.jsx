import React from 'react';

/**
 * SectionHeading component for standardized section headers.
 *
 * @param {Object} props
 * @param {string} [props.eyebrow] - Small uppercase accent label above the title
 * @param {string | React.ReactNode} props.heading - Main section title
 * @param {string | React.ReactNode} [props.description] - Subtitle/explainer paragraph
 * @param {'left' | 'center' | 'right'} [props.align='center'] - Alignment
 * @param {string} [props.className='']
 * @param {React.ReactNode} [props.children] - Additional elements/actions below description
 */
export default function SectionHeading({
  eyebrow,
  heading,
  description,
  align = 'center',
  className = '',
  children,
  ...rest
}) {
  const alignClass = `quran-section-heading--${align}`;
  const combinedClass = `quran-section-heading ${alignClass} ${className}`.trim();

  return (
    <header className={combinedClass} {...rest}>
      {eyebrow && (
        <span className="quran-section-heading__eyebrow">
          {eyebrow}
        </span>
      )}
      {heading && (
        <h2 className="quran-section-heading__title">
          {heading}
        </h2>
      )}
      {description && (
        <p className="quran-section-heading__desc">
          {description}
        </p>
      )}
      {children}
    </header>
  );
}