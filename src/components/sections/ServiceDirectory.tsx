import { useEffect, useState } from 'react';
import { useLocation } from 'react-router-dom';
import Accordion from '@mui/material/Accordion';
import AccordionDetails from '@mui/material/AccordionDetails';
import AccordionSummary from '@mui/material/AccordionSummary';
import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import { alpha } from '@mui/material/styles';
import {
  Bot,
  ChevronDown,
  Cloud,
  Code2,
  Compass,
  FileText,
  Globe,
  Instagram,
  Lightbulb,
  Mail,
  Search,
  Share2,
  ShoppingCart,
  Target,
  TrendingUp,
  Workflow,
  type LucideIcon,
} from 'lucide-react';
import { serviceGroups, services, type Service } from '../../data/services';

const iconMap: Record<string, LucideIcon> = {
  cloud: Cloud,
  'code-2': Code2,
  bot: Bot,
  workflow: Workflow,
  globe: Globe,
  'shopping-cart': ShoppingCart,
  compass: Compass,
  instagram: Instagram,
  target: Target,
  'share-2': Share2,
  search: Search,
  mail: Mail,
  lightbulb: Lightbulb,
  'trending-up': TrendingUp,
  'file-text': FileText,
};

function servicesInGroup(slugs: string[]) {
  return slugs
    .map((slug) => services.find((service) => service.slug === slug))
    .filter((service): service is Service => Boolean(service));
}

export default function ServiceDirectory() {
  const { hash } = useLocation();
  const [openSlug, setOpenSlug] = useState<string | null>(null);

  useEffect(() => {
    const slug = decodeURIComponent(hash.slice(1));
    if (slug && services.some((service) => service.slug === slug)) {
      setOpenSlug(slug);
      const timer = window.setTimeout(() => {
        document.getElementById(`service-header-${slug}`)?.focus({ preventScroll: true });
      }, 0);
      return () => window.clearTimeout(timer);
    }
    if (!slug) {
      setOpenSlug(null);
    }
  }, [hash]);

  return (
    <Box
      sx={{
        display: 'grid',
        gridTemplateColumns: { xs: '1fr', lg: 'repeat(2, minmax(0, 1fr))' },
        gap: { xs: 5, lg: 6 },
        alignItems: 'start',
      }}
    >
      {serviceGroups.map((group) => (
        <Box key={group.title} id={group.id} sx={{ scrollMarginTop: '92px' }}>
          <Typography component="h2" variant="h3">
            {group.title}
          </Typography>
          <Typography variant="body2" color="text.secondary" sx={{ mt: 0.5 }}>
            {group.note}
          </Typography>

          <Box sx={{ mt: 2.5, display: 'flex', flexDirection: 'column', gap: 1.25 }}>
            {servicesInGroup(group.slugs).map((service) => {
              const Icon = iconMap[service.icon] ?? Target;
              const isOpen = openSlug === service.slug;
              const headerId = `service-header-${service.slug}`;
              const panelId = `service-panel-${service.slug}`;
              const blocks = [
                { label: 'The problem', text: service.problemSolved },
                { label: 'How we work', text: service.howExecuted },
                { label: 'Value delivered', text: service.valueDelivered },
              ].filter((block): block is { label: string; text: string } => Boolean(block.text));

              return (
                <Box key={service.id} id={service.slug} sx={{ scrollMarginTop: '92px' }}>
                  <Accordion
                    expanded={isOpen}
                    onChange={(_, expanded) => setOpenSlug(expanded ? service.slug : null)}
                    slotProps={{ transition: { unmountOnExit: true } }}
                    sx={(theme) => ({
                      border: `1px solid ${isOpen ? theme.palette.primary.main : theme.palette.divider}`,
                      borderRadius: '12px',
                      bgcolor: 'background.paper',
                      boxShadow: isOpen ? theme.shadows[1] : 'none',
                      transition: theme.transitions.create(['border-color', 'box-shadow']),
                    })}
                  >
                    <AccordionSummary
                      expandIcon={<ChevronDown size={20} aria-hidden="true" />}
                      aria-controls={panelId}
                      id={headerId}
                      sx={(theme) => ({
                        px: { xs: 2, sm: 2.5 },
                        '&:hover': {
                          backgroundColor: alpha(theme.palette.primary.main, 0.03),
                        },
                      })}
                    >
                      <Box
                        sx={{
                          display: 'flex',
                          alignItems: 'center',
                          gap: { xs: 1.5, sm: 2 },
                          width: '100%',
                          pr: 1,
                        }}
                      >
                        <Box
                          aria-hidden="true"
                          sx={{
                            display: 'grid',
                            placeItems: 'center',
                            width: 36,
                            height: 36,
                            borderRadius: 2,
                            bgcolor: 'tonalAccent',
                            color: 'primary.main',
                            flexShrink: 0,
                          }}
                        >
                          <Icon size={18} />
                        </Box>
                        <Box sx={{ minWidth: 0 }}>
                          <Typography
                            component="span"
                            sx={{
                              display: 'block',
                              fontWeight: 600,
                              fontSize: { xs: '0.9375rem', sm: '1.0625rem' },
                              letterSpacing: '-0.015em',
                            }}
                          >
                            {service.title}
                          </Typography>
                          <Typography
                            component="span"
                            variant="body2"
                            color="text.secondary"
                            sx={{
                              display: 'block',
                              mt: 0.25,
                              fontSize: { xs: '0.8125rem', sm: '0.875rem' },
                              lineHeight: 1.5,
                            }}
                          >
                            {service.description}
                          </Typography>
                        </Box>
                      </Box>
                    </AccordionSummary>

                    <AccordionDetails
                      id={panelId}
                      sx={{ px: { xs: 2, sm: 2.5 }, pt: 0, pb: 2.5 }}
                    >
                      <Box
                        sx={{
                          display: 'grid',
                          gap: 2,
                          pt: 2,
                          borderTop: 1,
                          borderColor: 'divider',
                        }}
                      >
                        {blocks.map((block) => (
                          <Box
                            key={block.label}
                            sx={{
                              display: 'grid',
                              gridTemplateColumns: { xs: '1fr', sm: '132px minmax(0, 1fr)' },
                              gap: { xs: 0.5, sm: 2 },
                            }}
                          >
                            <Typography
                              variant="body2"
                              sx={{ fontWeight: 600, color: 'text.primary' }}
                            >
                              {block.label}
                            </Typography>
                            <Typography variant="body2" color="text.secondary">
                              {block.text}
                            </Typography>
                          </Box>
                        ))}
                      </Box>
                    </AccordionDetails>
                  </Accordion>
                </Box>
              );
            })}
          </Box>
        </Box>
      ))}
    </Box>
  );
}
