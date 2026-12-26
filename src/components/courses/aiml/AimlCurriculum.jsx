import MonthCurriculumSection from '@/components/courses/MonthCurriculumSection';

const AIML_SHARED = [
  {
    month: 1,
    scope: 'Shared · All 3 Tracks',
    scopeTone: 'core',
    title: 'Python Foundations & Linear Algebra',
    kicker: 'MONTH 1 — FOUNDATIONAL MATHEMATICS & NUMPY',
    description:
      'Lay the mathematical and computational bedrock for machine learning. Master vectorized operations in NumPy, matrix multiplication, eigenvalues, gradient descent calculus, and algorithmic complexity.',
    skills: [
      'NumPy Multi-Dimensional Arrays',
      'Vectorization & Broadcasting',
      'Matrix Math & Inversion',
      'Calculus & Gradient Descent Basics'
    ],
    tech: [
      { label: 'Python 3', icon: '/assets/icons/tech/python.svg' },
      { label: 'NumPy', icon: '/assets/icons/tech/numpy.svg' }
    ],
    chromeTitle: 'Month 1 Output: Vectorized Matrix Operations & Gradient Descent',
    statusPill: 'Validated',
    statusColor: 'green',
    image: '/assets/images/curriculum/stage1-aiml-numpy-math.jpg',
    imageAlt: 'Month 1 Python NumPy Matrix Operations and Gradient Descent Dashboard'
  },
  {
    month: 2,
    scope: 'Shared · All 3 Tracks',
    scopeTone: 'core',
    title: 'Exploratory Data Analysis & Feature Pipelines',
    kicker: 'MONTH 2 — FEATURE ENGINEERING MILESTONE',
    description:
      'Clean messy real-world datasets with Pandas. Handle missing value imputation, detect distribution outliers, build one-hot encoding matrices, and transform raw variables into predictive features.',
    skills: [
      'Pandas DataFrame Transformations',
      'Missing Value & Outlier Imputation',
      'One-Hot & Ordinal Encoding',
      'Correlation Analysis & Normalization'
    ],
    tech: [
      { label: 'Pandas', icon: '/assets/icons/tech/pandas.svg' },
      { label: 'NumPy', icon: '/assets/icons/tech/numpy.svg' },
      { label: 'Seaborn / Matplotlib', icon: '/assets/icons/tech/python.svg' }
    ],
    chromeTitle: 'Month 2 Output: Pandas Pipeline & Correlation Heatmap',
    statusPill: 'Cleaned Dataset',
    statusColor: 'green',
    image: '/assets/images/curriculum/stage2-aiml-eda-pandas.jpg',
    imageAlt: 'Month 2 Pandas EDA and Seaborn Correlation Heatmap Dashboard'
  },
  {
    month: 3,
    scope: 'Shared · All 3 Tracks',
    scopeTone: 'core',
    title: 'Supervised, Unsupervised ML & Ensembles',
    kicker: 'MONTH 3 — MACHINE LEARNING MODELS',
    description:
      'Train robust machine learning models using Scikit-Learn. Implement linear & logistic regression, decision trees, random forests, gradient boosting (XGBoost), k-means clustering, and cross-validation pipelines.',
    skills: [
      'Scikit-Learn Pipelines',
      'Random Forest & XGBoost Classifiers',
      'K-Fold Cross-Validation',
      'Precision, Recall, ROC-AUC Metrics'
    ],
    tech: [
      { label: 'Scikit-Learn', icon: '/assets/icons/tech/scikit-learn.svg' },
      { label: 'XGBoost', icon: '/assets/icons/tech/python.svg' }
    ],
    chromeTitle: 'Month 3 Output: XGBoost Cross-Validation & ROC Curve',
    statusPill: '94.8% ROC-AUC',
    statusColor: 'green',
    image: '/assets/images/curriculum/stage3-aiml-sklearn-xgboost.jpg',
    imageAlt: 'Month 3 Scikit-Learn and XGBoost Evaluation Dashboard'
  }
];

const AIML_DEEP_LEARNING = {
  month: 4,
  scope: '5- & 6-Month Tracks',
  scopeTone: 'cloud',
  title: 'PyTorch Neural Networks & Computer Vision',
  kicker: 'MONTH 4 — NEURAL NETWORKS & OPENCV VISION',
  description:
    'Construct and train multi-layer neural architectures with PyTorch and TensorFlow. Master backpropagation, convolutional neural networks (CNNs), transfer learning with ResNet, and real-time image processing with OpenCV.',
  skills: [
    'PyTorch Tensors, Autograd & CUDA',
    'Convolutional Neural Networks (CNN)',
    'Transfer Learning (ResNet / EfficientNet)',
    'OpenCV Real-Time Object Detection'
  ],
  tech: [
    { label: 'PyTorch', icon: '/assets/icons/tech/pytorch.svg' },
    { label: 'TensorFlow', icon: '/assets/icons/tech/tensorflow.svg' },
    { label: 'OpenCV', icon: '/assets/icons/tech/opencv.svg' }
  ],
  chromeTitle: 'Month 4 Output: PyTorch CNN Training & OpenCV Vision',
  statusPill: 'Epoch 45 / 50',
  statusColor: 'blue',
  image: '/assets/images/curriculum/stage4-aiml-pytorch-vision.jpg',
  imageAlt: 'Month 4 PyTorch CNN Training and OpenCV Object Detection Dashboard'
};

const AIML_GENAI_SERVING = (month, scope, tone = 'peak') => ({
  month,
  scope,
  scopeTone: tone,
  title: 'Generative AI, RAG & Production Serving',
  kicker: `MONTH ${month} — GENAI & PRODUCTION MODEL SERVING`,
  description:
    'Bridge models from Jupyter notebooks to production servers. Integrate LLM APIs with vector embeddings (RAG), containerize with Docker, and serve low-latency prediction endpoints using FastAPI.',
  skills: [
    'LLM APIs & Prompt Engineering',
    'RAG Architecture & Vector DBs',
    'FastAPI Asynchronous Model Endpoints',
    'Docker Containerization & Deployment'
  ],
  tech: [
    { label: 'FastAPI', icon: '/assets/icons/tech/python.svg' },
    { label: 'Docker', icon: '/assets/icons/tech/docker.svg' },
    { label: 'Git / GitHub', icon: '/assets/icons/tech/git.svg' }
  ],
  chromeTitle: `Month ${month} Output: FastAPI Swagger Docs & Docker Inference`,
  statusPill: 'Production Ready',
  statusColor: 'green',
  image: '/assets/images/curriculum/stage5-aiml-genai-rag.jpg',
  imageAlt: 'GenAI RAG Pipeline and FastAPI Production Serving Dashboard'
});

const AIML_CAPSTONE_MLOPS = {
  month: 6,
  scope: '6-Month Track Capstone',
  scopeTone: 'peak',
  title: 'AI Agents, MLOps Capstone & Career Prep',
  kicker: 'MONTH 6 — END-TO-END AI DEPLOYMENT & INTERVIEW PREP',
  description:
    'Combine predictive ML, computer vision, and RAG/LLM pipelines into a deployed portfolio capstone with monitoring, GitHub documentation, and ML interview preparation.',
  skills: [
    'Multi-Step AI Workflows',
    'Model Evaluation & Drift Checks',
    'End-to-End Deployed Capstone',
    'Portfolio & ML Interview Prep'
  ],
  tech: [
    { label: 'GenAI / LLMs', icon: '/assets/icons/tech/openai.svg' },
    { label: 'Docker', icon: '/assets/icons/tech/docker.svg' },
    { label: 'Git / GitHub', icon: '/assets/icons/tech/git.svg' }
  ],
  chromeTitle: 'Month 6 Output: Production AI Capstone & Portfolio Review',
  statusPill: 'Live Capstone',
  statusColor: 'orange',
  image: '/assets/images/curriculum/stage6-aiml-mlops-capstone.jpg',
  imageAlt: 'Month 6 AI Agents and MLOps Production Monitoring Dashboard'
};

const AIML_TRACKS = [
  {
    id: 4,
    label: '4-Month Track',
    sub: 'ML Core + GenAI APIs',
    summary:
      'Months 1–3 shared math, EDA, and ML core finished with GenAI, RAG, and FastAPI model serving.',
    months: [...AIML_SHARED, AIML_GENAI_SERVING(4, '4-Month Track Finale')]
  },
  {
    id: 5,
    label: '5-Month Track',
    sub: 'ML + Deep Learning & Vision',
    summary:
      'Adds PyTorch & TensorFlow neural networks plus OpenCV computer vision before GenAI production serving.',
    months: [
      ...AIML_SHARED,
      AIML_DEEP_LEARNING,
      AIML_GENAI_SERVING(5, '5-Month Track Finale')
    ]
  },
  {
    id: 6,
    label: '6-Month Track',
    sub: 'Complete AI + MLOps Capstone',
    badge: 'Complete AI Track',
    summary:
      'Our flagship path: math & ML core, PyTorch/OpenCV deep learning, GenAI/RAG serving, and a deployed MLOps capstone.',
    months: [
      ...AIML_SHARED,
      AIML_DEEP_LEARNING,
      AIML_GENAI_SERVING(5, '6-Month Track', 'cloud'),
      AIML_CAPSTONE_MLOPS
    ]
  }
];

export default function AimlCurriculum() {
  return (
    <MonthCurriculumSection
      sectionIdPrefix="aiml"
      subtitle="Months 1–3 are shared across all three tracks. Choose the 4-, 5-, or 6-month track to explore each month's skills, tools, and capstone."
      tracks={AIML_TRACKS}
      defaultTrackId={6}
      endRoleLabel="AI & MACHINE LEARNING ROLES"
      milestoneTitle="Not Sure Between 4, 5, or 6 Months?"
      milestoneDesc="Schedule a personalized counselling session at our M.P. Nagar campus. We'll map your mathematics and coding background directly to the ideal AI & ML track."
    />
  );
}
