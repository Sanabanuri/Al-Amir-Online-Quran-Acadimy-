import React from 'react';

/**
 * Reusable Button component supporting primary, secondary, outline, and ghost variants.
 * Renders an accessible anchor link if `href` is supplied, or a standard button otherwise.
 *
 * @param {Object} props
 * @param {React.ReactNode} props.children
 * @param {'primary' | 'secondary' | 'outline' | 'ghost'} [props.variant='primary']
 * @param {'sm' | 'md' | 'lg'} [props.size='md']
 * @param {string} [props.href]
 * @param {Function} [props.onClick]
 * @param {boolean} [props.disabled=false]
 * @param {'button' | 'submit' | 'reset'} [props.type='button']
 * @param {React.ReactNode} [props.icon]
 * @param {'left' | 'right'} [props.iconPosition='left']
 * @param {string} [props.className='']
 */
export default function Button({
  children,
  variant = 'primary',
  size = 'md',
  href,
  onClick,
  disabled = false,
  type = 'button',
  icon,
  iconPosition = 'left',
  className = '',
  ...rest
}) {
  const variantClass = `quran-btn--${variant}`;
  const sizeClass = `quran-btn--${size}`;
  const disabledClass = disabled ? 'quran-btn--disabled' : '';
  const combinedClass = `quran-btn ${variantClass} ${sizeClass} ${disabledClass} ${className}`.trim();

  const content = (
    <>
      {icon && iconPosition === 'left' && <span className="quran-btn__icon" aria-hidden="true">{icon}</span>}
      <span className="quran-btn__text">{children}</span>
      {icon && iconPosition === 'right' && <span className="quran-btn__icon" aria-hidden="true">{icon}</span>}
    </>
  );

  if (href && !disabled) {
    return (
      <a
        href={href}
        className={combinedClass}
        onClick={onClick}
        role="button"
        {...rest}
      >
        {content}
      </a>
    );
  }

  return (
    <button
      type={type}
      className={combinedClass}
      onClick={onClick}
      disabled={disabled}
      aria-disabled={disabled}
      {...rest}
    >
      {content}
    </button>
  );
}