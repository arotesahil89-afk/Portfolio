export interface Project {
  id: string;
  title: string;
  description: string;
  category: string;
  image: string;
  tags: string[];
  demoUrl?: string;
  githubUrl?: string;
  impact?: string;
  longDescription?: string;
}

export interface Skill {
  name: string;
  category: 'Frontend' | 'Backend' | 'Design' | 'Others';
  level: number; // 0 to 100
  iconName: string;
}

export interface Inquiry {
  id: string;
  name: string;
  email: string;
  message: string;
  projectType: string;
  date: string;
  status: 'new' | 'replied' | 'archived';
}
