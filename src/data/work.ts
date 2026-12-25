import portfolioData from './portfolio.json';

export interface ProcessStep {
  title: string;
  detail: string;
}

export interface Project {
  id: number;
  slug: string;
  kind: 'concept' | 'demonstration';
  label: string;
  discipline: 'it' | 'marketing';
  category: string;
  featured: boolean;
  title: string;
  summary: string;
  service: string;
  serviceSlug: string;
  problem: string;
  scope: string[];
  approach: ProcessStep[];
  outcomes: string[];
  measures: string[];
  tools: string[];
}

export const projects = portfolioData.work as unknown as Project[];

export const featuredProject = projects.find((project) => project.featured);
