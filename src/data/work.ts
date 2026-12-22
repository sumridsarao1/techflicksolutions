import portfolioData from './portfolio.json';

export interface ProcessStep {
  title: string;
  detail: string;
}

export interface Engagement {
  id: number;
  slug: string;
  kind: 'engagement';
  discipline: 'it';
  featured: boolean;
  title: string;
  service: string;
  serviceSlug: string;
  summary: string;
  problem: string;
  approach: ProcessStep[];
  outcomes: string[];
  measures: string[];
  tools: string[];
}

export interface WorkMetric {
  value: string;
  label: string;
}

export interface CaseStudy {
  id: number;
  slug: string;
  kind: 'case-study';
  discipline: 'marketing';
  featured: boolean;
  title: string;
  category: string;
  industry: string;
  summary: string;
  detailedStory: string;
  platformsUsed: string[];
  keyLearnings: string;
  metrics: WorkMetric[];
}

export type WorkItem = Engagement | CaseStudy;

export const workItems = portfolioData.work as unknown as WorkItem[];

export const featuredEngagement = workItems.find(
  (item): item is Engagement => item.kind === 'engagement' && item.featured
);

export const caseStudies = workItems.filter(
  (item): item is CaseStudy => item.kind === 'case-study'
);

export function isEngagement(item: WorkItem): item is Engagement {
  return item.kind === 'engagement';
}
