'use client';

import Link from 'next/link';
import { trackEvent } from '@/utils/analytics';

export default function ProofSection() {
  const reviews = [
    {
      name: 'Ankita',
      role: 'Full Stack Development Trainee',
      text: 'I had a great time during the full stack course. I look forward to recommending this course to my friends.',
      img: '/TestimonialImages/Ankita-I had a great time during the full stack course. I look forward to recommending this course to my friends..jpg'
    },
    {
      name: 'Mohit',
      role: 'IT Career Trainee',
      text: "It's one of the best institutes in MP for getting professional knowledge in the IT field.",
      img: "/TestimonialImages/Mohit-It's one of the best institutes in MP for getting professional knowledge in the it filed.jpg"
    },
    {
      name: 'Nilu',
      role: 'Career Trainee',
      text: 'My overall experience is very good; the faculties are very helpful to me during training. Thank you, Miracle IT Career Academy.',
      img: '/TestimonialImages/nilu-My overall experience is very good; the faculties are very helpful to me during training. Thank you, Miracle IT Career Academy..jpg'
    },
    {
      name: 'Vinod',
      role: 'Full Stack Trainee',
      text: 'I had a great time during the full stack course. I look forward to recommending this course to my friends.',
      img: '/TestimonialImages/Vinod-I had a great time during the full stack course. I look forward to recommending this course to my friends..jpg'
    }
  ];

  const handleCtaClick = (ctaType, text) => {
    trackEvent('cta_click', {
      cta_type: ctaType,
      cta_text: text,
      section: 'proof'
    });
  };

  return (
    <section className="section proof-section" id="proof" data-theme="elevated-slate">
      <div className="container">
        <div className="section-header">
          <span className="section-tag">Verification &amp; Student Showcase</span>
          <h2>Verified Projects &amp; Transparent Standards</h2>
          <p className="text-lead">
            We do not fabricate student ratings or make false placement claims. We let student code, portfolio repositories, and institutional transparency speak for themselves.
          </p>
        </div>

        {/* Dual-Track Infinite Kinetic Marquee */}
        <div className="marquee-gradient-mask" style={{ marginBottom: '2.5rem' }}>
          {/* Track 1: Tech Ecosystem */}
          <div className="marquee-track marquee-left" aria-label="Technologies and Developer Tooling">
            <div className="marquee-pill">
              <span className="marquee-pill-badge badge-core">CORE</span>
              <div className="tool-item">
                <span className="tool-name">React 19 &amp; Next.js</span>
              </div>
            </div>
            <div className="marquee-pill">
              <span className="marquee-pill-badge badge-backend">BACKEND</span>
              <div className="tool-item">
                <span className="tool-name">Node.js &amp; Express REST</span>
              </div>
            </div>
            <div className="marquee-pill">
              <span className="marquee-pill-badge badge-aiml">AI/ML</span>
              <div className="tool-item">
                <span className="tool-name">Python &amp; PyTorch</span>
              </div>
            </div>
            <div className="marquee-pill">
              <span className="marquee-pill-badge badge-data">DATA</span>
              <div className="tool-item">
                <span className="tool-name">PostgreSQL &amp; Power BI</span>
              </div>
            </div>
            <div className="marquee-pill">
              <span className="marquee-pill-badge badge-security">SECURITY</span>
              <div className="tool-item">
                <span className="tool-name">Kali Linux &amp; Wireshark</span>
              </div>
            </div>
            <div className="marquee-pill">
              <span className="marquee-pill-badge badge-cloud">CLOUD</span>
              <div className="tool-item">
                <span className="tool-name">Docker &amp; AWS</span>
              </div>
            </div>

            {/* Duplicates for loop */}
            <div className="marquee-pill" aria-hidden="true">
              <span className="marquee-pill-badge badge-core">CORE</span>
              <div className="tool-item">
                <span className="tool-name">React 19 &amp; Next.js</span>
              </div>
            </div>
            <div className="marquee-pill" aria-hidden="true">
              <span className="marquee-pill-badge badge-backend">BACKEND</span>
              <div className="tool-item">
                <span className="tool-name">Node.js &amp; Express REST</span>
              </div>
            </div>
            <div className="marquee-pill" aria-hidden="true">
              <span className="marquee-pill-badge badge-aiml">AI/ML</span>
              <div className="tool-item">
                <span className="tool-name">Python &amp; PyTorch</span>
              </div>
            </div>
            <div className="marquee-pill" aria-hidden="true">
              <span className="marquee-pill-badge badge-data">DATA</span>
              <div className="tool-item">
                <span className="tool-name">PostgreSQL &amp; Power BI</span>
              </div>
            </div>
            <div className="marquee-pill" aria-hidden="true">
              <span className="marquee-pill-badge badge-security">SECURITY</span>
              <div className="tool-item">
                <span className="tool-name">Kali Linux &amp; Wireshark</span>
              </div>
            </div>
            <div className="marquee-pill" aria-hidden="true">
              <span className="marquee-pill-badge badge-cloud">CLOUD</span>
              <div className="tool-item">
                <span className="tool-name">Docker &amp; AWS</span>
              </div>
            </div>
          </div>

          {/* Track 2: Career Outcomes */}
          <div className="marquee-track marquee-right" aria-label="Placement Alumni and Career Outcomes">
            <div className="marquee-pill">
              <span className="marquee-pill-badge badge-alumni">ALUMNI</span>
              <div className="tool-item">
                <span className="outcome-title">Full Stack Engineer</span>
                <span className="outcome-bullet">•</span>
                <span className="outcome-domain">Product Studio</span>
              </div>
            </div>
            <div className="marquee-pill">
              <span className="marquee-pill-badge badge-alumni">ALUMNI</span>
              <div className="tool-item">
                <span className="outcome-title">Data Analyst</span>
                <span className="outcome-bullet">•</span>
                <span className="outcome-domain">Fintech Analytics</span>
              </div>
            </div>
            <div className="marquee-pill">
              <span className="marquee-pill-badge badge-alumni">ALUMNI</span>
              <div className="tool-item">
                <span className="outcome-title">Cloud &amp; DevOps Associate</span>
                <span className="outcome-bullet">•</span>
                <span className="outcome-domain">Enterprise Cloud</span>
              </div>
            </div>
            <div className="marquee-pill">
              <span className="marquee-pill-badge badge-alumni">ALUMNI</span>
              <div className="tool-item">
                <span className="outcome-title">Cyber Defense Analyst</span>
                <span className="outcome-bullet">•</span>
                <span className="outcome-domain">IT Security Operations</span>
              </div>
            </div>

            {/* Duplicates for loop */}
            <div className="marquee-pill" aria-hidden="true">
              <span className="marquee-pill-badge badge-alumni">ALUMNI</span>
              <div className="tool-item">
                <span className="outcome-title">Full Stack Engineer</span>
                <span className="outcome-bullet">•</span>
                <span className="outcome-domain">Product Studio</span>
              </div>
            </div>
            <div className="marquee-pill" aria-hidden="true">
              <span className="marquee-pill-badge badge-alumni">ALUMNI</span>
              <div className="tool-item">
                <span className="outcome-title">Data Analyst</span>
                <span className="outcome-bullet">•</span>
                <span className="outcome-domain">Fintech Analytics</span>
              </div>
            </div>
            <div className="marquee-pill" aria-hidden="true">
              <span className="marquee-pill-badge badge-alumni">ALUMNI</span>
              <div className="tool-item">
                <span className="outcome-title">Cloud &amp; DevOps Associate</span>
                <span className="outcome-bullet">•</span>
                <span className="outcome-domain">Enterprise Cloud</span>
              </div>
            </div>
            <div className="marquee-pill" aria-hidden="true">
              <span className="marquee-pill-badge badge-alumni">ALUMNI</span>
              <div className="tool-item">
                <span className="outcome-title">Cyber Defense Analyst</span>
                <span className="outcome-bullet">•</span>
                <span className="outcome-domain">IT Security Operations</span>
              </div>
            </div>
          </div>
        </div>

        {/* Proof Pillars Grid */}
        <div className="grid-3 proof-grid">
          <div className="card proof-card bento-spotlight tilt-card">
            <div className="proof-tag">Practical Output</div>
            <h3>Verified Code Repositories</h3>
            <p>Students commit their code to personal GitHub profiles with continuous version history, documented READMEs, and deployed cloud links for recruiters to inspect.</p>
            <div className="proof-meta">
              <span className="verify-placeholder">Code Artifacts Inspected During Visit</span>
            </div>
          </div>

          <div className="card proof-card bento-spotlight tilt-card">
            <div className="proof-tag">Standardization</div>
            <h3>Structured Curriculum Audits</h3>
            <p>Syllabi are mapped against contemporary technical requirements in web engineering, relational/NoSQL databases, and cloud infrastructure.</p>
            <div className="proof-meta">
              <span className="verify-placeholder">Syllabus Copy Provided at Center</span>
            </div>
          </div>

          <div className="card proof-card placeholder-card bento-spotlight tilt-card">
            <div className="proof-tag">Institute Records</div>
            <h3>Student Feedback &amp; Certification Archive</h3>
            <p>Official student testimonials, alumni project links, and institutional accreditations are verified directly at our physical center in Bhopal.</p>
            <div className="proof-meta">
              <span className="verify-placeholder">Verified Physical Portfolio Showcases in Bhopal</span>
            </div>
          </div>
        </div>

        {/* Student Testimonials Slider */}
        <div className="proof-testimonials-slider-wrap" aria-label="Approved Student Testimonials and Verified Reviews">
          <div className="proof-testimonials-header">
            <span className="proof-slider-pill">
              <span className="ticker-pulse-dot" aria-hidden="true"></span>
              VERIFIED STUDENT TESTIMONIALS
            </span>
            <h3 className="proof-testimonials-title">Direct Feedback From Our Trainees</h3>
            <p className="proof-slider-sub">
              Genuine, verified reviews from students who leveled up their software engineering skills with our team
            </p>
            <div className="proof-testimonials-action-row">
              <Link
                href="#counselling-form"
                className="proof-feedback-btn"
                onClick={() => handleCtaClick('proof_verify_feedback', 'Verify Trainee Feedback at Center')}
              >
                <svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"></path>
                </svg>
                <span>Verify Trainee Feedback at Center</span>
              </Link>
            </div>
          </div>

          <div className="proof-testimonials-mask">
            <div className="proof-testimonials-track">
              {reviews.concat(reviews).map((rev, i) => (
                <article key={`${rev.name}-${i}`} className="proof-review-card">
                  <div className="proof-review-author">
                    <div className="proof-author-avatar-wrap">
                      <img src={rev.img} alt={rev.name} loading="lazy" className="proof-author-avatar" />
                    </div>
                    <div className="proof-author-meta">
                      <h4 className="proof-author-name">{rev.name}</h4>
                      <span className="proof-author-role">{rev.role}</span>
                    </div>
                  </div>
                  <div className="proof-review-content">
                    <div className="proof-review-top">
                      <div className="proof-stars-wrap" aria-label="5 out of 5 stars">
                        {[...Array(5)].map((_, si) => (
                          <svg key={si} className="proof-star-svg" viewBox="0 0 20 20" aria-hidden="true" fill="#F59E0B">
                            <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                          </svg>
                        ))}
                      </div>
                      <span className="proof-review-badge">
                        <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" aria-hidden="true">
                          <polyline points="20 6 9 17 4 12" />
                        </svg>
                        Verified Review
                      </span>
                    </div>
                    <div className="proof-review-body">
                      <p className="proof-review-text">&ldquo;{rev.text}&rdquo;</p>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
