import React from 'react';
import './WhatsAppFloatButton.css';

/**
 * Floating WhatsApp button fixed in the bottom-right viewport.
 * Directs users to the official WhatsApp contact for Al-Amir Online Quran Academy.
 */
export default function WhatsAppFloatButton() {
  const whatsappUrl = 'https://wa.me/923198066602';
  const phoneNumber = '+923198066602';

  return (
    <aside aria-label="Quick WhatsApp Contact" className="whatsapp-float-wrap">
      <a
        href={whatsappUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="whatsapp-float-btn"
        aria-label={`Chat on WhatsApp with Al-Amir Online Quran Academy at ${phoneNumber}`}
        title="Chat on WhatsApp with Al-Amir Online Quran Academy"
      >
        <span className="whatsapp-float-btn__ripple" aria-hidden="true" />
        <span className="whatsapp-float-btn__icon-wrap" aria-hidden="true">
          {/* Recognizable official WhatsApp SVG icon */}
          <svg
            className="whatsapp-float-btn__svg"
            viewBox="0 0 24 24"
            width="28"
            height="28"
            fill="currentColor"
            focusable="false"
          >
            <path d="M20.52 3.449A11.908 11.908 0 0012.062 0C5.467 0 .11 5.355.107 11.952a11.892 11.892 0 001.604 5.992L0 24l6.216-1.63a11.914 11.914 0 005.844 1.516h.005c6.595 0 11.952-5.356 11.955-11.954a11.897 11.897 0 00-3.5-8.483zM12.066 21.87a9.88 9.88 0 01-5.04-1.382l-.362-.215-3.748.983 1-.3.652-.638.35-.983-.235-.375a9.855 9.855 0 01-1.516-5.28c.003-5.462 4.448-9.907 9.914-9.907a9.845 9.845 0 017.006 2.9 9.845 9.845 0 012.906 7.006c-.003 5.464-4.449 9.908-9.915 9.908zm5.438-7.425c-.298-.15-1.764-.87-2.037-.97-.273-.1-.472-.15-.67.15s-.77 1-.97 1.2c-.198.2-.397.225-.695.075-.298-.15-1.258-.464-2.396-1.48-1.002-.894-1.678-2-1.876-2.34-.198-.34-.022-.524.127-.673.134-.134.298-.348.447-.523.15-.174.199-.298.298-.497.1-.2.05-.373-.025-.523s-.67-1.616-.92-2.213c-.243-.58-.49-.502-.67-.512l-.572-.01c-.198 0-.522.075-.795.373s-1.044 1.02-1.044 2.488 1.069 2.885 1.218 3.085c.15.2 2.103 3.21 5.094 4.502.712.308 1.268.492 1.701.63.715.228 1.365.196 1.879.119.574-.086 1.764-.722 2.012-1.42.248-.697.248-1.295.174-1.42-.075-.124-.273-.2-.571-.349z" />
          </svg>
        </span>
        <span className="whatsapp-float-btn__tooltip">Chat on WhatsApp</span>
      </a>
    </aside>
  );
}
