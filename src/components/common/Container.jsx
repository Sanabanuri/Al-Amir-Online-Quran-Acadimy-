import React from 'react';

/**
 * Container component to provide responsive max-width and horizontal gutters.
 *
 * @param {Object} props
 * @param {React.ReactNode} props.children
 * @param {string} [props.className]
 * @param {'sm' | 'md' | 'lg' | 'xl' | '2xl' | 'full'} [props.size='xl']
 * @param {keyof JSX.IntrinsicElements} [props.as='div']
 */
export default function Container({
  children,
  className = '',
  size = 'xl',
  as: Component = 'div',
  ...rest
}) {
  const sizeClass = `quran-container--${size}`;
  const combinedClass = `quran-container ${sizeClass} ${className}`.trim();

  return (
    <Component className={combinedClass} {...rest}>
      {children}
    </Component>
  );
}