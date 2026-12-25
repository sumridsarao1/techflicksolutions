import Accordion from '@mui/material/Accordion';
import AccordionDetails from '@mui/material/AccordionDetails';
import AccordionSummary from '@mui/material/AccordionSummary';
import Box from '@mui/material/Box';
import Chip from '@mui/material/Chip';
import Container from '@mui/material/Container';
import Paper from '@mui/material/Paper';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';
import { BarChart3, ChevronDown, Server } from 'lucide-react';
import PageHeader from '../components/sections/PageHeader';
import ContactCTA from '../components/sections/ContactCTA';
import skillsData from '../data/skills.json';

interface SkillGroup {
  category: string;
  items: string[];
  discipline: string;
}

interface Certification {
  name: string;
  issuer: string;
  year: number;
}

const skills = skillsData.skills as SkillGroup[];
const certifications = skillsData.certifications as Certification[];

const handoverItems = [
  {
    title: 'A clear scope.',
    body: 'The problem, the approach, and how progress will be measured.',
  },
  {
    title: 'A usable first phase.',
    body: 'A working release, a live setup, or a prioritized roadmap, depending on the work.',
  },
  {
    title: 'The controls that keep it running.',
    body: 'Monitoring, backups, tracking, and access where they apply.',
  },
  {
    title: 'Handover notes and a clear owner.',
    body: 'What is in place, what happens next, and who is responsible for it.',
  },
];

const principles = [
  {
    title: 'Foundations first.',
    body: 'We fix the systems underneath the work, from cloud setup and application structure to tracking and handoffs, so growth is not built on fragile ground.',
    icon: Server,
  },
  {
    title: 'Measure what matters.',
    body: 'Every engagement starts with a clear target, whether that is faster delivery, hours saved, or cost per acquisition. We report against it.',
    icon: BarChart3,
  },
];

export default function About() {
  return (
    <Box>
      <PageHeader
        title="Technology and marketing, built like a system."
        description="Techflick Solutions is an IT services and digital marketing partner for growing businesses. We build reliable systems, automate operations, and run measurable campaigns."
      />

      <Box component="section" sx={{ pt: { xs: 2, md: 3 }, pb: { xs: 6, md: 8 } }}>
        <Container maxWidth="lg">
          <Box
            sx={{
              display: 'grid',
              gridTemplateColumns: { xs: '1fr', md: 'minmax(0, 0.9fr) minmax(0, 1.1fr)' },
              gap: { xs: 3, md: 6 },
              alignItems: 'start',
            }}
          >
            <Box>
              <Typography variant="h2">How we work</Typography>
              <Typography color="text.secondary" sx={{ mt: 2, maxWidth: 500 }}>
                Our approach combines technical delivery with marketing discipline. We start with
                the problem, choose the simplest path that works, and stay accountable to results
                you can see.
              </Typography>
            </Box>

            <Stack spacing={3}>
              {principles.map((principle) => {
                const Icon = principle.icon;
                return (
                  <Box
                    key={principle.title}
                    sx={{
                      display: 'grid',
                      gridTemplateColumns: 'auto minmax(0, 1fr)',
                      gap: 2,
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
                    <Box>
                      <Typography component="h3" variant="h4" sx={{ fontWeight: 700 }}>
                        {principle.title}
                      </Typography>
                      <Typography variant="body2" color="text.secondary" sx={{ mt: 0.75 }}>
                        {principle.body}
                      </Typography>
                    </Box>
                  </Box>
                );
              })}
            </Stack>
          </Box>
        </Container>
      </Box>

      <Box
        component="section"
        id="skills"
        sx={{ bgcolor: 'secondary.main', py: { xs: 6, md: 8 }, scrollMarginTop: '84px' }}
      >
        <Container maxWidth="lg">
          <Typography variant="h2">Capabilities and tools</Typography>
          <Typography color="text.secondary" sx={{ mt: 1.5, maxWidth: 620 }}>
            Capabilities across IT services and digital marketing. Open a category to see the
            services and tools covered.
          </Typography>

          <Box sx={{ mt: 3.5 }}>
            {skills.map((category, index) => (
              <Accordion
                key={category.category}
                slotProps={{ transition: { unmountOnExit: true } }}
                sx={{
                  border: 1,
                  borderColor: 'divider',
                  borderRadius: '12px',
                  bgcolor: 'background.paper',
                  mb: 1.25,
                }}
              >
                <AccordionSummary
                  expandIcon={<ChevronDown size={20} aria-hidden="true" />}
                  aria-controls={`skill-panel-${index}`}
                  id={`skill-header-${index}`}
                  sx={{ px: { xs: 2, sm: 2.5 }, minHeight: 60, '&.Mui-expanded': { minHeight: 60 } }}
                >
                  <Stack
                    direction="row"
                    spacing={1.5}
                    sx={{ width: '100%', pr: 1, alignItems: 'center', flexWrap: 'wrap' }}
                  >
                    <Typography
                      component="span"
                      sx={{ flex: '1 1 160px', minWidth: 0, fontWeight: 600, fontSize: '1rem' }}
                    >
                      {category.category}
                    </Typography>
                    <Chip
                      label={category.discipline}
                      size="small"
                      sx={{ bgcolor: 'tonal', color: 'text.secondary', flexShrink: 0 }}
                    />
                  </Stack>
                </AccordionSummary>
                <AccordionDetails
                  id={`skill-panel-${index}`}
                  sx={{ px: { xs: 2, sm: 2.5 }, pt: 0, pb: 2.5 }}
                >
                  <Stack direction="row" sx={{ flexWrap: 'wrap', gap: 1 }}>
                    {category.items.map((item) => (
                      <Chip
                        key={item}
                        label={item}
                        size="small"
                        variant="outlined"
                        sx={{
                          height: 'auto',
                          borderRadius: 2,
                          borderColor: 'divider',
                          color: 'text.secondary',
                          '& .MuiChip-label': { whiteSpace: 'normal', py: 0.5, px: 1.25 },
                        }}
                      />
                    ))}
                  </Stack>
                </AccordionDetails>
              </Accordion>
            ))}
          </Box>
        </Container>
      </Box>

      <Box
        component="section"
        id="handover"
        sx={{ pt: { xs: 6, md: 8 }, pb: { xs: 3, md: 4 }, scrollMarginTop: '84px' }}
      >
        <Container maxWidth="lg">
          <Typography variant="h2">What you should have at handover</Typography>
          <Typography color="text.secondary" sx={{ mt: 1.5, maxWidth: 620 }}>
            The tools differ by service. The handover should still leave you with:
          </Typography>

          <Paper
            elevation={0}
            sx={{
              mt: 3.5,
              p: { xs: 2.5, sm: 4 },
              borderRadius: 4,
              border: 1,
              borderColor: 'divider',
              bgcolor: 'background.paper',
            }}
          >
            <Box
              sx={{
                display: 'grid',
                gridTemplateColumns: { xs: '1fr', sm: 'repeat(2, minmax(0, 1fr))' },
                gap: { xs: 3, md: 4 },
              }}
            >
              {handoverItems.map((item) => (
                <Box key={item.title} sx={{ minWidth: 0 }}>
                  <Typography component="h3" variant="h4" sx={{ fontWeight: 700 }}>
                    {item.title}
                  </Typography>
                  <Typography variant="body2" color="text.secondary" sx={{ mt: 0.75 }}>
                    {item.body}
                  </Typography>
                </Box>
              ))}
            </Box>

            <Box sx={{ mt: 4, pt: 3, borderTop: 1, borderColor: 'divider' }}>
              <Typography component="h3" variant="h4" sx={{ fontWeight: 700, mb: 1 }}>
                Marketing certifications
              </Typography>
              {certifications.map((cert, index) => (
                <Stack
                  key={cert.name}
                  direction={{ xs: 'column', sm: 'row' }}
                  spacing={0.5}
                  sx={{
                    py: 1.25,
                    borderTop: index === 0 ? 0 : 1,
                    borderColor: 'divider',
                    justifyContent: 'space-between',
                  }}
                >
                  <Typography variant="body2" sx={{ fontWeight: 500, color: 'text.primary' }}>
                    {cert.name}
                  </Typography>
                  <Typography variant="body2" color="text.secondary">
                    {cert.issuer}, {cert.year}
                  </Typography>
                </Stack>
              ))}
            </Box>
          </Paper>
        </Container>
      </Box>

      <ContactCTA />
    </Box>
  );
}
