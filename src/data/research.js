// Both undergraduate theses are ongoing and given equal "Featured Research"
// treatment — neither is primary/secondary.
export const theses = [
  {
    id: 'mcpc-leakage-audit',
    status: 'Ongoing Undergraduate Thesis',
    category: 'Machine Learning Research / Dataset Leakage / Model Evaluation',
    title: 'MCPC — Leakage Audit: Do 99% Accuracies Survive Stricter Splits?',
    subtitle: 'Do 99% Accuracies Survive Stricter Splits?',
    overview:
      'This research investigates whether extremely high Machine Learning accuracy scores, such as 99%, remain reliable when models are evaluated using stricter and more realistic data-splitting strategies. The central objective is to audit potential data leakage and evaluate whether random train-test splitting produces overly optimistic performance estimates.',
    mainQuestion:
      'Do reported 99% Machine Learning accuracies survive stricter and more realistic data-splitting strategies?',
    goal:
      'Determine whether exceptionally high model performance reflects genuine generalization or potential data leakage and evaluation bias.',
    focus: [
      'Data Leakage Detection',
      'Dataset Duplicate Analysis',
      'Train-Test Contamination',
      'Random vs Group-Based Splitting',
      'Subject-Based Splitting',
      'Time-Based Splitting, where applicable',
      'Model Generalization',
      'Reliable Model Evaluation',
      'Accuracy Reliability',
    ],
    comparisons: [
      'Random Train-Test Split',
      'Group-Based Split',
      'Subject-Based Split',
      'Time-Based Split (if supported by the dataset)',
    ],
    metrics: ['Accuracy', 'Precision', 'Recall', 'F1-score', 'Confusion Matrix'],
    tags: ['Machine Learning', 'Data Leakage', 'Model Evaluation', 'Generalization', 'Research'],
  },
  {
    id: 'devops-adoption',
    status: 'Ongoing Undergraduate Thesis',
    category: 'Software Engineering Education / Technology Adoption / Explainable Machine Learning',
    title:
      'Factors Influencing DevOps Adoption Intention among Undergraduate Software Engineering Students in Bangladesh: An Explainable Machine Learning Approach',
    subtitle: 'Why do Software Engineering students adopt — or resist — DevOps?',
    overview:
      'This research investigates the factors that influence DevOps adoption intention among undergraduate Software Engineering students in Bangladesh, using primary survey data collection and an explainable machine learning approach so the predictions stay interpretable rather than a black box.',
    mainQuestion:
      'What factors most strongly influence Software Engineering students\u2019 intention to adopt DevOps practices?',
    goal:
      'Identify and explain the technology acceptance factors that drive or hinder DevOps adoption intention among Software Engineering students, using explainable ML to keep the findings interpretable.',
    focus: [
      'DevOps Adoption Intention',
      'Software Engineering Education',
      'Technology Acceptance Factors',
      'Primary Survey Data Collection',
      'Machine Learning-Based Prediction',
      'Explainable Artificial Intelligence (XAI)',
    ],
    tags: ['Machine Learning', 'Explainable AI', 'Software Engineering Education', 'Technology Adoption', 'Research'],
  },
]

export const researchInterests = [
  'Machine Learning',
  'Deep Learning',
  'Data Leakage & Model Evaluation',
  'Explainable AI',
  'Data Science',
  'Software Engineering',
]

export const codingPlatforms = [
  {
    name: 'Codeforces',
    handle: 'Mahmud_Un_Nabi',
    url: 'https://codeforces.com/profile/Mahmud_Un_Nabi',
  },
  {
    name: 'LeetCode',
    handle: 'Mahmud_Un_Nabi',
    url: 'https://leetcode.com/u/Mahmud_Un_Nabi/',
  },
  {
    name: 'GitHub',
    handle: 'Mahmud394',
    url: 'https://github.com/Mahmud394',
  },
]

export const repositories = [
  { name: 'phitron', url: 'https://github.com/Mahmud394/phitron' },
  {
    name: 'cp-practice-Basic-Code-',
    url: 'https://github.com/Mahmud394/cp-practice-Basic-Code-',
  },
  { name: 'SQL-MySQL', url: 'https://github.com/Mahmud394/SQL-MySQL' },
  { name: 'oop-java', url: 'https://github.com/Mahmud394/oop-java' },
  { name: 'oop-python', url: 'https://github.com/Mahmud394/oop-python' },
  { name: 'JavaScript', url: 'https://github.com/Mahmud394/JavaScript' },
]
