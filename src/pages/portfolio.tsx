import { useSearchParams } from 'react-router-dom';
import Accordion from '@mui/material/Accordion';
import AccordionDetails from '@mui/material/AccordionDetails';
import AccordionSummary from '@mui/material/AccordionSummary';
import Box from '@mui/material/Box';
import Chip from '@mui/material/Chip';
import Container from '@mui/material/Container';
import Paper from '@mui/material/Paper';
import Stack from '@mui/material/Stack';
import ToggleButton from '@mui/material/ToggleButton';
import ToggleButtonGroup from '@mui/material/ToggleButtonGroup';
import Typography from '@mui/material/Typography';
import { ChevronDown } from 'lucide-react';
import EngagementBlueprint from '../components/sections/EngagementBlueprint';
import PageHeader from '../components/sections/PageHeader';
import ContactCTA from '../components/sections/ContactCTA';
import {
  caseStudies,
  isEngagement,
  workItems,
  type CaseStudy,
} from '../data/work';

const filters = [
  { value: 'all', label: 'All' },
  { value: 'it', label: 'IT services' },
  { value: 'marketing', label: 'Digital marketing' },
];

function PlatformChips({ platforms, tonal }: { platforms: string[]; tonal?: boolean }) {
  return (
    <Stack direction="row" sx={{ flexWrap: 'wrap', gap: 1 }}>
      {platforms.map((platform) => (
        <Chip
          key={platform}
          label={platform}
          size="small"
          variant={tonal ? 'filled' : 'outlined'}
          sx={
            tonal
              ? { bgcolor: 'background.paper', color: 'text.primary' }
              : { borderColor: 'divider', color: 'text.secondary' }
          }
        />
      ))}
    </Stack>
  );
}

function ProjectApproach({ project }: { project: CaseStudy }) {
  const paragraphs = project.detailedStory.split('\n\n').filter(Boolean);

  return (
    <Accordion
      slots={{ heading: 'h4' }}
      slotProps={{ transition: { unmountOnExit: true } }}
      sx={{
        bgcolor: 'transparent',
        borderTop: 1,
        borderColor: 'divider',
        borderRadius: 0,
      }}
    >
      <AccordionSummary
        expandIcon={<ChevronDown size={20} aria-hidden="true" />}
        aria-controls={`approach-${project.slug}`}
        id={`approach-header-${project.slug}`}
        sx={{
          px: 0,
          minHeight: 48,
          '&.Mui-expanded': { minHeight: 48 },
          '& .MuiAccordionSummary-content': { my: 1.5 },
        }}
      >
        <Typography component="span" sx={{ fontSize: '0.9375rem', fontWeight: 600 }}>
          How the engagement worked
        </Typography>
      </AccordionSummary>
      <AccordionDetails id={`approach-${project.slug}`} sx={{ px: 0, pt: 0, pb: 0.5 }}>
        <Stack spacing={1.5}>
          {paragraphs.map((paragraph) => (
            <Typography key={paragraph.slice(0, 32)} variant="body2" color="text.secondary">
              {paragraph}
            </Typography>
          ))}
          <Box sx={{ p: 2, borderRadius: 2.5, bgcolor: 'tonalAccent' }}>
            <Typography variant="body2" color="text.secondary">
              <Box component="span" sx={{ fontWeight: 600, color: 'text.primary' }}>
                Key learning:{' '}
              </Box>
              {project.keyLearnings}
            </Typography>
          </Box>
        </Stack>
      </AccordionDetails>
    </Accordion>
  );
}

function ProjectCard({ project }: { project: CaseStudy }) {
  const titleId = `${project.slug}-title`;

  return (
    <Paper
      component="article"
      aria-labelledby={titleId}
      elevation={0}
      sx={{
        p: { xs: 2.5, md: 3 },
        borderRadius: 4,
        border: 1,
        borderColor: 'divider',
        bgcolor: 'background.paper',
        display: 'flex',
        flexDirection: 'column',
        gap: 2.5,
        minWidth: 0,
      }}
    >
      <Stack direction="row" spacing={1} sx={{ justifyContent: 'space-between', alignItems: 'center' }}>
        <Chip label={project.category} size="small" sx={{ bgcolor: 'tonal', color: 'text.secondary' }} />
        <Typography variant="body2" color="text.secondary">
          {project.industry}
        </Typography>
      </Stack>

      <Typography id={titleId} component="h3" variant="h3">
        {project.title}
      </Typography>

      <Typography variant="body2" color="text.secondary" sx={{ maxWidth: 640 }}>
        {project.summary}
      </Typography>

      <Box
        sx={{
          display: 'grid',
          gridTemplateColumns: { xs: '1fr', sm: 'repeat(auto-fit, minmax(110px, 1fr))' },
          gap: 1.5,
          p: 2,
          borderRadius: 3,
          bgcolor: 'tonal',
        }}
      >
        {project.metrics.map((metric) => (
          <Box key={metric.label} sx={{ minWidth: 0 }}>
            <Typography
              component="p"
              sx={{
                fontWeight: 700,
                fontSize: { xs: '1.0625rem', sm: '1.25rem' },
                letterSpacing: '-0.025em',
                lineHeight: 1.2,
              }}
            >
              {metric.value}
            </Typography>
            <Typography
              variant="body2"
              color="text.secondary"
              sx={{ mt: 0.5, fontSize: '0.8125rem', lineHeight: 1.4 }}
            >
              {metric.label}
            </Typography>
          </Box>
        ))}
      </Box>

      <PlatformChips platforms={project.platformsUsed} />

      <Box sx={{ mt: 'auto' }}>
        <ProjectApproach project={project} />
      </Box>
    </Paper>
  );
}

export default function PortfolioPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const requested = searchParams.get('discipline') ?? 'all';
  const selectedFilter = filters.some((filter) => filter.value === requested) ? requested : 'all';
  const showEngagement = selectedFilter === 'all' || selectedFilter === 'it';
  const showCaseStudies = selectedFilter === 'all' || selectedFilter === 'marketing';
  const engagements = showEngagement ? workItems.filter(isEngagement) : [];
  const projects = showCaseStudies ? caseStudies : [];
  const shownCount = engagements.length + projects.length;

  const setFilter = (value: string) => {
    const next = new URLSearchParams(searchParams);
    if (value === 'all') {
      next.delete('discipline');
    } else {
      next.set('discipline', value);
    }
    setSearchParams(next, { replace: true });
  };

  return (
    <Box>
      <PageHeader
        title="Selected work."
        description="A representative IT engagement blueprint, plus reported results from four digital marketing case studies. The blueprint shows how we work; it is not a client outcome."
      />

      <Box component="section" sx={{ pt: { xs: 1, md: 1.5 }, pb: { xs: 3, md: 4 } }}>
        <Container maxWidth="lg">
          <Typography
            component="h2"
            sx={{
              position: 'absolute',
              left: 0,
              top: 0,
              width: '1px',
              height: '1px',
              p: 0,
              m: 0,
              overflow: 'hidden',
              clip: 'rect(0 0 0 0)',
              clipPath: 'inset(50%)',
              whiteSpace: 'nowrap',
              border: 0,
            }}
          >
            Work
          </Typography>

          <Stack
            direction={{ xs: 'column', md: 'row' }}
            spacing={2}
            sx={{ mb: 4, justifyContent: 'space-between', alignItems: { md: 'center' } }}
          >
            <ToggleButtonGroup
              exclusive
              value={selectedFilter}
              onChange={(_, value: string | null) => {
                if (value) setFilter(value);
              }}
              aria-label="Filter work by discipline"
              sx={{
                display: 'flex',
                flexWrap: 'wrap',
                gap: 1,
                '& .MuiToggleButtonGroup-grouped': {
                  m: 0,
                  borderRadius: '999px !important',
                  border: '1px solid',
                  borderColor: 'divider',
                  '&.Mui-selected': { borderColor: 'primary.main' },
                  '&:hover': { borderColor: 'text.secondary' },
                },
              }}
            >
              {filters.map((filter) => (
                <ToggleButton key={filter.value} value={filter.value}>
                  {filter.label}
                </ToggleButton>
              ))}
            </ToggleButtonGroup>

            <Typography
              variant="body2"
              color="text.secondary"
              role="status"
              aria-live="polite"
              sx={{ flexShrink: 0 }}
            >
              Showing {shownCount} of {workItems.length}
            </Typography>
          </Stack>

          <Stack spacing={{ xs: 3, md: 4 }}>
            {engagements.map((engagement) => (
              <EngagementBlueprint key={engagement.slug} engagement={engagement} />
            ))}

            {projects.length > 0 && (
              <Box component="section" aria-labelledby="marketing-case-studies">
                <Typography
                  id="marketing-case-studies"
                  component="h2"
                  variant="h3"
                  sx={{ mb: 2.5 }}
                >
                  Digital marketing case studies
                </Typography>
                <Box
                  sx={{
                    display: 'grid',
                    gridTemplateColumns: {
                      xs: '1fr',
                      md: projects.length > 1 ? 'repeat(2, minmax(0, 1fr))' : 'minmax(0, 1fr)',
                    },
                    gap: { xs: 2.5, md: 3 },
                    alignItems: 'start',
                  }}
                >
                  {projects.map((project) => (
                    <ProjectCard key={project.id} project={project} />
                  ))}
                </Box>
              </Box>
            )}
          </Stack>
        </Container>
      </Box>

      <ContactCTA />
    </Box>
  );
}
