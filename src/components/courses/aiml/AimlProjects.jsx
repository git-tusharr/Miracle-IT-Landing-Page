import Link from 'next/link';
import { SITE_CONFIG } from '@/config/siteConfig';

export default function AimlProjects() {
  return (
    <>
      <section className="projects-section" id="projects">
    <div className="container">
      
      <div className="section-head">
        <span className="section-tag-pill">Practical Competence</span>
        <h2>Build With Real Production AI Projects</h2>
        <p>Proof of practical competence. Train, evaluate, and deploy production machine learning algorithms on your verified GitHub portfolio.</p>
      </div>

      <div className="projects-grid">
        
        
        <div className="project-card">
          <div className="project-thumb-frame">
            <img src="/assets/images/project-development.webp" alt="Healthcare Machine Learning Diagnosis Model at Miracle IT" loading="lazy" />
          </div>
          <div className="project-header-bar">
            <span className="project-status">
              <span className="pulse-dot"></span>
              <span>Live ML Model</span>
            </span>
            <span className="project-type-tag">Scikit-Learn + XGBoost</span>
          </div>
          <div className="project-body">
            <h3 className="project-title">PredicTx — Clinical Healthcare Diagnostic System</h3>
            <p className="project-desc">
              Predictive risk scoring engine evaluating multi-variate patient diagnostic records, handling high-cardinality biomedical features, and explaining risk decisions with SHAP values.
            </p>
            <div className="project-practice-box">
              <span className="practice-title">What the learner practices:</span>
              <p>Missing value imputation pipelines, SMOTE class balancing, hyperparameter cross-validation, and explainable AI (XAI) feature attribution.</p>
            </div>
            <div className="project-stack-wrap">
              <span className="tech-chip highlight">Scikit-Learn</span>
              <span className="tech-chip highlight">XGBoost</span>
              <span className="tech-chip highlight">Pandas</span>
              <span className="tech-chip highlight">SHAP</span>
              <span className="tech-chip">FastAPI</span>
            </div>
          </div>
        </div>

        
        <div className="project-card">
          <div className="project-thumb-frame">
            <img src="/assets/images/computer-lab.webp" alt="Real-Time Computer Vision and Defect Detection in Bhopal Lab" loading="lazy" />
          </div>
          <div className="project-header-bar">
            <span className="project-status">
              <span className="pulse-dot"></span>
              <span>Deep Learning Vision</span>
            </span>
            <span className="project-type-tag">PyTorch + OpenCV</span>
          </div>
          <div className="project-body">
            <h3 className="project-title">VisionGuard — Real-Time Industrial Defect Detection</h3>
            <p className="project-desc">
              High-throughput automated quality control system inspecting high-speed camera streams, classifying surface anomalies, and localizing micro-cracks with bounding boxes in &lt;30ms.
            </p>
            <div className="project-practice-box">
              <span className="practice-title">What the learner practices:</span>
              <p>PyTorch transfer learning with ResNet, image augmentation with Albumentations, bounding box IoU calculation, and real-time OpenCV video processing.</p>
            </div>
            <div className="project-stack-wrap">
              <span className="tech-chip highlight">PyTorch</span>
              <span className="tech-chip highlight">OpenCV</span>
              <span className="tech-chip highlight">CNN</span>
              <span className="tech-chip highlight">ResNet</span>
              <span className="tech-chip">CUDA</span>
            </div>
          </div>
        </div>

        
        <div className="project-card">
          <div className="project-thumb-frame">
            <img src="/assets/images/classroom.webp" alt="GenAI RAG Knowledge Assistant at Miracle IT" loading="lazy" />
          </div>
          <div className="project-header-bar">
            <span className="project-status">
              <span className="pulse-dot"></span>
              <span>GenAI RAG Pipeline</span>
            </span>
            <span className="project-type-tag">LLM APIs + Vector DB</span>
          </div>
          <div className="project-body">
            <h3 className="project-title">DocuMind — Enterprise RAG Knowledge Assistant</h3>
            <p className="project-desc">
              Full-stack Retrieval-Augmented Generation assistant indexing thousands of PDF technical manuals, executing vector semantic search, and streaming responses with source citations.
            </p>
            <div className="project-practice-box">
              <span className="practice-title">What the learner practices:</span>
              <p>Document chunking strategies, dense vector embeddings, ChromaDB / FAISS vector indexing, guardrailed system prompting, and containerized FastAPI serving.</p>
            </div>
            <div className="project-stack-wrap">
              <span className="tech-chip highlight">FastAPI</span>
              <span className="tech-chip highlight">Docker</span>
              <span className="tech-chip highlight">Vector DB</span>
              <span className="tech-chip highlight">LLM APIs</span>
              <span className="tech-chip">Python</span>
            </div>
          </div>
        </div>

      </div>

      <div className="projects-cta-box">
        <a href="#counselling-form" className="btn btn-primary btn-lg btn-magnetic" data-track-cta="projects_review_code">
          <span>Review Student Code Repositories In-Person</span>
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
