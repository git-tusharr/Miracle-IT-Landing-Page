'use client';

import CourseHeroSection from '@/components/courses/CourseHeroSection';

const AIML_STATS = [
  { value: '4 - 6', accent: 'Mo', spaceBeforeAccent: true, label: 'Verified Duration' },
  { value: '100', accent: '%', label: 'Lab Practice' },
  { value: '5', accent: '+', label: 'Production ML Models' },
  { value: '1 : 1', label: 'Daily Mentorship' }
];

const AIML_CARDS = [
  {
    tech: 'numpy',
    themeClass: 'card-theme-numpy',
    ariaLabel: 'NumPy Card',
    dotAriaLabel: 'Spotlight NumPy',
    pill: 'PYTHON & NUMPY',
    icon: '/assets/icons/tech/numpy.svg',
    iconAlt: 'NumPy Logo',
    title: 'Python & NumPy',
    role: 'Vectorized Math',
    frameworks: 'Linear Algebra • Arrays • Matrices'
  },
  {
    tech: 'scikit',
    themeClass: 'card-theme-scikit',
    ariaLabel: 'Scikit-Learn Card',
    dotAriaLabel: 'Spotlight Scikit-Learn',
    pill: 'SCIKIT-LEARN',
    icon: '/assets/icons/tech/scikit-learn.svg',
    iconAlt: 'Scikit-Learn Logo',
    title: 'Scikit-Learn',
    role: 'Machine Learning',
    frameworks: 'Regression • SVM • XGBoost Ensembles'
  },
  {
    tech: 'pytorch',
    themeClass: 'card-theme-pytorch',
    ariaLabel: 'PyTorch Card',
    dotAriaLabel: 'Spotlight PyTorch',
    pill: 'PYTORCH',
    icon: '/assets/icons/tech/pytorch.svg',
    iconAlt: 'PyTorch Logo',
    title: 'PyTorch',
    role: 'Deep Learning & Tensors',
    frameworks: 'Autograd • Neural Nets • Backprop'
  },
  {
    tech: 'tensorflow',
    themeClass: 'card-theme-tensorflow',
    ariaLabel: 'TensorFlow Card',
    dotAriaLabel: 'Spotlight TensorFlow',
    pill: 'TENSORFLOW',
    icon: '/assets/icons/tech/tensorflow.svg',
    iconAlt: 'TensorFlow Logo',
    title: 'TensorFlow',
    role: 'Deep Model Architecture',
    frameworks: 'Keras • Convolutions • Checkpoints'
  },
  {
    tech: 'opencv',
    themeClass: 'card-theme-opencv',
    ariaLabel: 'OpenCV & GenAI Card',
    dotAriaLabel: 'Spotlight OpenCV and GenAI',
    pill: 'OPENCV & GENAI',
    icon: '/assets/icons/tech/opencv.svg',
    iconAlt: 'OpenCV Logo',
    title: 'Vision & GenAI',
    role: 'Vision & LLM Endpoints',
    frameworks: 'Object Detection • FastAPI • LLM APIs'
  }
];

export default function AimlHero() {
  return (
    <CourseHeroSection
      tag="ARTIFICIAL INTELLIGENCE & MACHINE LEARNING"
      titleLead="AI & Machine Learning"
      titleHighlight="Course in Central India"
      subtitle="Build, Train & Deploy Intelligent AI Systems"
      description="Master vectorized Python programming, supervised and unsupervised machine learning with Scikit-Learn, deep neural networks with PyTorch and TensorFlow, computer vision with OpenCV, and GenAI LLM APIs with production FastAPI endpoints."
      stats={AIML_STATS}
      stageAriaLabel="Interactive AI and ML Technology Stacks"
      stageBadge="5 Industry-Standard AI / ML Stacks"
      cards={AIML_CARDS}
    />
  );
}
