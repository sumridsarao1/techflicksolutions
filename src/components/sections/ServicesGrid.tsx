import { Link as RouterLink } from 'react-router-dom';
import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import Container from '@mui/material/Container';
import Paper from '@mui/material/Paper';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';
import {
  Bot,
  Cloud,
  Code2,
  Compass,
  Megaphone,
  ShoppingCart,
  type LucideIcon,
} from 'lucide-react';
import { services } from '../../data/services';

interface Offer {
  title: string;
  description: string;
  href: string;
  cta: string;
  icon: LucideIcon;
}

const offers: Offer[] = [
  {
    title: 'Cloud & DevOps',
    description: 'Cloud infrastructure, deployment pipelines, monitoring, and backups your team can rely on.',
    href: '/services#cloud-and-devops',
    cta: 'See details',
    icon: Cloud,
  },
  {
    title: 'Application Development',
    description: 'Custom web applications and internal tools built around how your business actually works.',
    href: '/services#application-development',
    cta: 'See details',
    icon: Code2,
  },
  {
    title: 'AI and workflow automation',
    description: 'Practical AI use cases and connected workflows that remove repetitive manual steps.',
    href: '/services#it-services',
    cta: 'Explore IT services',
    icon: Bot,
  },
  {
    title: 'Websites and ecommerce',
    description:
      'Responsive websites and ecommerce storefronts, with the integrations that keep them running.',
    href: '/services#it-services',
    cta: 'Explore IT services',
    icon: ShoppingCart,
  },
  {
    title: 'IT Consultancy',
    description: 'Independent advice on technology choices, priorities, and roadmaps before you commit budget.',
    href: '/services#it-consultancy',
    cta: 'See details',
    icon: Compass,
  },
  {
    title: 'Digital marketing',
    description:
      'Social media, performance marketing, Meta Ads, Google Ads, and content built around measurable growth.',
    href: '/services#digital-marketing',
    cta: 'Explore digital marketing',
    icon: Megaphone,
  },
];

export default function ServicesGrid() {
  return (
    <Box component="section" sx={{ py: { xs: 6, md: 9 } }}>
      <Container maxWidth="lg">
        <Stack
          direction={{ xs: 'column', sm: 'row' }}
          spacing={2}
          sx={{ mb: 4, justifyContent: 'space-between', alignItems: { sm: 'flex-end' } }}
        >
          <Box sx={{ maxWidth: 660 }}>
            <Typography variant="h2">What we do</Typography>
            <Typography color="text.secondary" sx={{ mt: 1.5, maxWidth: 580 }}>
              Start with one service or combine technology and marketing into a single roadmap.
            </Typography>
          </Box>
          <Button
            component={RouterLink}
            to="/services"
            sx={{ alignSelf: { xs: 'flex-start', sm: 'auto' }, flexShrink: 0, color: 'primary.main' }}
          >
            View all {services.length} services
          </Button>
        </Stack>

        <Paper
          elevation={0}
          sx={{ border: 1, borderColor: 'divider', borderRadius: 4, overflow: 'hidden' }}
        >
          {offers.map((offer, index) => {
            const Icon = offer.icon;
            return (
              <Box
                key={offer.title}
                sx={{
                  display: 'grid',
                  gridTemplateColumns: { xs: 'auto minmax(0, 1fr)', sm: 'auto minmax(0, 1fr) auto' },
                  gap: { xs: 1.75, sm: 2.5 },
                  alignItems: { xs: 'start', sm: 'center' },
                  p: { xs: 2.5, sm: 3 },
                  borderTop: index === 0 ? 0 : 1,
                  borderColor: 'divider',
                }}
              >
                <Box
                  aria-hidden="true"
                  sx={{
                    display: 'grid',
                    placeItems: 'center',
                    width: 44,
                    height: 44,
                    borderRadius: 2,
                    bgcolor: 'tonalAccent',
                    color: 'primary.main',
                  }}
                >
                  <Icon size={20} />
                </Box>

                <Box sx={{ minWidth: 0 }}>
                  <Typography component="h3" variant="h4" sx={{ fontWeight: 700 }}>
                    {offer.title}
                  </Typography>
                  <Typography variant="body2" color="text.secondary" sx={{ mt: 0.5, maxWidth: 680 }}>
                    {offer.description}
                  </Typography>
                </Box>

                <Button
                  component={RouterLink}
                  to={offer.href}
                  sx={{
                    gridColumn: { xs: 2, sm: 'auto' },
                    justifySelf: 'start',
                    color: 'primary.main',
                    px: { sm: 1.5 },
                    textAlign: 'left',
                  }}
                >
                  {offer.cta}
                </Button>
              </Box>
            );
          })}
        </Paper>
      </Container>
    </Box>
  );
}
