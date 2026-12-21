'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { SITE_CONFIG, getWhatsAppUrl } from '@/config/siteConfig';
import { submitLead, normalizePhoneNumber } from '@/utils/leadService';
import { trackEvent } from '@/utils/analytics';

export default function CounsellingForm({ initialCourse = '', title, subtitle }) {
  const router = useRouter();

  const [formData, setFormData] = useState({
    fullName: '',
    phoneNumber: '',
    courseInterest: initialCourse || '',
    currentEducation: '',
    visitDay: 'Tomorrow',
    visitTime: 'Flexible',
    _hp_security_check: ''
  });

  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  const courseChips = [
    { label: 'Full Stack', val: 'Full Stack' },
    { label: 'Data & BI', val: 'Data Analytics / Data Science' },
    { label: 'AI/ML', val: 'AI / ML' },
    { label: 'Cyber Defense', val: 'Cybersecurity' },
    { label: 'Cloud/DevOps', val: 'Cloud / DevOps' }
  ];

  const dayChips = ['Today', 'Tomorrow', 'This Saturday', 'This Sunday', 'Upcoming Weekday'];

  const validate = () => {
    const errs = {};
    if (!formData.fullName.trim() || formData.fullName.trim().length < 2) {
      errs.fullName = 'Please enter your full name (minimum 2 characters).';
    }

    const cleanDigits = normalizePhoneNumber(formData.phoneNumber);
    if (!cleanDigits || cleanDigits.length !== 10 || !/^[6-9]/.test(cleanDigits)) {
      errs.phoneNumber = 'Please enter a valid 10-digit Indian mobile number.';
    }

    if (!formData.courseInterest) {
      errs.courseInterest = "Please select a course track or 'Not Sure'.";
    }

    if (!formData.currentEducation) {
      errs.currentEducation = 'Please select your educational background.';
    }

    if (!formData.visitDay) {
      errs.visitDay = 'Please select a preferred visit day.';
    }

    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    // Honeypot check
    if (formData._hp_security_check) {
      console.warn('Spam detected via honeypot.');
      return;
    }

    if (!validate()) return;

    setIsSubmitting(true);
    trackEvent('form_start', { course: formData.courseInterest });

    try {
      const payload = {
        name: formData.fullName,
        phone: formData.phoneNumber,
        course: formData.courseInterest,
        qualification: formData.currentEducation,
        preferred_slot: `${formData.visitDay} (${formData.visitTime})`
      };

      const result = await submitLead(payload);

      if (result.success) {
        setIsSuccess(true);
        trackEvent('form_submit', {
          course: formData.courseInterest,
          name: formData.fullName
        });

        // Redirect to thank you page after 1.5 seconds
        setTimeout(() => {
          const query = new URLSearchParams({
            name: formData.fullName,
            course: formData.courseInterest,
            phone: formData.phoneNumber
          }).toString();
          router.push(`/thank-you/?${query}`);
        }, 1500);
      } else {
        alert('There was a temporary issue submitting your request. Please call or WhatsApp us directly.');
      }
    } catch (err) {
      console.error('Lead submission failed:', err);
      alert('There was an issue submitting your request. Please contact us via phone or WhatsApp.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="border-beam-wrapper">
      <div className="border-beam-inner">
        <div className="form-wrapper-card bento-spotlight">
          {/* Live Availability Status */}
          <div className="form-card-header text-center" style={{ paddingTop: '0.5rem', marginBottom: '1.5rem' }}>
            <div className="dynamic-island-status" style={{ marginBottom: '1rem', display: 'inline-flex' }}>
              <span className="pulse-dot" style={{ background: '#F59E0B', boxShadow: '0 0 8px #F59E0B' }}></span>
              <span style={{ color: '#FCD34D' }}>Only 4 In-Person Counselling Slots Remaining for This Weekend</span>
            </div>
            <div className="form-top-badge" style={{ marginTop: '0.25rem' }}>
              <span className="pulsing-dot" aria-hidden="true"></span>
              <span>Free 30-Minute In-Person Career Audit</span>
            </div>
          </div>

          {!isSuccess ? (
            <form id="counsellingForm" className="counselling-form" onSubmit={handleSubmit} noValidate>
              {/* Spam Honeypot */}
              <div style={{ display: 'none' }} aria-hidden="true">
                <input
                  type="text"
                  name="_hp_security_check"
                  value={formData._hp_security_check}
                  onChange={(e) => setFormData({ ...formData, _hp_security_check: e.target.value })}
                  tabIndex={-1}
                  autoComplete="off"
                />
              </div>

              <div className="form-grid">
                {/* Field 1: Full Name */}
                <div className={`form-group ${errors.fullName ? 'has-error' : ''}`}>
                  <label htmlFor="fullName" className="form-label">
                    Full Name <span className="required-star" aria-hidden="true">*</span>
                  </label>
                  <div className="input-with-icon">
                    <input
                      type="text"
                      id="fullName"
                      name="fullName"
                      className="form-input"
                      placeholder="Rahul Sharma"
                      value={formData.fullName}
                      onChange={(e) => {
                        setFormData({ ...formData, fullName: e.target.value });
                        if (errors.fullName) setErrors({ ...errors, fullName: null });
                      }}
                      required
                      autoComplete="name"
                    />
                  </div>
                  {errors.fullName && <span className="error-msg">{errors.fullName}</span>}
                </div>

                {/* Field 2: Mobile / WhatsApp */}
                <div className={`form-group ${errors.phoneNumber ? 'has-error' : ''}`}>
                  <label htmlFor="phoneNumber" className="form-label">
                    Mobile / WhatsApp Number <span className="required-star" aria-hidden="true">*</span>
                  </label>
                  <div className="phone-input-wrap">
                    <span className="country-prefix">+91</span>
                    <input
                      type="tel"
                      id="phoneNumber"
                      name="phoneNumber"
                      className="form-input phone-input"
                      placeholder="10-digit mobile number"
                      maxLength={10}
                      value={formData.phoneNumber}
                      onChange={(e) => {
                        const val = e.target.value.replace(/\D/g, '').slice(0, 10);
                        setFormData({ ...formData, phoneNumber: val });
                        if (errors.phoneNumber) setErrors({ ...errors, phoneNumber: null });
                      }}
                      required
                      autoComplete="tel"
                    />
                    {formData.phoneNumber.length === 10 && /^[6-9]/.test(formData.phoneNumber) && (
                      <span className="phone-valid-tick" id="phoneValidTick" aria-hidden="true" style={{ display: 'block' }}>
                        ✓
                      </span>
                    )}
                  </div>
                  {errors.phoneNumber && <span className="error-msg">{errors.phoneNumber}</span>}
                </div>

                {/* Field 3: Course Interest with Quick Chips */}
                <div className={`form-group ${errors.courseInterest ? 'has-error' : ''}`}>
                  <label htmlFor="courseInterest" className="form-label">
                    Course / Domain of Interest <span className="required-star" aria-hidden="true">*</span>
                  </label>
                  <div className="matcher-chips form-course-chips">
                    {courseChips.map((chip) => (
                      <button
                        key={chip.val}
                        type="button"
                        className={`matcher-chip form-course-chip ${formData.courseInterest === chip.val ? 'is-selected' : ''}`}
                        onClick={() => {
                          setFormData({ ...formData, courseInterest: chip.val });
                          if (errors.courseInterest) setErrors({ ...errors, courseInterest: null });
                        }}
                      >
                        {chip.label}
                      </button>
                    ))}
                  </div>
                  <select
                    id="courseInterest"
                    name="courseInterest"
                    className="form-select"
                    value={formData.courseInterest}
                    onChange={(e) => {
                      setFormData({ ...formData, courseInterest: e.target.value });
                      if (errors.courseInterest) setErrors({ ...errors, courseInterest: null });
                    }}
                    required
                  >
                    <option value="" disabled>Select a learning track...</option>
                    <option value="Full Stack">Full Stack Web Development</option>
                    <option value="Data Analytics / Data Science">Data Analytics &amp; Data Science</option>
                    <option value="AI / ML">AI &amp; Machine Learning</option>
                    <option value="Cybersecurity">Cybersecurity Fundamentals</option>
                    <option value="Cloud / DevOps">Cloud &amp; DevOps</option>
                    <option value="Other">Other Verified Program / Custom Track</option>
                    <option value="Not Sure">Not Sure (Discuss with Counsellor)</option>
                  </select>
                  {errors.courseInterest && <span className="error-msg">{errors.courseInterest}</span>}
                </div>

                {/* Field 4: Current Education */}
                <div className={`form-group ${errors.currentEducation ? 'has-error' : ''}`}>
                  <label htmlFor="currentEducation" className="form-label">
                    Current Education / Background <span className="required-star" aria-hidden="true">*</span>
                  </label>
                  <select
                    id="currentEducation"
                    name="currentEducation"
                    className="form-select"
                    value={formData.currentEducation}
                    onChange={(e) => {
                      setFormData({ ...formData, currentEducation: e.target.value });
                      if (errors.currentEducation) setErrors({ ...errors, currentEducation: null });
                    }}
                    required
                  >
                    <option value="" disabled>Select your current education...</option>
                    <option value="12th">12th Standard / School Pursuing</option>
                    <option value="Diploma">Polytechnic / Diploma</option>
                    <option value="B.Tech / BE">B.Tech / BE (CS / IT / EC / Other)</option>
                    <option value="BCA">BCA (Bachelor of Computer Applications)</option>
                    <option value="B.Sc">B.Sc (Math / CS / IT / Gen)</option>
                    <option value="B.Com">B.Com (Commerce)</option>
                    <option value="BBA">BBA (Business Administration)</option>
                    <option value="MBA">MBA (Management)</option>
                    <option value="M.Tech">M.Tech / MCA / Post Graduate</option>
                    <option value="Graduate">Other Graduate Stream</option>
                    <option value="Working Professional">Working Professional</option>
                    <option value="Other">Other</option>
                  </select>
                  {errors.currentEducation && <span className="error-msg">{errors.currentEducation}</span>}
                </div>
              </div>

              {/* Interactive Preferred Visit Day Selector */}
              <div className="visit-day-section">
                <label className="form-label">
                  Select Preferred Visit Day <span className="required-star" aria-hidden="true">*</span>
                </label>
                <div className="day-chips-grid" id="dayChips">
                  {dayChips.map((day) => (
                    <button
                      key={day}
                      type="button"
                      className={`day-chip ${formData.visitDay === day ? 'is-selected' : ''}`}
                      onClick={() => setFormData({ ...formData, visitDay: day })}
                    >
                      {day}
                    </button>
                  ))}
                </div>
              </div>

              {/* Preferred Time Slot */}
              <div className="form-group" style={{ marginTop: '1.25rem', marginBottom: '2rem' }}>
                <label htmlFor="visitTime" className="form-label">
                  Preferred Time Window <span className="optional-label">(Optional)</span>
                </label>
                <select
                  id="visitTime"
                  name="visitTime"
                  className="form-select"
                  value={formData.visitTime}
                  onChange={(e) => setFormData({ ...formData, visitTime: e.target.value })}
                >
                  <option value="Flexible">Flexible / Any Open Slot</option>
                  <option value="Morning (10:00 AM - 1:00 PM)">Morning (10:00 AM – 1:00 PM)</option>
                  <option value="Afternoon (1:00 PM - 4:00 PM)">Afternoon (1:00 PM – 4:00 PM)</option>
                  <option value="Evening (4:00 PM - 7:00 PM)">Evening (4:00 PM – 7:00 PM)</option>
                </select>
              </div>

              {/* Submit Button */}
              <div className="form-submit-wrap">
                <button
                  type="submit"
                  id="submitBtn"
                  className="btn btn-primary btn-lg btn-full form-cta-btn btn-magnetic"
                  disabled={isSubmitting}
                >
                  <span className="btn-text">
                    {isSubmitting ? 'PROCESSING YOUR VISIT REQUEST...' : 'BOOK MY FREE CAREER COUNSELLING VISIT'}
                  </span>
                </button>

                <div className="form-privacy-note">
                  <svg className="lock-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <rect x="3" y="11" width="18" height="11" rx="2" ry="2"></rect>
                    <path d="M7 11V7a5 5 0 0 1 10 0v4"></path>
                  </svg>
                  <span>100% Free &amp; Confidential • Zero Spam Guarantee • Center: M.P. Nagar, Bhopal</span>
                </div>
              </div>
            </form>
          ) : (
            /* Post-Submission Success State */
            <div id="formSuccessState" className="form-success-box" style={{ display: 'block' }}>
              <div className="success-icon-wrap">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round">
                  <polyline points="20 6 9 17 4 12"></polyline>
                </svg>
              </div>

              <h3 className="success-heading">Your career counselling visit request has been received!</h3>
              <p className="success-sub">
                Your free in-person slot is reserved. A senior academic advisor from Miracle IT will call or WhatsApp you to confirm directions and timing.
              </p>

              <div className="success-actions-grid">
                <a href={`tel:${SITE_CONFIG.phone}`} className="btn btn-phone btn-lg btn-full btn-magnetic">
                  <svg className="btn-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3 a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11 L8.09 9.91 a16 16 0 0 0 6 6 l1.27-1.27 a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7 A2 2 0 0 1 22 16.92z"></path>
                  </svg>
                  <span>Call Now for Immediate Confirmation</span>
                </a>

                <a href={getWhatsAppUrl(`Hello Miracle IT, I just submitted counselling request for ${formData.courseInterest}.`)} target="_blank" rel="noopener noreferrer" className="btn btn-whatsapp btn-lg btn-full btn-magnetic">
                  <svg className="btn-icon" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                    <path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2.05 22l5.25-1.38c1.45.79 3.08 1.21 4.74 1.21 5.46 0 9.91-4.45 9.91-9.91 0-2.65-1.03-5.14-2.9-7.01A9.82 9.82 0 0 0 12.04 2m.01 1.67c2.2 0 4.26.86 5.82 2.42a8.23 8.23 0 0 1 2.41 5.83c0 4.54-3.7 8.24-8.24 8.24-1.48 0-2.93-.4-4.2-1.15l-.3-.18-3.12.82.83-3.04-.2-.31a8.19 8.19 0 0 1-1.26-4.38c0-4.54 3.7-8.24 8.24-8.24m4.52 10.23c-.25-.13-1.47-.72-1.7-.81-.23-.09-.39-.14-.56.13-.17.25-.64.81-.79.97-.14.17-.29.19-.54.06-.25-.13-1.06-.39-2.03-1.25-.75-.67-1.26-1.5-1.41-1.75-.14-.25-.02-.39.11-.51.11-.11.25-.29.37-.44.13-.15.17-.25.25-.42.08-.17.04-.31-.02-.44-.06-.13-.56-1.35-.77-1.85-.2-.48-.41-.42-.56-.43h-.48c-.17 0-.44.06-.67.31-.23.25-.88.86-.88 2.1 0 1.24.9 2.44 1.03 2.61.13.17 1.77 2.71 4.3 3.8.6.26 1.07.41 1.44.53.61.19 1.16.17 1.6.1.49-.07 1.47-.6 1.68-1.18.21-.58.21-1.07.15-1.18-.07-.1-.22-.17-.47-.3" />
                  </svg>
                  <span>Message Directly on WhatsApp</span>
                </a>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
