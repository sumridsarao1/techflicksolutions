import servicesData from './services.json';

export interface Service {
  id: number;
  slug: string;
  title: string;
  icon: string;
  description: string;
  detailedDescription: string;
  problemSolved: string;
  howExecuted: string;
  valueDelivered: string;
}

export interface ServiceGroup {
  id: 'it-services' | 'digital-marketing';
  title: string;
  note: string;
  slugs: string[];
}

export const services = servicesData.services as Service[];

export function getService(slug: string): Service | undefined {
  return services.find((service) => service.slug === slug);
}

export const serviceGroups: ServiceGroup[] = [
  {
    id: 'it-services',
    title: 'IT services',
    note: 'Build, automate, and run your technology',
    slugs: [
      'cloud-and-devops',
      'application-development',
      'ai-solutions',
      'workflow-automation',
      'website-development',
      'ecommerce-solutions',
      'it-consultancy',
    ],
  },
  {
    id: 'digital-marketing',
    title: 'Digital marketing',
    note: 'Paid media, content, and growth',
    slugs: [
      'social-media-marketing',
      'performance-marketing',
      'meta-ads-management',
      'google-ads-management',
      'lead-generation',
      'marketing-strategy',
      'campaign-optimization',
      'content-strategy',
    ],
  },
];
