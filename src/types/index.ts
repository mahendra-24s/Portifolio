export interface Project {
  id: string;
  number: string;
  title: string;
  tagline: string;
  description: string;
  category:
    | 'Full-Stack'
    | 'Mobile & HealthTech'
    | 'Mobile & Systems'
    | 'AI & Computer Vision'
    | 'Algorithmic Systems';
  technologies: string[];
  features: string[];
  architecture?: {
    frontend?: string;
    backend?: string;
    databaseOrModel?: string;
    deploymentOrApi?: string;
  };
  metrics?: { label: string; value: string }[];
  highlight: string;
  githubUrl?: string;
  liveUrl?: string;
  accentColor: string;
  isFlagship?: boolean;
}

export interface SkillItem {
  name: string;
  category: 'Computer Vision & AI' | 'Programming & Data' | 'Software Engineering' | 'Electronics & Hardware';
  level: string;
  description: string;
  relatedTech: string[];
  icon: string;
}

export interface JourneyMilestone {
  year: string;
  period: string;
  title: string;
  role: string;
  institutionOrContext: string;
  location?: string;
  description: string;
  highlights: string[];
  tags: string[];
  isEducation?: boolean;
  isInternship?: boolean;
  isAchievement?: boolean;
  score?: string;
  certificateUrl?: string;
  certificateLabel?: string;
}

export interface ExplorationTopic {
  title: string;
  category: string;
  description: string;
  keywords: string[];
  progress: string;
}
