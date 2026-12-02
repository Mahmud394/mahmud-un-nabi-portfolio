// IMPORTANT: Only include githubUrl / demoUrl when a real, confirmed link exists.
// Leave them undefined rather than inventing a URL — the UI will show a
// disabled/placeholder state instead of a fake button.
//
// `category` drives the Projects section filter tabs:
//   'software' -> Software Development (Full Stack & Application Development)
//   'ml'       -> Machine Learning / Deep Learning
//   'research' -> Research

export const categories = [
  { id: 'software', label: 'Software Development', sub: 'Full Stack & Application Development' },
  { id: 'ml', label: 'Machine Learning / Deep Learning', sub: 'Data Analysis, Neural Networks & Model Evaluation' },
  { id: 'research', label: 'Research', sub: 'Academic Research & Scientific Investigation' },
]

export const projects = [
  {
    id: 'estatehub',
    category: 'software',
    title: 'EstateHub — Smart Real Estate Marketplace',
    description:
      'An AI-powered real estate marketplace designed to connect property buyers and renters with brokers. Users can explore properties based on location, price, size, and property type.',
    features: [
      'Client, Broker, and Admin roles',
      'Property listing management',
      'Property search and filtering',
      'Favorites and reviews',
      'Messaging and notifications',
      'EstateAI — a natural-language assistant that recommends matching properties',
    ],
    tech: ['React.js', 'Node.js', 'Express.js', 'MySQL'],
    tag: 'Major Academic Project',
    githubUrl: 'https://github.com/Mahmud394/Estatehub',
    demoUrl: "https://estatehub-estatehub-delta.vercel.app/",
  },
  {
    id: 'event-management-system',
    category: 'software',
    title: 'Event Management System',
    description:
      'A web-based event management application that allows users to manage events through a structured interface.',
    features: [],
    tech: ['Python', 'Django', 'Tailwind CSS'],
    tag: 'Academic Project',
    githubUrl: 'https://github.com/Mahmud394/Event-Management-System',
    demoUrl: undefined,
  },
  {
    id: 'meducare',
    category: 'software',
    title: 'Meducare',
    description:
      'A healthcare and medicine education-related academic project focused on organizing information and designing a structured database system.',
    features: [],
    tech: ['PHP', 'MySQL'],
    tag: 'Academic Project',
    githubUrl: 'https://github.com/Mahmud394/Meducare',
    demoUrl: undefined,
  },
  {
    id: 'volunteerhub',
    category: 'software',
    title: 'VolunteerHub',
    description:
      'A volunteer management platform connecting volunteers and NGOs with an organized system for volunteer-related activities.',
    features: [
      'Volunteer management',
      'NGO management',
      'Admin management',
      'Structured project workflow',
    ],
    tech: ['Web Application'],
    tag: 'Academic Project',
    githubUrl: 'https://github.com/Mahmud394/VolunteerHub-Dynamic-Volunteer-Engagement-Portal',
    demoUrl: 'https://mahmud394.github.io/VolunteerHub-Dynamic-Volunteer-Engagement-Portal/',
  },
  {
    id: 'tic-tac-toe-ai',
    category: 'ml',
    title: 'Tic-Tac-Toe AI',
    description:
      'A game-playing AI project implementing the Minimax algorithm to make intelligent decisions.',
    features: [],
    tech: ['Artificial Intelligence', 'Algorithms'],
    tag: 'AI / Algorithms',
    githubUrl: 'https://github.com/Mahmud394/tic-tac-toe-game',
    demoUrl: 'https://mahmud394.github.io/tic-tac-toe-game/',
  },

  // --- Machine Learning / Deep Learning ---
  {
    id: 'student-stress-factors',
    category: 'ml',
    title: 'Student Stress Factors Analysis & Prediction',
    description:
      'A machine learning project focused on analyzing and predicting student stress using the Student Stress Factors dataset.',
    features: [
      'Real-world problem analysis and dataset exploration',
      'Exploratory Data Analysis (EDA), numerical analysis, and data visualization',
      'Data preprocessing, feature selection, and feature engineering',
      'Machine learning model development, evaluation, and comparison',
    ],
    tech: ['Python', 'Pandas', 'NumPy', 'Matplotlib', 'Seaborn', 'Scikit-learn'],
    tag: 'Machine Learning',
    githubUrl: 'https://github.com/Mahmud394/ML-project-student-stress-prediction',
    demoUrl: undefined,
  },
  {
    id: 'overfitting-regularization',
    category: 'ml',
    title: 'Investigating Overfitting and Regularization',
    description:
      'A deep learning project that investigates how increasing neural network complexity affects training and validation performance, using a small, noisy synthetic dataset. Central question: why doesn\u2019t minimizing training loss necessarily lead to better generalization?',
    features: [
      'Baseline neural network vs. L2-regularized network vs. early-stopped network',
      'Model complexity comparison across training and validation loss',
      'Learning curve analysis and prediction comparison',
      'Generalization performance evaluation',
    ],
    tech: ['Python', 'NumPy', 'Pandas', 'Matplotlib', 'TensorFlow / Keras'],
    tag: 'Deep Learning / Neural Networks',
    githubUrl: 'https://github.com/Mahmud394/DL-project-Overfitting-and-Regularization',
    demoUrl: undefined,
  },
  {
    id: 'maternal-risk-prediction',
    category: 'ml',
    title: 'Maternal Risk Prediction Using Machine Learning & Deep Learning',
    description:
      'An experimental maternal health risk prediction study on Bangladesh-related health records, comparing classical machine learning models against several recurrent deep learning architectures across three risk classes.',
    stats: [
      '6,058 records after preprocessing',
      '8 clinical features',
      '3 risk classes — High, Medium, Low',
      '80/20 train-test split',
    ],
    features: [
      'Models explored: XGBoost, Random Forest, Simple RNN, LSTM, BiLSTM, GRU, and LSTM with Attention',
      'Data preprocessing, feature analysis, and cross-validation',
      'Evaluated with accuracy, precision, recall, and F1-score',
      'SHAP explainability for model interpretation',
    ],
    note: 'The RNN-based experiments used artificially constructed sequences rather than genuine longitudinal time-series patient monitoring.',
    tech: ['Python', 'Scikit-learn', 'XGBoost', 'TensorFlow / Keras', 'SHAP'],
    tag: 'Machine Learning / Deep Learning Research',
    githubUrl: undefined,
    demoUrl: undefined,
  },

  // --- Research ---
  {
    id: 'mcpc-leakage-audit',
    category: 'research',
    title: 'MCPC — Leakage Audit: Do 99% Accuracies Survive Stricter Splits?',
    description:
      'An ongoing undergraduate research project investigating whether exceptionally high machine learning accuracy scores remain reliable under stricter, more realistic data-splitting strategies, with a focus on identifying potential data leakage and evaluating genuine model generalization.',
    features: [
      'Comparing random, group-based, subject-based, and (where supported) time-based splits',
      'Auditing datasets for duplicates and train-test contamination',
      'Evaluated with accuracy, precision, recall, F1-score, and confusion matrices',
    ],
    tech: ['Machine Learning', 'Data Leakage Analysis', 'Model Evaluation'],
    tag: 'Ongoing Undergraduate Thesis',
    githubUrl: undefined,
    demoUrl: undefined,
  },
  {
    id: 'devops-adoption-thesis',
    category: 'research',
    title:
      'Factors Influencing DevOps Adoption Intention among Undergraduate Software Engineering Students in Bangladesh',
    description:
      'An ongoing undergraduate research project investigating the factors that influence DevOps adoption intention among Software Engineering students, using primary survey data and an explainable machine learning approach.',
    features: [
      'Primary survey data collection on DevOps adoption intention',
      'Technology acceptance factors within a Software Engineering education context',
      'Machine learning-based prediction combined with Explainable AI (XAI) techniques',
    ],
    tech: ['Machine Learning', 'Explainable AI', 'Survey Research'],
    tag: 'Ongoing Undergraduate Thesis',
    githubUrl: undefined,
    demoUrl: undefined,
  },
]
