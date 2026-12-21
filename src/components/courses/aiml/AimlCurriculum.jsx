import Link from 'next/link';
import CurriculumTimelineController from '@/components/courses/CurriculumTimelineController';
import { SITE_CONFIG } from '@/config/siteConfig';

export default function AimlCurriculum() {
  return (
    <>
      <section className="curriculum-section" id="curriculum" data-theme="bright">
  <div className="container curriculum-container">
    
    
    <div className="section-head curriculum-section-head">
      <div className="section-tag-pill">
        <span className="pill-dot"></span>
        <span>STRUCTURED LEARNING PATH</span>
      </div>
      <h2 className="curriculum-main-title">Structured 5-Stage Mastery Flow</h2>
      <p className="curriculum-main-subtitle">
        A structured learning flow from vectorized Python mathematics to deep learning neural networks, computer vision, and production GenAI LLM serving.
      </p>
      <div className="curriculum-interaction-hint">
        <span className="hint-mouse-icon" aria-hidden="true">
          <span className="hint-mouse-wheel"></span>
        </span>
        <span>Scroll to explore the 5 stages</span>
      </div>
    </div>

    
    <div className="curriculum-timeline" id="curriculumTimeline" aria-label="Curriculum Progression Timeline">
      
      
      <div className="timeline-spine" id="timelineSpine" aria-hidden="true">
        <div className="timeline-track-inactive"></div>
        <div className="timeline-track-progress" id="timelineProgressBar">
          <div className="timeline-head-beacon"></div>
        </div>
      </div>

      
      <div className="timeline-stage-zone is-active" id="stage-zone-1" data-stage="1">
        
        
        <div className="timeline-node-wrapper">
          <div className="timeline-node-checkpoint is-active" data-target-stage="1" aria-label="Jump to Stage 1: Python and Linear Algebra">
            <span className="checkpoint-halo"></span>
            <span className="checkpoint-core"></span>
          </div>
        </div>

        <div className="stage-row stage-row-odd">
          
          <div className="stage-col stage-text-col">
            <div className="stage-text-card">
              <div className="stage-big-number">01</div>
              <h3 className="panel-stage-title">Python Foundations &amp; Linear Algebra</h3>
              <div className="panel-milestone-kicker">• WEEKS 1–3 — FOUNDATIONAL MATHEMATICS MILESTONE</div>
              <p className="panel-stage-description">
                Lay the mathematical and computational bedrock for machine learning. Master vectorized operations in NumPy, matrix multiplication, eigenvalues, gradient descent calculus, and algorithmic complexity.
              </p>

              
              <div className="stage-skills-list">
                <span className="skill-chip">NumPy Multi-Dimensional Arrays</span>
                <span className="skill-chip">Vectorization &amp; Broadcasting</span>
                <span className="skill-chip">Matrix Math &amp; Inversion</span>
                <span className="skill-chip">Calculus &amp; Gradient Descent Basics</span>
              </div>

              
              <div className="panel-tech-strip">
                <span className="tech-strip-label">Core Technologies:</span>
                <div className="tech-badges-list">
                  <div className="tech-badge">
                    <img src="/assets/icons/tech/python.svg" alt="Python" width="18" height="18" loading="lazy" />
                    <span>Python 3</span>
                  </div>
                  <div className="tech-badge">
                    <img src="/assets/icons/tech/numpy.svg" alt="NumPy" width="18" height="18" loading="lazy" />
                    <span>NumPy</span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          
          <div className="stage-col stage-visual-col">
            <div className="stage-picture-card stage-visual-card">
              <div className="card-chrome-header">
                <div className="window-controls">
                  <span className="ctrl-dot dot-close"></span>
                  <span className="ctrl-dot dot-min"></span>
                  <span className="ctrl-dot dot-max"></span>
                </div>
                <div className="card-chrome-title">Stage 1 Output: Vectorized Matrix Operations &amp; Gradient Descent</div>
                <div className="card-status-pill green">Validated</div>
              </div>
              <div className="card-visual-content">
                <div className="terminal-preview">
                  <div className="terminal-line"><span className="cmd-prompt">&gt;&gt;&gt;</span> <span className="cmd-text">import numpy as np</span></div>
                  <div className="terminal-line"><span className="cmd-prompt">&gt;&gt;&gt;</span> <span className="cmd-text">weights = np.random.randn(512, 128) * 0.01</span></div>
                  <div className="terminal-line"><span className="cmd-prompt">&gt;&gt;&gt;</span> <span className="cmd-text">grad = np.dot(X_batch.T, errors) / len(X_batch)</span></div>
                  <div className="terminal-line success"><span className="term-tag">[TENSOR]</span> Forward pass latency: 1.2ms (Vectorized SIMD)</div>
                </div>
                <div className="metric-row">
                  <div className="metric-box">
                    <span className="metric-num">50x</span>
                    <span className="metric-sub">NumPy Speedup vs Loops</span>
                  </div>
                  <div className="metric-box">
                    <span className="metric-num">100%</span>
                    <span className="metric-sub">Pure Math Foundations</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      
      <div className="timeline-stage-zone" id="stage-zone-2" data-stage="2">
        
        
        <div className="timeline-node-wrapper">
          <div className="timeline-node-checkpoint" data-target-stage="2" aria-label="Jump to Stage 2: EDA and Feature Engineering">
            <span className="checkpoint-halo"></span>
            <span className="checkpoint-core"></span>
          </div>
        </div>

        <div className="stage-row stage-row-even">
          
          <div className="stage-col stage-visual-col">
            <div className="stage-picture-card stage-visual-card">
              <div className="card-chrome-header">
                <div className="window-controls">
                  <span className="ctrl-dot dot-close"></span>
                  <span className="ctrl-dot dot-min"></span>
                  <span className="ctrl-dot dot-max"></span>
                </div>
                <div className="card-chrome-title">Stage 2 Output: Pandas Pipeline &amp; Correlation Heatmap</div>
                <div className="card-status-pill green">Cleaned Dataset</div>
              </div>
              <div className="card-visual-content">
                <div className="terminal-preview">
                  <div className="terminal-line"><span className="cmd-prompt">&gt;&gt;&gt;</span> <span className="cmd-text">df_clean = raw_df.pipe(impute_missing).pipe(encode_categorical)</span></div>
                  <div className="terminal-line"><span className="cmd-prompt">&gt;&gt;&gt;</span> <span className="cmd-text">corr_matrix = df_clean.corr(numeric_only=True)</span></div>
                  <div className="terminal-line success"><span className="term-tag">[EDA]</span> Skewness reduced: 3.42 -&gt; 0.12 (Box-Cox Transform)</div>
                </div>
                <div className="metric-row">
                  <div className="metric-box">
                    <span className="metric-num">1.4M+</span>
                    <span className="metric-sub">Records Cleaned</span>
                  </div>
                  <div className="metric-box">
                    <span className="metric-num">0%</span>
                    <span className="metric-sub">Missing Value Leakage</span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          
          <div className="stage-col stage-text-col">
            <div className="stage-text-card">
              <div className="stage-big-number">02</div>
              <h3 className="panel-stage-title">Exploratory Data Analysis &amp; Feature Pipelines</h3>
              <div className="panel-milestone-kicker">• WEEKS 4–6 — FEATURE ENGINEERING MILESTONE</div>
              <p className="panel-stage-description">
                Clean messy real-world datasets with Pandas. Handle missing value imputation, detect distribution outliers, build one-hot encoding matrices, and transform raw variables into predictive features.
              </p>

              
              <div className="stage-skills-list">
                <span className="skill-chip">Pandas DataFrame Transformations</span>
                <span className="skill-chip">Missing Value &amp; Outlier Imputation</span>
                <span className="skill-chip">One-Hot &amp; Ordinal Encoding</span>
                <span className="skill-chip">Correlation Analysis &amp; Normalization</span>
              </div>

              
              <div className="panel-tech-strip">
                <span className="tech-strip-label">Core Technologies:</span>
                <div className="tech-badges-list">
                  <div className="tech-badge">
                    <img src="/assets/icons/tech/pandas.svg" alt="Pandas" width="18" height="18" loading="lazy" />
                    <span>Pandas</span>
                  </div>
                  <div className="tech-badge">
                    <img src="/assets/icons/tech/numpy.svg" alt="NumPy" width="18" height="18" loading="lazy" />
                    <span>NumPy</span>
                  </div>
                  <div className="tech-badge">
                    <img src="/assets/icons/tech/python.svg" alt="Python" width="18" height="18" loading="lazy" />
                    <span>Seaborn / Matplotlib</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      
      <div className="timeline-stage-zone" id="stage-zone-3" data-stage="3">
        
        
        <div className="timeline-node-wrapper">
          <div className="timeline-node-checkpoint" data-target-stage="3" aria-label="Jump to Stage 3: Classical Machine Learning">
            <span className="checkpoint-halo"></span>
            <span className="checkpoint-core"></span>
          </div>
        </div>

        <div className="stage-row stage-row-odd">
          
          <div className="stage-col stage-text-col">
            <div className="stage-text-card">
              <div className="stage-big-number">03</div>
              <h3 className="panel-stage-title">Supervised, Unsupervised ML &amp; Ensembles</h3>
              <div className="panel-milestone-kicker">• WEEKS 7–10 — MACHINE LEARNING MODELS MILESTONE</div>
              <p className="panel-stage-description">
                Train robust machine learning models using Scikit-Learn. Implement linear &amp; logistic regression, decision trees, random forests, gradient boosting (XGBoost), k-means clustering, and cross-validation pipelines.
              </p>

              
              <div className="stage-skills-list">
                <span className="skill-chip">Scikit-Learn Pipelines</span>
                <span className="skill-chip">Random Forest &amp; XGBoost Classifiers</span>
                <span className="skill-chip">K-Fold Cross-Validation</span>
                <span className="skill-chip">Precision, Recall, ROC-AUC Metrics</span>
              </div>

              
              <div className="panel-tech-strip">
                <span className="tech-strip-label">Core Technologies:</span>
                <div className="tech-badges-list">
                  <div className="tech-badge">
                    <img src="/assets/icons/tech/scikit-learn.svg" alt="Scikit-Learn" width="18" height="18" loading="lazy" />
                    <span>Scikit-Learn</span>
                  </div>
                  <div className="tech-badge">
                    <img src="/assets/icons/tech/python.svg" alt="Python" width="18" height="18" loading="lazy" />
                    <span>XGBoost</span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          
          <div className="stage-col stage-visual-col">
            <div className="stage-picture-card stage-visual-card">
              <div className="card-chrome-header">
                <div className="window-controls">
                  <span className="ctrl-dot dot-close"></span>
                  <span className="ctrl-dot dot-min"></span>
                  <span className="ctrl-dot dot-max"></span>
                </div>
                <div className="card-chrome-title">Stage 3 Output: XGBoost Cross-Validation &amp; ROC Curve</div>
                <div className="card-status-pill green">94.8% ROC-AUC</div>
              </div>
              <div className="card-visual-content">
                <div className="terminal-preview">
                  <div className="terminal-line"><span className="cmd-prompt">&gt;&gt;&gt;</span> <span className="cmd-text">model = XGBClassifier(n_estimators=300, learning_rate=0.03)</span></div>
                  <div className="terminal-line"><span className="cmd-prompt">&gt;&gt;&gt;</span> <span className="cmd-text">scores = cross_val_score(model, X_train, y_train, cv=5)</span></div>
                  <div className="terminal-line success"><span className="term-tag">[EVAL]</span> Mean 5-Fold F1-Score: 0.942 | ROC-AUC: 0.968</div>
                </div>
                <div className="metric-row">
                  <div className="metric-box">
                    <span className="metric-num">94.8%</span>
                    <span className="metric-sub">ROC-AUC Score</span>
                  </div>
                  <div className="metric-box">
                    <span className="metric-num">5-Fold</span>
                    <span className="metric-sub">Rigorous CV</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      
      <div className="timeline-stage-zone" id="stage-zone-4" data-stage="4">
        
        
        <div className="timeline-node-wrapper">
          <div className="timeline-node-checkpoint" data-target-stage="4" aria-label="Jump to Stage 4: Deep Learning and Computer Vision">
            <span className="checkpoint-halo"></span>
            <span className="checkpoint-core"></span>
          </div>
        </div>

        <div className="stage-row stage-row-even">
          
          <div className="stage-col stage-visual-col">
            <div className="stage-picture-card stage-visual-card">
              <div className="card-chrome-header">
                <div className="window-controls">
                  <span className="ctrl-dot dot-close"></span>
                  <span className="ctrl-dot dot-min"></span>
                  <span className="ctrl-dot dot-max"></span>
                </div>
                <div className="card-chrome-title">Stage 4 Output: PyTorch CNN Training &amp; OpenCV Vision</div>
                <div className="card-status-pill blue">Epoch 45 / 50</div>
              </div>
              <div className="card-visual-content">
                <div className="terminal-preview">
                  <div className="terminal-line"><span className="cmd-prompt">&gt;&gt;&gt;</span> <span className="cmd-text">class ConvNet(nn.Module): def __init__(self)...</span></div>
                  <div className="terminal-line"><span className="cmd-prompt">&gt;&gt;&gt;</span> <span className="cmd-text">loss.backward(); optimizer.step()</span></div>
                  <div className="terminal-line success"><span className="term-tag">[TRAIN]</span> Loss: 0.081 | Val Acc: 97.4% (CUDA Accelerated)</div>
                </div>
                <div className="metric-row">
                  <div className="metric-box">
                    <span className="metric-num">97.4%</span>
                    <span className="metric-sub">Validation Accuracy</span>
                  </div>
                  <div className="metric-box">
                    <span className="metric-num">45 FPS</span>
                    <span className="metric-sub">OpenCV Inference</span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          
          <div className="stage-col stage-text-col">
            <div className="stage-text-card">
              <div className="stage-big-number">04</div>
              <h3 className="panel-stage-title">PyTorch Neural Networks &amp; Computer Vision</h3>
              <div className="panel-milestone-kicker">• WEEKS 11–15 — NEURAL NETWORKS &amp; COMPUTER VISION MILESTONE</div>
              <p className="panel-stage-description">
                Construct and train multi-layer neural architectures with PyTorch and TensorFlow. Master backpropagation, convolutional neural networks (CNNs), transfer learning with ResNet, and real-time image processing with OpenCV.
              </p>

              
              <div className="stage-skills-list">
                <span className="skill-chip">PyTorch Tensors, Autograd &amp; CUDA</span>
                <span className="skill-chip">Convolutional Neural Networks (CNN)</span>
                <span className="skill-chip">Transfer Learning (ResNet / EfficientNet)</span>
                <span className="skill-chip">OpenCV Real-Time Object Detection</span>
              </div>

              
              <div className="panel-tech-strip">
                <span className="tech-strip-label">Core Technologies:</span>
                <div className="tech-badges-list">
                  <div className="tech-badge">
                    <img src="/assets/icons/tech/pytorch.svg" alt="PyTorch" width="18" height="18" loading="lazy" />
                    <span>PyTorch</span>
                  </div>
                  <div className="tech-badge">
                    <img src="/assets/icons/tech/tensorflow.svg" alt="TensorFlow" width="18" height="18" loading="lazy" />
                    <span>TensorFlow</span>
                  </div>
                  <div className="tech-badge">
                    <img src="/assets/icons/tech/opencv.svg" alt="OpenCV" width="18" height="18" loading="lazy" />
                    <span>OpenCV</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      
      <div className="timeline-stage-zone" id="stage-zone-5" data-stage="5">
        
        
        <div className="timeline-node-wrapper">
          <div className="timeline-node-checkpoint" data-target-stage="5" aria-label="Jump to Stage 5: GenAI and Production Model Serving">
            <span className="checkpoint-halo"></span>
            <span className="checkpoint-core"></span>
          </div>
        </div>

        <div className="stage-row stage-row-odd">
          
          <div className="stage-col stage-text-col">
            <div className="stage-text-card">
              <div className="stage-big-number">05</div>
              <h3 className="panel-stage-title">Generative AI, RAG &amp; Production Serving</h3>
              <div className="panel-milestone-kicker">• WEEKS 16–20 — GENAI &amp; MLOPS PRODUCTION SERVING MILESTONE</div>
              <p className="panel-stage-description">
                Bridge models from Jupyter notebooks to production servers. Integrate LLM APIs with vector embeddings (RAG), containerize with Docker, and serve low-latency prediction endpoints using FastAPI.
              </p>

              
              <div className="stage-skills-list">
                <span className="skill-chip">LLM APIs &amp; Prompt Engineering</span>
                <span className="skill-chip">RAG Architecture &amp; Vector DBs</span>
                <span className="skill-chip">FastAPI Asynchronous Model Endpoints</span>
                <span className="skill-chip">Docker Containerization &amp; Deployment</span>
              </div>

              
              <div className="panel-tech-strip">
                <span className="tech-strip-label">Core Technologies:</span>
                <div className="tech-badges-list">
                  <div className="tech-badge">
                    <img src="/assets/icons/tech/python.svg" alt="FastAPI" width="18" height="18" loading="lazy" />
                    <span>FastAPI</span>
                  </div>
                  <div className="tech-badge">
                    <img src="/assets/icons/tech/docker.svg" alt="Docker" width="18" height="18" loading="lazy" />
                    <span>Docker</span>
                  </div>
                  <div className="tech-badge">
                    <img src="/assets/icons/tech/git.svg" alt="Git" width="18" height="18" loading="lazy" />
                    <span>Git / GitHub</span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          
          <div className="stage-col stage-visual-col">
            <div className="stage-picture-card stage-visual-card">
              <div className="card-chrome-header">
                <div className="window-controls">
                  <span className="ctrl-dot dot-close"></span>
                  <span className="ctrl-dot dot-min"></span>
                  <span className="ctrl-dot dot-max"></span>
                </div>
                <div className="card-chrome-title">Stage 5 Output: FastAPI Swagger Docs &amp; Docker Inference</div>
                <div className="card-status-pill green">Production Ready</div>
              </div>
              <div className="card-visual-content">
                <div className="terminal-preview">
                  <div className="terminal-line"><span className="cmd-prompt">&gt;</span> <span className="cmd-text">docker run -p 8000:8000 --gpus all aiml-api:v2</span></div>
                  <div className="terminal-line"><span className="cmd-prompt">&gt;</span> <span className="cmd-text">curl -X POST /predict -d '&#123;"features": [...]&#125;'</span></div>
                  <div className="terminal-line success"><span className="term-tag">[FASTAPI]</span> HTTP 200 OK | Latency: 14ms | GPU Util: 68%</div>
                </div>
                <div className="metric-row">
                  <div className="metric-box">
                    <span className="metric-num">14ms</span>
                    <span className="metric-sub">P95 Inference Time</span>
                  </div>
                  <div className="metric-box">
                    <span className="metric-num">Docker</span>
                    <span className="metric-sub">Containerized API</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      
      <div className="timeline-end-node-wrapper" aria-hidden="true">
        <div className="timeline-end-node">
          <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
            <polyline points="20 6 9 17 4 12" />
          </svg>
        </div>
        <span className="end-node-label">5 STAGES COMPLETED — READY FOR AI &amp; MACHINE LEARNING ROLES</span>
      </div>

    </div>

    
    <div className="curriculum-bottom-milestone-card">
      <div className="milestone-content">
        <span className="milestone-kicker">Free 1-on-1 Roadmap Consultation</span>
        <h3 className="milestone-title">Ready to Master All 5 AI &amp; ML Stages?</h3>
        <p className="milestone-desc">
          Schedule a personalized counselling session at our M.P. Nagar campus. We'll map your mathematics and coding background directly to this AI/ML engineering syllabus.
        </p>
      </div>
      <div className="milestone-actions">
        <a href="#counselling-form" className="btn btn-primary" data-track-cta="curriculum_milestone_book">
          <span>Book Free Counselling Visit</span>
          <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <line x1="5" y1="12" x2="19" y2="12" />
            <polyline points="12 5 19 12 12 19" />
          </svg>
        </a>
        <a href="tel:+917880003127" className="btn btn-outline" data-track-cta="curriculum_milestone_call">
          <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
          </svg>
          <span>Call: +91 78800 03127</span>
        </a>
      </div>
    </div>

  </div>
</section>


<div className="seam-horizon-divider seam-bright-to-dark" aria-hidden="true">
  <svg className="seam-horizon-svg" viewBox="0 0 1440 96" preserveAspectRatio="none" fill="none">
    <path className="seam-dark-fill" d="M 0,28 Q 720,86 1440,28 L 1440,96 L 0,96 Z" fill="#07090E"/>
    <path className="seam-energy-rim" d="M 0,28 Q 720,86 1440,28" stroke="#FF7A00" strokeWidth="2.5" strokeLinecap="round"/>
  </svg>

  <div className="seam-conduit-hub">
    <div className="conduit-spine-stem"></div>
    <div className="conduit-chip">
      <span className="conduit-dot pulse"></span>
      <span className="conduit-tag">TRANSITION TO PRACTICE</span>
      <span className="conduit-sep">•</span>
      <span className="conduit-title">How You Learn In The Lab</span>
      <svg className="conduit-chevron" width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
        <polyline points="6 9 12 15 18 9" />
      </svg>
    </div>
  </div>
</div>
      <CurriculumTimelineController />
    </>
  );
}
