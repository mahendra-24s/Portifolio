import type { SkillItem } from '../types';

export const skillsCategories = [
  'All',
  'Computer Vision & AI',
  'Programming & Data',
  'Software Engineering',
  'Electronics & Hardware'
] as const;

export const skillsData: SkillItem[] = [
  // Computer Vision & AI
  {
    name: 'Image & Video Analysis',
    category: 'Computer Vision & AI',
    level: 'Core Discipline',
    description: 'Working with visual datasets, image classification, spatial transformations, visual inspection, and object tracking fundamentals.',
    relatedTech: ['Image Classification', 'Visual Inspection', 'Object Detection', 'Object Tracking', 'Video Streams'],
    icon: 'Eye'
  },
  {
    name: 'CNN Architectures & Attention',
    category: 'Computer Vision & AI',
    level: 'Applied Deep Learning',
    description: 'Fine-tuning deep convolutional models (EfficientNet-B0, ResNet-18/50) with integrated channel-attention mechanisms for complex visual tasks.',
    relatedTech: ['EfficientNet-B0', 'ResNet-50', 'Channel Attention', 'Feature Maps', 'Convolutional Layers'],
    icon: 'BrainCircuit'
  },
  {
    name: 'Model Evaluation & Metrics',
    category: 'Computer Vision & AI',
    level: 'Scientific Rigor',
    description: 'Comprehensive model validation assessing Accuracy, Precision, Recall, F1-Score, and multi-class Confusion Matrix distributions.',
    relatedTech: ['Confusion Matrix', 'F1-Score', 'Precision / Recall', 'Validation Curves', 'ROC-AUC'],
    icon: 'Binary'
  },
  {
    name: 'Image Preprocessing & Augmentation',
    category: 'Computer Vision & AI',
    level: 'Data Operations',
    description: 'Techniques for visual normalization, affine transformations, color jittering, and data balancing to bolster generalizability across large datasets.',
    relatedTech: ['Data Augmentation', 'Normalization', 'Affine Transforms', 'HAM10000', 'Noise Reduction'],
    icon: 'Sparkles'
  },

  // Programming & Data
  {
    name: 'Python',
    category: 'Programming & Data',
    level: 'Primary Language',
    description: 'Scientific computing, algorithmic data analysis, quantitative backtesting, machine learning scripts, and RESTful service backends.',
    relatedTech: ['NumPy', 'Pandas', 'Matplotlib', 'pandas-ta', 'PyTorch'],
    icon: 'Terminal'
  },
  {
    name: 'Pandas & NumPy',
    category: 'Programming & Data',
    level: 'Data Wrangling',
    description: 'High-performance vector operations, tabular data manipulation, time-series financial calculations, and data pipeline cleaning.',
    relatedTech: ['DataFrames', 'Vectorization', 'Time-Series', 'Aggregations', 'Data Quality'],
    icon: 'Database'
  },
  {
    name: 'SQL & Database Design',
    category: 'Programming & Data',
    level: 'Relational Modeling',
    description: 'Writing complex relational SQL queries, table normalization, indexing, Row Level Security policies, and integrity constraints.',
    relatedTech: ['PostgreSQL', 'Supabase SQL', 'Indexes', 'Foreign Keys', 'Joins'],
    icon: 'Layers'
  },
  {
    name: 'MATLAB',
    category: 'Programming & Data',
    level: 'Engineering Analysis',
    description: 'Developing custom graphical user interfaces (GUI), numerical simulation, signal processing algorithms, and interactive classification tools.',
    relatedTech: ['MATLAB App Designer', 'Signal Toolboxes', 'Matrix Computation', 'GUI Design'],
    icon: 'FileCode2'
  },

  // Software Engineering
  {
    name: 'Flutter & Dart',
    category: 'Software Engineering',
    level: 'Cross-Platform Mobile',
    description: 'Developing polished mobile apps (iOS & Android) with responsive layouts, offline caching, and real-time backend integrations (TestLync).',
    relatedTech: ['Dart', 'Cross-Platform', 'State Management', 'Mobile UI', 'Push Notifications'],
    icon: 'Smartphone'
  },
  {
    name: 'React & TypeScript',
    category: 'Software Engineering',
    level: 'Modern Web Apps',
    description: 'Building type-safe, interactive single-page web applications with React 19/18, Tailwind CSS, custom hooks, and state management (ParkMySlot).',
    relatedTech: ['TypeScript', 'Vite', 'Tailwind CSS', 'Component Architecture', 'DOM / Canvas'],
    icon: 'Atom'
  },
  {
    name: 'Node.js & REST APIs',
    category: 'Software Engineering',
    level: 'Backend Development',
    description: 'Architecting RESTful HTTP services, JWT authentication, role-based access control (RBAC), and transactional webhook handlers.',
    relatedTech: ['Express.js', 'JWT Auth', 'REST Design', 'Middleware', 'CRUD Workflows'],
    icon: 'Server'
  },
  {
    name: 'Supabase & PostgreSQL',
    category: 'Software Engineering',
    level: 'Backend-as-a-Service',
    description: 'Implementing cloud databases, real-time table subscriptions, authentication triggers, and Row Level Security for production apps.',
    relatedTech: ['PostgreSQL', 'Row Level Security', 'Edge Functions', 'Realtime Channels', 'Storage'],
    icon: 'Database'
  },
  {
    name: 'Git & GitHub',
    category: 'Software Engineering',
    level: 'Collaboration & Versioning',
    description: 'Git branch workflows, semantic commit histories, pull requests, issue tracking, and repository maintenance.',
    relatedTech: ['Git CLI', 'GitHub', 'Pull Requests', 'Version Tagging', 'Code Reviews'],
    icon: 'GitBranch'
  },

  // Electronics & Hardware
  {
    name: 'VLSI Concepts & Workflows',
    category: 'Electronics & Hardware',
    level: 'Internship Exposure',
    description: 'Completed a 45-day VLSI internship program at Teckybot focusing on technical workflows, semiconductor concepts, and engineering processes.',
    relatedTech: ['Teckybot Internship', 'Digital Systems', 'Silicon Concepts', 'IC Workflows'],
    icon: 'Cpu'
  },
  {
    name: 'Electronics & Communication',
    category: 'Electronics & Hardware',
    level: 'Degree Core (CGPA 9.14)',
    description: 'Deep mathematical foundations in signal processing, analog/digital communications, microprocessor architectures, and system analysis.',
    relatedTech: ['Raghu Engineering College', 'Digital Signal Processing', 'Microprocessors', 'Circuit Analysis'],
    icon: 'CircuitBoard'
  }
];
