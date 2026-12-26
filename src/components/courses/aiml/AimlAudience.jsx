import CourseAudienceSection from '@/components/courses/CourseAudienceSection';

const AIML_PROFILES = [
  {
    icon: 'graduation',
    badge: 'College Students',
    title: 'CS / IT / BCA Students',
    description:
      'Overcome theoretical engineering syllabus. Train actual neural networks and build production-ready ML models on high-performance workstation GPUs.',
    perks: [
      'Minor & Major Project Support',
      'Flexible Morning & Evening Batches',
      'Kaggle & Colab Model Training'
    ]
  },
  {
    icon: 'code',
    badge: 'Dev Career Shift',
    title: 'Software Developers',
    description:
      'Supercharge your backend engineering experience with AI model pipelines, PyTorch inference servers, and scalable FastAPI microservices.',
    perks: [
      'Production FastAPI Microservices',
      'Docker ML Model Containerization',
      'Real-Time Model Inference APIs'
    ]
  },
  {
    icon: 'briefcase',
    badge: 'Job Seekers',
    title: 'Fresh Tech Graduates',
    description:
      'Graduated recently and want high-growth AI roles? Build a verifiable GitHub portfolio of predictive algorithms and computer vision systems.',
    perks: [
      'Technical Mock Interview Desk',
      '5+ Production AI/ML Capstones',
      'Resume & GitHub Profile Reviews'
    ]
  },
  {
    icon: 'chart',
    badge: 'Analytics Upgrade',
    title: 'Data Analysts & BI',
    description:
      'Upgrade from retrospective charts to predictive intelligence. Learn gradient boosting, neural networks, and automated machine learning workflows.',
    perks: [
      'Predictive Modeling Workflows',
      'Scikit-Learn Feature Selection',
      'Time-Series Forecasting'
    ]
  },
  {
    icon: 'info',
    badge: 'GenAI Builder',
    title: 'GenAI & Tech Enthusiasts',
    description:
      'Move beyond casual prompt engineering. Learn how LLMs work internally, implement vector embeddings, build RAG pipelines, and integrate OpenAI APIs.',
    perks: [
      'RAG Vector Databases',
      'Computer Vision with OpenCV',
      '1:1 In-Person Senior Mentorship'
    ]
  }
];

export default function AimlAudience() {
  return (
    <CourseAudienceSection
      subtitle="Explore the right learning path based on your current background and machine learning career goals."
      profiles={AIML_PROFILES}
    />
  );
}
