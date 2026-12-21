import Link from 'next/link';
import { SITE_CONFIG } from '@/config/siteConfig';

export default function AimlSpecs() {
  return (
    <>
      <section className="specs-section" id="specs">
    <div className="container">
      
      <div className="section-head">
        <span className="section-tag-pill">Complete Transparency</span>
        <h2>Course Details</h2>
        <p>Verified course specifications, batch flexibility, and transparent fee policies. No ambiguous promises.</p>
      </div>

      <div className="specs-grid">
        
        
        <div className="spec-card">
          <div className="spec-icon-box">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
              <circle cx="12" cy="12" r="10" />
              <polyline points="12 6 12 12 16 14" />
            </svg>
          </div>
          <span className="spec-title">Duration</span>
          <div className="spec-lead">4 - 6 Months</div>
          <p className="spec-detail">
            <strong>4 Months:</strong> Core Machine Learning (Python, NumPy, Pandas, Scikit-Learn, XGBoost).<br />
            <strong>6 Months:</strong> Full AI Track including PyTorch, Computer Vision (OpenCV), and GenAI LLM FastAPI deployments.
          </p>
        </div>

        
        <div className="spec-card">
          <div className="spec-icon-box">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
              <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" />
              <circle cx="9" cy="7" r="4" />
              <path d="M23 21v-2a4 4 0 0 0-3-3.87" />
              <path d="M16 3.13a4 4 0 0 1 0 7.75" />
            </svg>
          </div>
          <span className="spec-title">Eligibility</span>
          <div className="spec-lead">Open to All Streams</div>
          <p className="spec-detail">
            B.Tech, BCA, MCA, B.Sc (Maths/Stats/CS/IT), Diploma, or graduates with analytical interest. <strong>Mathematical concepts and Python coding taught from ground zero.</strong>
          </p>
        </div>

        
        <div className="spec-card">
          <div className="spec-icon-box">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
              <rect x="3" y="4" width="18" height="18" rx="2" ry="2" />
              <line x1="16" y1="2" x2="16" y2="6" />
              <line x1="8" y1="2" x2="8" y2="6" />
              <line x1="3" y1="10" x2="21" y2="10" />
            </svg>
          </div>
          <span className="spec-title">Batch Mode &amp; Timings</span>
          <div className="spec-lead">In-Person &amp; Flexible</div>
          <p className="spec-detail">
            <strong>Mode:</strong> In-person workstation GPU lab training in M.P. Nagar.<br />
            <strong>Slots:</strong> Morning, Afternoon, Evening, and Weekend Special Batches for college students and working professionals.
          </p>
        </div>

        
        <div className="spec-card">
          <div className="spec-icon-box">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
              <rect x="1" y="4" width="22" height="16" rx="2" ry="2" />
              <line x1="1" y1="10" x2="23" y2="10" />
            </svg>
          </div>
          <span className="spec-title">Fees</span>
          <div className="spec-lead">Affordable &amp; EMI</div>
          <p className="spec-detail">
            Transparent fee structure with easy monthly installment (EMI) options. Inclusive of all GPU workstation lab access, capstone project reviews, and placement mock rounds. Zero hidden charges.
          </p>
        </div>

      </div>

      
      <div className="specs-banner-cta">
        <div className="specs-banner-text">
          <h4>Want exact fee details and available scholarship concessions?</h4>
          <p>We believe in 100% upfront honesty. Visit our M.P. Nagar center to inspect the syllabus, speak directly with AI faculty, and receive a transparent, printed fee roadmap.</p>
        </div>
        <a href="#counselling-form" className="btn btn-primary btn-lg btn-magnetic" data-track-cta="specs_schedule_audit">
          <span>Schedule Free Fee &amp; Syllabus Audit</span>
        </a>
      </div>

    </div>
  </section>
    </>
  );
}
