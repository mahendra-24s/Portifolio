import type { Project } from '../types';

export const projectsData: Project[] = [
  {
    id: 'testlync',
    number: '01',
    title: 'TestLync',
    tagline: 'Diagnostic Healthcare Platform & Digital Fleet Logistics',
    description:
      'A comprehensive cross-platform healthcare ecosystem for diagnostic medical test booking, automated phlebotomist home sample collection, patient appointment management, and real-time digital report delivery.',
    category: 'Mobile & HealthTech',
    isFlagship: true,
    accentColor: '#38bdf8', // Medical Sky Cyan
    technologies: [
      'Flutter',
      'Supabase',
      'PostgreSQL',
      'SQL',
      'Dart',
      'REST APIs',
      'Row Level Security',
      'Push Notifications'
    ],
    features: [
      'Streamlined patient booking flow with diagnostic center catalog and schedule management',
      'Field phlebotomist route dispatch and temperature-tracked home sample intake verification',
      'Cryptographically signed digital pathology report delivery with instant push notifications',
      'Role-based access control (RBAC) and Row Level Security protecting sensitive clinical patient data',
      'Automated diagnostic laboratory specimen intake, barcode tagging, and status reconciliation'
    ],
    architecture: {
      frontend: 'Flutter cross-platform client (iOS & Android) with clean state architecture and offline cache',
      backend: 'Supabase Edge Functions, automated database triggers, and authenticated REST endpoints',
      databaseOrModel: 'PostgreSQL with relational schema normalization and strict Row Level Security (RLS)',
      deploymentOrApi: 'Realtime WebSocket database listeners and transactional notification dispatch'
    },
    metrics: [
      { label: 'Booking Time', value: '< 45s' },
      { label: 'Delivery', value: 'Instant' },
      { label: 'Core Workflows', value: '5 Modules' },
      { label: 'Status', value: 'In Development' }
    ],
    highlight: 'Production-oriented cross-platform architecture connecting diagnostic centers, patients, and field technicians with zero friction.',
    githubUrl: 'https://github.com/mahendra-24s/TestLync',
    liveUrl: 'https://testlync.vercel.app'
  },
  {
    id: 'tesla-bev-hazard',
    number: '02',
    title: 'Tesla-BEV-Hazard-Perception',
    tagline: "Multi-Camera Open-Set Road Hazard & 3D Bird's-Eye-View Perception Pipeline",
    description:
      'A real-time, camera-only 3D spatial perception pipeline built to detect long-tail road hazards (fallen cargo, traffic cones, construction barriers, road debris) across 6 synchronized surround cameras, project detections onto a metric Bird\'s-Eye-View (BEV) ground plane, track 3D velocity vectors, and execute in C++17 + NVIDIA TensorRT 11.5.',
    category: 'AI & Computer Vision',
    isFlagship: true,
    accentColor: '#06b6d4', // Cyan 3D Lidar/BEV Accent
    technologies: [
      'C++17',
      'NVIDIA TensorRT 11.5',
      'RF-DETR',
      'CUDA (enqueueV3)',
      'ONNX',
      'nuScenes',
      'CODA Dataset',
      'PyTorch (bfloat16)'
    ],
    features: [
      'Corner-Case 2D Hazard Detection (RF-DETR on CODA): Fine-tuned for 25 epochs on 29 hazard classes using mixed-precision (bfloat16) training',
      'Multi-Camera 3D Ground-Plane Projection (nuScenes): Back-projects bottom-center contact pixels (u, v) through intrinsic matrix K and extrinsic [R|t] onto ground plane (Z = 0)',
      '3D Metric Velocity Tracking: Associates detections across frames in BEV space to compute smoothed velocity vectors (vx, vy) separating static hazards from moving traffic',
      'Hardware Acceleration: Exported to ONNX and compiled into a native C++17 TensorRT 11.5 engine on a non-default CUDA stream (enqueueV3) achieving 4.5x speedup over PyTorch FP32'
    ],
    architecture: {
      frontend: 'Split-screen BEV radar & 3D bounding-box telemetry overlay',
      backend: 'C++17 + NVIDIA TensorRT 11.5 asynchronous inference pipeline (enqueueV3)',
      databaseOrModel: 'RF-DETR (29 CODA hazard classes, 58.55% mAP@50) + nuScenes calibration matrices',
      deploymentOrApi: 'ONNX to TensorRT engine benchmarked on NVIDIA RTX 5050 8GB (50.43 FPS single-cam)'
    },
    metrics: [
      { label: 'Mean Latency', value: '19.83 ms' },
      { label: 'Single-Cam FPS', value: '50.43 FPS' },
      { label: '6-Cam Surround', value: '~118.98 ms' },
      { label: 'Speedup vs FP32', value: '4.5x' }
    ],
    highlight: 'Production-grade C++17 & TensorRT spatial perception achieving 4.5x acceleration over PyTorch eager mode across 6 surround cameras.',
    githubUrl: 'https://github.com/mahendra-24s/Tesla-BEV-Hazard-Perception',
    liveUrl: 'https://github.com/mahendra-24s/Tesla-BEV-Hazard-Perception'
  },
  {
    id: 'skin-cancer-cnn',
    number: '03',
    title: 'Skin Cancer Diagnostic CNN',
    tagline: 'Channel-Attention Deep Learning Classifier (89% Accuracy)',
    description:
      'An automated dermoscopic skin lesion classification system trained on the HAM10000 dataset (10,015 images across 7 lesion classes). Integrates a custom channel-attention mechanism into EfficientNet-B0 to emphasize critical visual features and achieve approximately 89% validation accuracy.',
    category: 'AI & Computer Vision',
    accentColor: '#818cf8', // Electric Indigo
    technologies: [
      'Python',
      'CNN Architectures',
      'EfficientNet-B0',
      'ResNet-18 / ResNet-50',
      'MATLAB GUI',
      'Transfer Learning',
      'Data Augmentation',
      'Channel Attention'
    ],
    features: [
      'End-to-end dataset preprocessing, normalization, and data augmentation across 10,015 dermoscopic samples',
      'Comparative benchmarking across ResNet-18, ResNet-50, and EfficientNet-B0 with transfer learning',
      'Integrated channel-attention mechanism to amplify salient lesion boundaries and micro-pigment cues',
      'Rigorous evaluation metrics: accuracy, precision, recall, F1-score, and multi-class confusion matrix',
      'Interactive MATLAB GUI supporting instant image upload, lesion classification, and prediction confidence visualization'
    ],
    architecture: {
      frontend: 'Interactive MATLAB Graphical User Interface (GUI) for clinicians and researchers',
      backend: 'Python PyTorch/TensorFlow training and feature-extraction pipeline',
      databaseOrModel: 'Attention-enhanced EfficientNet-B0 fine-tuned on HAM10000 (10,015 images, 7 classes)',
      deploymentOrApi: 'Quantized inference pipeline generating prediction-confidence distributions'
    },
    metrics: [
      { label: 'Validation Accuracy', value: '~89%' },
      { label: 'HAM10000 Dataset', value: '10,015 Imgs' },
      { label: 'Lesion Classes', value: '7 Types' },
      { label: 'Core Architecture', value: 'EfficientNet-B0' }
    ],
    highlight: 'Academic excellence combining rigorous mathematical model evaluation with clinical image analysis.',
    githubUrl: 'https://github.com/mahendra-24s/Skin-Cancer-Classification',
    liveUrl: 'https://github.com/mahendra-24s/Skin-Cancer-Classification'
  },
  {
    id: 'algorithmic-options-trading',
    number: '04',
    title: 'Algorithmic Options Trading Engine',
    tagline: 'Automated Multi-Timeframe NIFTY Options Execution System',
    description:
      'A professional Python-based algorithmic trading bot for Groww with Paper Trading, Live Trading, Risk Management, Telegram Alerts, VWAP + RSI Strategy, and Dynamic Trailing Stop Loss.',
    category: 'Algorithmic Systems',
    accentColor: '#10b981', // Emerald
    technologies: [
      'Python',
      'Groww API',
      'VWAP + RSI Strategy',
      'Dynamic Trailing Stop Loss',
      'Pandas',
      'pandas-ta',
      'Telegram Alerts',
      'Risk Management'
    ],
    features: [
      'Multi-timeframe technical indicator calculations (VWAP, RSI, ATR, Supertrend) using pandas-ta',
      'Dynamic volatility-adjusted stop-loss and trailing-stop algorithms governed by real-time India VIX',
      'Paper trading simulation engine and live execution broker connector via Groww API',
      'Real-time P&L tracking, transaction-cost slippage analysis, and structured SQLite/CSV trade audit logging',
      'Instant mobile Telegram notifications for order fills, risk alarms, and end-of-day summary reports'
    ],
    architecture: {
      frontend: 'Real-time Telegram bot webhook alerts and terminal monitoring dashboard',
      backend: 'Python event-driven order execution loop with multi-threading and API rate limiters',
      databaseOrModel: 'Pandas time-series dataframes and structured trade performance audit logs',
      deploymentOrApi: 'Groww Broker API connector with automated authentication and token renewal'
    },
    metrics: [
      { label: 'Execution Mode', value: 'Paper & Live' },
      { label: 'Strategy', value: 'VWAP + RSI' },
      { label: 'Risk Controls', value: 'Dynamic TSL' },
      { label: 'Alerting', value: 'Telegram Alerts' }
    ],
    highlight: 'Demonstrates quantitative engineering, risk-managed algorithmic architecture, and data pipelines.',
    githubUrl: 'https://github.com/mahendra-24s/Autonomus-Algorithmic-Trading',
    liveUrl: 'https://github.com/mahendra-24s/Autonomus-Algorithmic-Trading'
  },
  {
    id: 'm-use',
    number: '05',
    title: 'm-Use',
    tagline: 'Low-Power Bluetooth HID Wireless Mouse & Trackpad for Android',
    description:
      'A low-power, high-precision Bluetooth HID wireless mouse and trackpad app for Android that connects directly to Windows, macOS, Linux, ChromeOS, and iPadOS devices over the native Android Bluetooth HID Device Profile — zero companion desktop software or drivers required.',
    category: 'Mobile & Systems',
    accentColor: '#a855f7', // Obsidian Violet Accent
    technologies: [
      'Kotlin',
      'Android Bluetooth HID',
      'Jetpack Compose',
      'Obsidian OLED UI',
      'Adaptive Layout',
      'GitHub Actions CI',
      'Gradle'
    ],
    features: [
      'Event-Driven Low-Power HID Engine: Coalesces pointer motion into configurable polling profiles (Ultra Eco 45 Hz, Balanced 62 Hz, Pro Burst 125 Hz) and drops to 0 packets/sec at rest',
      'Sub-Pixel Precision Tracking: Preserves fractional movement residuals, suppresses capacitive finger-lift jitter, and supports Linear, Precision S, and Adaptive Flick velocity curves',
      'Multi-Touch Trackpad & Controls: 1/2/3-finger tap gestures, 2-finger scroll, vertical edge scroll rail (left-handed swap), Drag Lock, Back/Forward, and Sniper Mode (0.35x DPI)',
      'Zero-Driver Pairing & Adaptive UI: Least-privilege Bluetooth permissions (neverForLocation on Android 12+) with automatic Navigation Bar / Navigation Rail switching'
    ],
    architecture: {
      frontend: 'Obsidian OLED Jetpack Compose UI with auto-dim sleep and adaptive phone/tablet navigation',
      backend: 'Event-driven Android BluetoothHidDevice profile service with sub-pixel residual accumulator',
      databaseOrModel: 'Configurable HID polling state machine (45 Hz / 62 Hz / 125 Hz, 0 pkts/sec idle)',
      deploymentOrApi: 'Automated GitHub Actions CI (.github/workflows/build-apk.yml) & release APK builds'
    },
    metrics: [
      { label: 'Polling Profiles', value: '45–125 Hz' },
      { label: 'Idle Packets', value: '0 pkts/s' },
      { label: 'Sniper Mode', value: '0.35x DPI' },
      { label: 'Compatibility', value: '5 OS Platforms' }
    ],
    highlight: 'Zero-driver native Bluetooth HID engineering with sub-pixel tracking and aggressive OLED/packet power efficiency.',
    githubUrl: 'https://github.com/mahendra-24s/m-Use',
    liveUrl: 'https://github.com/mahendra-24s/m-Use'
  },
  {
    id: 'parkmyslot',
    number: '06',
    title: 'ParkMySlot',
    tagline: 'Smart Parking Marketplace & Space Monetization Platform',
    description:
      'A full-stack smart parking marketplace connecting drivers with available commercial and private parking spaces. Features real-time parking discovery, dynamic pricing, JWT role-based access, QR/OTP verification check-ins, and host payouts.',
    category: 'Full-Stack',
    accentColor: '#f59e0b', // Amber / Gold
    technologies: [
      'React',
      'TypeScript',
      'Node.js',
      'PostgreSQL',
      'REST APIs',
      'JWT Auth',
      'QR/OTP Check-in',
      'Tailwind CSS'
    ],
    features: [
      'Driver parking discovery interface with interactive map browsing and real-time slot availability',
      'Host space listing portal with slot scheduling, dynamic pricing rules, and payout tracking',
      'Secure QR code and OTP verification flow for contactless physical parking check-in and check-out',
      'JWT-authenticated backend with role-based access control (Driver, Space Host, Platform Admin)',
      'Review and ratings engine with transparent fee calculation and payout reconciliation'
    ],
    architecture: {
      frontend: 'React + TypeScript SPA with responsive Tailwind CSS interface and geolocation search',
      backend: 'Node.js REST API service with Express, JWT middleware, and transaction validation',
      databaseOrModel: 'PostgreSQL relational database with foreign key constraints and booking audit tables',
      deploymentOrApi: 'Vite client build, RESTful endpoints, and automated QR generation libraries'
    },
    metrics: [
      { label: 'Check-In Verification', value: 'QR & OTP' },
      { label: 'Architecture', value: 'Full-Stack' },
      { label: 'Status', value: 'In Development' },
      { label: 'Security', value: 'JWT + RBAC' }
    ],
    highlight: 'A scalable marketplace platform solving real-world urban parking congestion with modern software architecture.',
    githubUrl: 'https://github.com/mahendra-24s/ParkMySlot',
    liveUrl: 'https://github.com/mahendra-24s/ParkMySlot'
  }
];
