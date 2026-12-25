import { Link as RouterLink, useSearchParams } from 'react-router-dom';
import Accordion from '@mui/material/Accordion';
import AccordionDetails from '@mui/material/AccordionDetails';
import AccordionSummary from '@mui/material/AccordionSummary';
import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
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
import { projects, type Project } from '../data/work';

const filters = [
  { value: 'all', label: 'All' },
  { value: 'it', label: 'IT services' },
  { value: 'marketing', label: 'Digital marketing' },
];

const listReset = {
  m: 0,
  p: 0,
  listStyle: 'none',
};

function BulletList({ items }: { items: string[] }) {
  return (
    <Box component="ul" sx={{ ...listReset, mt: 1.25, display: 'grid', gap: 0.75 }}>
      {items.map((item) => (
        <Box
          component="li"
          key={item}
          sx={{
            display: 'grid',
            gridTemplateColumns: 'auto minmax(0, 1fr)',
            gap: 1.25,
            alignItems: 'baseline',
          }}
        >
          <Box
            aria-hidden="true"
            sx={{
              width: 5,
              height: 5,
              borderRadius: '50%',
              bgcolor: 'primary.main',
              transform: 'translateY(-2px)',
            }}
          />
          <Typography variant="body2" color="text.secondary">
            {item}
          </Typography>
        </Box>
      ))}
    </Box>
  );
}

function ProjectApproach({ project }: { project: Project }) {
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
          How the project is approached
        </Typography>
      </AccordionSummary>
      <AccordionDetails id={`approach-${project.slug}`} sx={{ px: 0, pt: 0, pb: 0.5 }}>
        <Box component="ol" sx={{ ...listReset, display: 'grid', gap: 1.5 }}>
          {project.approach.map((step, index) => (
            <Box
              component="li"
              key={step.title}
              sx={{
                display: 'grid',
                gridTemplateColumns: 'auto minmax(0, 1fr)',
                gap: 1.25,
                alignItems: 'baseline',
              }}
            >
              <Typography
                component="span"
                variant="body2"
                sx={{ fontWeight: 700, color: 'primary.main', minWidth: 16 }}
              >
                {index + 1}
              </Typography>
              <Box sx={{ minWidth: 0 }}>
                <Typography
                  component="span"
                  variant="body2"
                  sx={{ display: 'block', fontWeight: 600, color: 'text.primary' }}
                >
                  {step.title}
                </Typography>
                <Typography variant="body2" color="text.secondary" sx={{ mt: 0.25 }}>
                  {step.detail}
                </Typography>
              </Box>
            </Box>
          ))}
        </Box>
      </AccordionDetails>
    </Accordion>
  );
}

function ProjectCard({ project }: { project: Project }) {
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
        gap: 2.25,
        minWidth: 0,
      }}
    >
      <Stack direction="row" spacing={1} sx={{ flexWrap: 'wrap', gap: 1, alignItems: 'center' }}>
        <Chip
          label={project.label}
          size="small"
          sx={{ bgcolor: 'tonalAccent', color: 'text.primary', fontWeight: 600 }}
        />
        <Chip label={project.category} size="small" sx={{ bgcolor: 'tonal', color: 'text.secondary' }} />
      </Stack>

      <Typography id={titleId} component="h3" variant="h3">
        {project.title}
      </Typography>

      <Typography variant="body2" color="text.secondary" sx={{ maxWidth: 640 }}>
        {project.summary}
      </Typography>

      <Box>
        <Typography component="h4" variant="h4" sx={{ fontWeight: 700 }}>
          The problem
        </Typography>
        <Typography variant="body2" color="text.secondary" sx={{ mt: 0.75 }}>
          {project.problem}
        </Typography>
      </Box>

      <Box>
        <Typography component="h4" variant="h4" sx={{ fontWeight: 700 }}>
          Scope
        </Typography>
        <BulletList items={project.scope} />
      </Box>

      <Box>
        <Typography component="h4" variant="h4" sx={{ fontWeight: 700 }}>
          Expected outcomes
        </Typography>
        <BulletList items={project.outcomes} />
      </Box>

      <Box>
        <Typography component="h4" variant="h4" sx={{ fontWeight: 700, mb: 1.25 }}>
          What we would measure
        </Typography>
        <Stack direction="row" sx={{ flexWrap: 'wrap', gap: 1 }}>
          {project.measures.map((measure) => (
            <Chip
              key={measure}
              label={measure}
              size="small"
              variant="outlined"
              sx={{
                height: 'auto',
                borderColor: 'divider',
                color: 'text.secondary',
                '& .MuiChip-label': {
                  whiteSpace: 'normal',
                  py: 0.5,
                  px: 1.25,
                  lineHeight: 1.35,
                },
              }}
            />
          ))}
        </Stack>
      </Box>

      {project.tools.length > 0 && (
        <Box>
          <Typography component="h4" variant="h4" sx={{ fontWeight: 700, mb: 1.25 }}>
            Tools and platforms
          </Typography>
          <Stack direction="row" sx={{ flexWrap: 'wrap', gap: 1 }}>
            {project.tools.map((tool) => (
              <Chip
                key={tool}
                label={tool}
                size="small"
                variant="outlined"
                sx={{ borderColor: 'divider', color: 'text.secondary' }}
              />
            ))}
          </Stack>
        </Box>
      )}

      <Box>
        <Button
          variant="outlined"
          size="small"
          component={RouterLink}
          to={`/services#${project.serviceSlug}`}
          sx={{ alignSelf: 'flex-start' }}
        >
          Explore {project.service}
        </Button>
      </Box>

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
  const visibleProjects =
    selectedFilter === 'all'
      ? projects
      : projects.filter((project) => project.discipline === selectedFilter);
  const featured = visibleProjects.find((project) => project.featured);
  const rest = visibleProjects.filter((project) => project !== featured);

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
        description="Four concept projects and technical demonstrations across digital marketing and IT. They show how we approach problems and scope solutions; none are completed client engagements, and no client results are reported."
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
            Projects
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
              Showing {visibleProjects.length} of {projects.length}
            </Typography>
          </Stack>

          <Stack spacing={{ xs: 3, md: 4 }}>
            {featured && <EngagementBlueprint project={featured} />}

            {rest.length > 0 && (
              <Box
                sx={{
                  display: 'grid',
                  gridTemplateColumns: {
                    xs: '1fr',
                    md: rest.length > 1 ? 'repeat(2, minmax(0, 1fr))' : 'minmax(0, 1fr)',
                  },
                  gap: { xs: 2.5, md: 3 },
                  alignItems: 'start',
                }}
              >
                {rest.map((project) => (
                  <ProjectCard key={project.slug} project={project} />
                ))}
              </Box>
            )}
          </Stack>

          <Typography variant="body2" color="text.secondary" sx={{ mt: 4 }}>
            Measures listed on each project describe what would be tracked in a real engagement.
            They are not reported results.
          </Typography>
        </Container>
      </Box>

      <ContactCTA />
    </Box>
  );
}
