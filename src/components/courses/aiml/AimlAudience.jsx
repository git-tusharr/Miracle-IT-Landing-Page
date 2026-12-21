import Link from 'next/link';
import { SITE_CONFIG } from '@/config/siteConfig';

export default function AimlAudience() {
  return (
    <>
      <section className="audience-section" id="audience">
    <div className="container">
      
      <div className="section-head">
        <span className="section-tag-pill">Personalized Learning Paths</span>
        <h2>Who Is This Course For?</h2>
        <p>Explore the right learning path based on your current background and machine learning career goals.</p>
      </div>

      <div className="audience-grid">
        
        
        <div className="audience-card">
          <div className="audience-icon-wrap">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="M22 10v6M2 10l10-5 10 5-10 5z" />
              <path d="M6 12v5c3 3 9 3 12 0v-5" />
            </svg>
          </div>
          <span className="audience-badge">College Students</span>
          <h3>CS / IT / BCA Students</h3>
          <p>Overcome theoretical engineering syllabus. Train actual neural networks and build production-ready ML models on high-performance workstation GPUs.</p>
          <ul className="audience-perks-list">
            <li><svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" strokeWidth="2.5"><polyline points="20 6 9 17 4 12" /></svg> Minor &amp; Major Project Support</li>
            <li><svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" strokeWidth="2.5"><polyline points="20 6 9 17 4 12" /></svg> Flexible Morning &amp; Evening Batches</li>
            <li><svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" strokeWidth="2.5"><polyline points="20 6 9 17 4 12" /></svg> Kaggle &amp; Colab Model Training</li>
          </ul>
        </div>

        
        <div className="audience-card">
          <div className="audience-icon-wrap">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <polyline points="16 18 22 12 16 6" />
              <polyline points="8 6 2 12 8 18" />
            </svg>
          </div>
          <span className="audience-badge">Dev Career Shift</span>
          <h3>Software Developers</h3>
          <p>Supercharge your backend engineering experience with AI model pipelines, PyTorch inference servers, and scalable FastAPI microservices.</p>
          <ul className="audience-perks-list">
            <li><svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" strokeWidth="2.5"><polyline points="20 6 9 17 4 12" /></svg> Production FastAPI Microservices</li>
            <li><svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" strokeWidth="2.5"><polyline points="20 6 9 17 4 12" /></svg> Docker ML Model Containerization</li>
            <li><svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" strokeWidth="2.5"><polyline points="20 6 9 17 4 12" /></svg> Real-Time Model Inference APIs</li>
          </ul>
        </div>

        
        <div className="audience-card">
          <div className="audience-icon-wrap">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <rect x="2" y="7" width="20" height="14" rx="2" ry="2" />
              <path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16" />
            </svg>
          </div>
          <span className="audience-badge">Job Seekers</span>
          <h3>Fresh Tech Graduates</h3>
          <p>Graduated recently and want high-growth AI roles? Build a verifiable GitHub portfolio of predictive algorithms and computer vision systems.</p>
          <ul className="audience-perks-list">
            <li><svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" strokeWidth="2.5"><polyline points="20 6 9 17 4 12" /></svg> Technical Mock Interview Desk</li>
            <li><svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" strokeWidth="2.5"><polyline points="20 6 9 17 4 12" /></svg> 5+ Production AI/ML Capstones</li>
            <li><svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" strokeWidth="2.5"><polyline points="20 6 9 17 4 12" /></svg> Resume &amp; GitHub Profile Reviews</li>
          </ul>
        </div>

        
        <div className="audience-card">
          <div className="audience-icon-wrap">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <line x1="18" y1="20" x2="18" y2="10" />
              <line x1="12" y1="20" x2="12" y2="4" />
              <line x1="6" y1="20" x2="6" y2="14" />
            </svg>
          </div>
          <span className="audience-badge">Analytics Upgrade</span>
          <h3>Data Analysts &amp; BI</h3>
          <p>Upgrade from retrospective charts to predictive intelligence. Learn gradient boosting, neural networks, and automated machine learning workflows.</p>
          <ul className="audience-perks-list">
            <li><svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" strokeWidth="2.5"><polyline points="20 6 9 17 4 12" /></svg> Predictive Modeling Workflows</li>
            <li><svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" strokeWidth="2.5"><polyline points="20 6 9 17 4 12" /></svg> Scikit-Learn Feature Selection</li>
            <li><svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" strokeWidth="2.5"><polyline points="20 6 9 17 4 12" /></svg> Time-Series Forecasting</li>
          </ul>
        </div>

        
        <div className="audience-card">
          <div className="audience-icon-wrap">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <circle cx="12" cy="12" r="10" />
              <line x1="12" y1="8" x2="12" y2="12" />
              <line x1="12" y1="16" x2="12.01" y2="16" />
            </svg>
          </div>
          <span className="audience-badge">GenAI Builder</span>
          <h3>GenAI &amp; Tech Enthusiasts</h3>
          <p>Move beyond casual prompt engineering. Learn how LLMs work internally, implement vector embeddings, build RAG pipelines, and integrate OpenAI APIs.</p>
          <ul className="audience-perks-list">
            <li><svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" strokeWidth="2.5"><polyline points="20 6 9 17 4 12" /></svg> RAG Vector Databases</li>
            <li><svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" strokeWidth="2.5"><polyline points="20 6 9 17 4 12" /></svg> Computer Vision with OpenCV</li>
            <li><svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" strokeWidth="2.5"><polyline points="20 6 9 17 4 12" /></svg> 1:1 In-Person Senior Mentorship</li>
          </ul>
        </div>

      </div>

      <div className="audience-cta-box">
        <a href="#counselling-form" className="btn btn-primary btn-lg btn-magnetic" data-track-cta="audience_check_eligibility">
          <span>Check Eligibility</span>
          <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <line x1="5" y1="12" x2="19" y2="12" />
            <polyline points="12 5 19 12 12 19" />
          </svg>
        </a>
      </div>

    </div>
  </section>
    </>
  );
}
