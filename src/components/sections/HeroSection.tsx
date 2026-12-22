import { Link as RouterLink } from 'react-router-dom';
import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import Card from '@mui/material/Card';
import Chip from '@mui/material/Chip';
import Container from '@mui/material/Container';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';
import { getService } from '../../data/services';

const facts = [
  { value: '10+', label: 'years active' },
  { value: '60+', label: 'clients served' },
];

function ExampleEngagementCard() {
  const service = getService('workflow-automation');
  if (!service) return null;

  return (
    <Card
      elevation={0}
      sx={{
        width: '100%',
        maxWidth: { md: 460 },
        justifySelf: { md: 'end' },
        borderRadius: 4,
        border: 1,
        borderColor: 'divider',
        bgcolor: 'background.paper',
        boxShadow: (theme) => theme.shadows[2],
        overflow: 'hidden',
      }}
    >
      <Box sx={{ p: { xs: 2.5, sm: 3.5 }, pb: 2.5 }}>
        <Stack direction="row" sx={{ flexWrap: 'wrap', gap: 1, alignItems: 'center' }}>
          <Chip
            label="Example engagement"
            size="small"
            sx={{ bgcolor: 'tonalAccent', color: 'text.primary', fontWeight: 600 }}
          />
          <Typography variant="body2" sx={{ color: 'text.secondary', fontWeight: 600 }}>
            {service.title}
          </Typography>
        </Stack>

        <Typography
          component="h2"
          variant="h3"
          sx={{
            mt: 2.25,
            fontSize: { xs: '1.5rem', sm: '1.75rem' },
            lineHeight: 1.18,
            letterSpacing: '-0.03em',
          }}
        >
          How a workflow automation engagement starts
        </Typography>
      </Box>

      <Box
        sx={{
          mx: { xs: 2.5, sm: 3.5 },
          mb: 2.5,
          p: { xs: 2, sm: 2.5 },
          borderRadius: 3,
          bgcolor: 'tonal',
        }}
      >
        <Box
          sx={{
            display: 'grid',
            gridTemplateColumns: { xs: '1fr', sm: 'repeat(2, minmax(0, 1fr))' },
            gap: 2.5,
          }}
        >
          <Box sx={{ minWidth: 0 }}>
            <Typography component="h3" variant="body2" sx={{ fontWeight: 700, color: 'text.primary' }}>
              The problem
            </Typography>
            <Typography variant="body2" color="text.secondary" sx={{ mt: 0.75 }}>
              {service.problemSolved}
            </Typography>
          </Box>
          <Box sx={{ minWidth: 0 }}>
            <Typography component="h3" variant="body2" sx={{ fontWeight: 700, color: 'text.primary' }}>
              What changes
            </Typography>
            <Typography variant="body2" color="text.secondary" sx={{ mt: 0.75 }}>
              {service.valueDelivered}
            </Typography>
          </Box>
        </Box>
      </Box>

      <Box sx={{ px: { xs: 2.5, sm: 3.5 }, pb: { xs: 2.5, sm: 3.5 } }}>
        <Button
          component={RouterLink}
          to={`/services#${service.slug}`}
          sx={{ px: 0.5, color: 'primary.main' }}
        >
          Explore {service.title}
        </Button>
      </Box>
    </Card>
  );
}

export default function HeroSection() {
  return (
    <Box component="section" sx={{ pt: { xs: 5, md: 7.5 }, pb: { xs: 5, md: 7.5 } }}>
      <Container maxWidth="lg">
        <Box
          sx={{
            display: 'grid',
            gridTemplateColumns: { xs: '1fr', md: 'minmax(0, 1.15fr) minmax(0, 0.85fr)' },
            gap: { xs: 5, md: 7 },
            alignItems: 'center',
          }}
        >
          <Box>
            <Typography
              variant="h1"
              sx={{
                maxWidth: 720,
                fontSize: { xs: 'clamp(2.65rem, 11vw, 3.4rem)', md: 'clamp(3.4rem, 5.6vw, 4.75rem)' },
                lineHeight: 1.02,
                fontWeight: 800,
                letterSpacing: '-0.05em',
              }}
            >
              IT services and digital marketing for growing businesses.
            </Typography>
            <Typography
              color="text.secondary"
              sx={{
                mt: 2.5,
                maxWidth: 560,
                fontSize: { xs: '1.0625rem', md: '1.1875rem' },
                lineHeight: 1.6,
              }}
            >
              We build dependable systems and the demand that grows them, from cloud,
              applications, AI, and automation to paid media and social.
            </Typography>

            <Stack direction={{ xs: 'column', sm: 'row' }} spacing={1.5} sx={{ mt: 4 }}>
              <Button variant="contained" size="large" component={RouterLink} to="/contact">
                Get in touch
              </Button>
              <Button variant="outlined" size="large" component={RouterLink} to="/portfolio">
                See how we work
              </Button>
            </Stack>

            <Stack
              direction="row"
              sx={{ flexWrap: 'wrap', columnGap: 3, rowGap: 1, mt: 4 }}
            >
              {facts.map((fact) => (
                <Typography key={fact.label} variant="body2" color="text.secondary">
                  <Box component="span" sx={{ color: 'text.primary', fontWeight: 700 }}>
                    {fact.value}
                  </Box>{' '}
                  {fact.label}
                </Typography>
              ))}
            </Stack>
          </Box>

          <ExampleEngagementCard />
        </Box>
      </Container>
    </Box>
  );
}
