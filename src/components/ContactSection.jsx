import React, { useState } from 'react';
import { Mail, Phone, Clock, Send, CheckCircle2, RotateCcw, AlertCircle, Sparkles, Facebook } from 'lucide-react';
import Container from './common/Container';
import Button from './common/Button';
import Badge from './common/Badge';
import { courses } from '../data/courses';
import './ContactSection.css';

export default function ContactSection() {
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    whatsapp: '',
    course: '',
    message: '',
  });

  const [submitted, setSubmitted] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errorMsg) setErrorMsg('');
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    // Client-side required field validation
    if (!formData.fullName.trim() || !formData.email.trim() || !formData.course || !formData.message.trim()) {
      setErrorMsg('Please fill in all required fields marked with an asterisk (*).');
      return;
    }

    // Basic email format check
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(formData.email.trim())) {
      setErrorMsg('Please enter a valid email address.');
      return;
    }

    setErrorMsg('');
    setSubmitted(true);
  };

  const handleReset = () => {
    setFormData({
      fullName: '',
      email: '',
      whatsapp: '',
      course: '',
      message: '',
    });
    setSubmitted(false);
    setErrorMsg('');
  };

  return (
    <section className="contact-section" id="contact" aria-label="Contact and Free Trial Registration">
      <Container size="xl">
        <div className="contact-grid">
          {/* Left Column: Academy Contact & Support Details */}
          <div className="contact-info">
            <div className="contact-info__header">
              <div className="contact-info__brand-badge">
                <img
                  src="/academy-logo.png"
                  alt="Al-Amir Online Quran Academy Logo"
                  className="contact-info__logo-img"
                />
                <Badge variant="gold" size="sm" icon={<Sparkles size={13} />}>
                  Official Admissions
                </Badge>
              </div>
              <h2 className="contact-info__title">Contact Us</h2>
            </div>

            <div className="contact-info__cards">
              <div className="contact-info-card">
                <div className="contact-info-card__icon" aria-hidden="true">
                  <Mail size={20} />
                </div>
                <div className="contact-info-card__content">
                  <h4 className="contact-info-card__label">Official Email</h4>
                  <a href="mailto:alamironlin.666@gmail.com" className="contact-info-card__value">
                    alamironlin.666@gmail.com
                  </a>
                </div>
              </div>

              <div className="contact-info-card">
                <div className="contact-info-card__icon contact-info-card__icon--wa" aria-hidden="true">
                  <svg
                    viewBox="0 0 24 24"
                    width="20"
                    height="20"
                    fill="currentColor"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91C2.13 13.66 2.59 15.36 3.45 16.86L2.05 22L7.3 20.62C8.75 21.41 10.38 21.83 12.04 21.83C17.5 21.83 21.95 17.38 21.95 11.92C21.95 9.27 20.92 6.78 19.05 4.91C17.18 3.03 14.69 2 12.04 2ZM12.05 3.67C14.25 3.67 16.31 4.53 17.87 6.09C19.42 7.65 20.28 9.72 20.28 11.92C20.28 16.46 16.58 20.15 12.04 20.15C10.56 20.15 9.11 19.76 7.85 19L7.55 18.83L4.43 19.65L5.26 16.61L5.06 16.29C4.24 14.99 3.8 13.47 3.8 11.91C3.81 7.37 7.5 3.67 12.05 3.67ZM9.13 7.53C8.94 7.53 8.63 7.6 8.37 7.88C8.11 8.16 7.38 8.85 7.38 10.24C7.38 11.63 8.39 12.97 8.53 13.16C8.67 13.35 10.53 16.21 13.38 17.44C14.06 17.73 14.59 17.91 15 18.04C15.68 18.26 16.3 18.23 16.79 18.15C17.34 18.07 18.48 17.46 18.71 16.8C18.95 16.14 18.95 15.58 18.88 15.46C18.81 15.34 18.62 15.27 18.34 15.13C18.06 14.99 16.68 14.31 16.42 14.22C16.16 14.13 15.97 14.08 15.79 14.36C15.6 14.64 15.06 15.27 14.9 15.46C14.74 15.65 14.57 15.67 14.29 15.53C14.01 15.39 13.11 15.1 12.05 14.15C11.22 13.41 10.66 12.5 10.5 12.22C10.34 11.94 10.48 11.79 10.62 11.65C10.75 11.52 10.9 11.32 11.04 11.16C11.18 11 11.23 10.88 11.32 10.7C11.41 10.51 11.37 10.35 11.3 10.21C11.23 10.07 10.66 8.69 10.43 8.13C10.2 7.58 9.97 7.66 9.8 7.65C9.64 7.64 9.45 7.53 9.13 7.53Z" />
                  </svg>
                </div>
                <div className="contact-info-card__content">
                  <h4 className="contact-info-card__label">WhatsApp</h4>
                  <a
                    href="https://wa.me/923198066602"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="contact-info-card__value"
                  >
                    +923198066602
                  </a>
                </div>
              </div>

              <div className="contact-info-card">
                <div className="contact-info-card__icon" aria-hidden="true">
                  <Phone size={20} />
                </div>
                <div className="contact-info-card__content">
                  <h4 className="contact-info-card__label">Phone</h4>
                  <a href="tel:+923198066602" className="contact-info-card__value">
                    +923198066602
                  </a>
                </div>
              </div>

              <div className="contact-info-card">
                <div className="contact-info-card__icon contact-info-card__icon--fb" aria-hidden="true">
                  <Facebook size={20} />
                </div>
                <div className="contact-info-card__content">
                  <h4 className="contact-info-card__label">Facebook Community</h4>
                  <a
                    href="https://www.facebook.com/share/19V1mZBUes/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="contact-info-card__value"
                  >
                    Al-Amir Facebook Page
                  </a>
                </div>
              </div>

              <div className="contact-info-card">
                <div className="contact-info-card__icon" aria-hidden="true">
                  <Clock size={20} />
                </div>
                <div className="contact-info-card__content">
                  <h4 className="contact-info-card__label">Class Availability</h4>
                  <p className="contact-info-card__value-text">24/7 International Timezones</p>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Free Trial Booking Form */}
          <div className="contact-form-wrap" id="trial" tabIndex={-1}>
            {submitted ? (
              <div className="contact-demo-feedback" role="alert" aria-live="polite">
                <div className="contact-demo-feedback__icon" aria-hidden="true">
                  <CheckCircle2 size={44} />
                </div>
                <h3 className="contact-demo-feedback__title">Inquiry Submitted (Demo Mode)</h3>
                <p className="contact-demo-feedback__body">
                  Thank you, <strong>{formData.fullName}</strong>!
                </p>
                <div className="contact-demo-feedback__notice">
                  <p>
                    <strong>Frontend Demo Notice:</strong> This website is a static demonstration. No data was transmitted to a server or stored in a database.
                  </p>
                </div>
                <div className="contact-demo-feedback__summary">
                  <div><strong>Selected Course:</strong> {formData.course}</div>
                  <div><strong>Email Address:</strong> {formData.email}</div>
                  {formData.whatsapp && <div><strong>WhatsApp:</strong> {formData.whatsapp}</div>}
                </div>
                <div className="contact-demo-feedback__action">
                  <Button
                    variant="outline"
                    size="md"
                    icon={<RotateCcw size={16} />}
                    onClick={handleReset}
                  >
                    Send Another Inquiry
                  </Button>
                </div>
              </div>
            ) : (
              <form className="contact-form" onSubmit={handleSubmit} noValidate>
                <div className="contact-form__header">
                  <h3 className="contact-form__title">Book a Free Trial</h3>
                </div>

                {errorMsg && (
                  <div className="contact-form__error" role="alert">
                    <AlertCircle size={18} aria-hidden="true" />
                    <span>{errorMsg}</span>
                  </div>
                )}

                <div className="contact-form__group">
                  <label htmlFor="contact-fullName" className="contact-form__label">
                    Full Name <span className="contact-form__required" aria-hidden="true">*</span>
                  </label>
                  <input
                    type="text"
                    id="contact-fullName"
                    name="fullName"
                    className="contact-form__input"
                    placeholder="e.g. Sister Fatima Ahmed"
                    value={formData.fullName}
                    onChange={handleChange}
                    required
                  />
                </div>

                <div className="contact-form__row">
                  <div className="contact-form__group">
                    <label htmlFor="contact-email" className="contact-form__label">
                      Email Address <span className="contact-form__required" aria-hidden="true">*</span>
                    </label>
                    <input
                      type="email"
                      id="contact-email"
                      name="email"
                      className="contact-form__input"
                      placeholder="e.g. fatima@email.com"
                      value={formData.email}
                      onChange={handleChange}
                      required
                    />
                  </div>

                  <div className="contact-form__group">
                    <label htmlFor="contact-whatsapp" className="contact-form__label">
                      WhatsApp Number <span className="contact-form__optional">(Optional)</span>
                    </label>
                    <input
                      type="tel"
                      id="contact-whatsapp"
                      name="whatsapp"
                      className="contact-form__input"
                      placeholder="e.g. +92 319 8066602"
                      value={formData.whatsapp}
                      onChange={handleChange}
                    />
                  </div>
                </div>

                <div className="contact-form__group">
                  <label htmlFor="contact-course" className="contact-form__label">
                    Course of Interest <span className="contact-form__required" aria-hidden="true">*</span>
                  </label>
                  <select
                    id="contact-course"
                    name="course"
                    className="contact-form__select"
                    value={formData.course}
                    onChange={handleChange}
                    required
                  >
                    <option value="">Select a course...</option>
                    {courses.map((c) => (
                      <option key={c.id} value={c.title}>
                        {c.title}
                      </option>
                    ))}
                    <option value="Custom Family Package">Custom Family Package</option>
                    <option value="General Inquiry">General Question / Other</option>
                  </select>
                </div>

                <div className="contact-form__group">
                  <label htmlFor="contact-message" className="contact-form__label">
                    Your Message or Preferred Timings <span className="contact-form__required" aria-hidden="true">*</span>
                  </label>
                  <textarea
                    id="contact-message"
                    name="message"
                    rows={4}
                    className="contact-form__textarea"
                    placeholder="Tell us about the student's age, prior Quran knowledge, and preferred class days/timings..."
                    value={formData.message}
                    onChange={handleChange}
                    required
                  />
                </div>

                <div className="contact-form__submit-wrap">
                  <Button
                    variant="primary"
                    size="lg"
                    type="submit"
                    className="contact-form__submit-btn"
                    icon={<Send size={16} />}
                    iconPosition="right"
                  >
                    Submit Inquiry (Demo)
                  </Button>
                  <p className="contact-form__disclaimer">
                    *Static demo website. No data is sent or stored.
                  </p>
                </div>
              </form>
            )}
          </div>
        </div>
      </Container>
    </section>
  );
}