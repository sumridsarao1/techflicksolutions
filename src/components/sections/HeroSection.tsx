import { Link as RouterLink } from 'react-router-dom';
import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import Container from '@mui/material/Container';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';
import { ClipboardCheck, Layers, PackageCheck, type LucideIcon } from 'lucide-react';

interface HeroPillar {
  title: string;
  body: string;
  icon: LucideIcon;
}

const pillars: HeroPillar[] = [
  {
    title: 'One partner for tech and marketing',
    body: 'Systems, websites, automation, and growth under one roof.',
    icon: Layers,
  },
  {
    title: 'Scope agreed before work starts',
    body: 'The problem, approach, and measures are defined up front.',
    icon: ClipboardCheck,
  },
  {
    title: 'Clear handover and ownership',
    body: 'Working releases, documentation, and a named owner.',
    icon: PackageCheck,
  },
];

export default function HeroSection() {
  return (
    <Box component="section" sx={{ pt: { xs: 6, md: 9 }, pb: { xs: 6, md: 9 } }}>
      <Container maxWidth="lg">
        <Typography
          variant="h1"
          sx={{
            maxWidth: 980,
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
            maxWidth: 640,
            fontSize: { xs: '1.0625rem', md: '1.1875rem' },
            lineHeight: 1.6,
          }}
        >
          We build dependable systems and the demand that grows them, from cloud infrastructure,
          websites, and business automation to social media, content, and SEO.
        </Typography>

        <Stack direction={{ xs: 'column', sm: 'row' }} spacing={1.5} sx={{ mt: 4 }}>
          <Button variant="contained" size="large" component={RouterLink} to="/contact">
            Get in touch
          </Button>
          <Button variant="outlined" size="large" component={RouterLink} to="/portfolio">
            See how we work
          </Button>
        </Stack>

        <Box
          component="ul"
          sx={{
            ...{ m: 0, p: 0, listStyle: 'none' },
            mt: 5,
            pt: 4,
            borderTop: 1,
            borderColor: 'divider',
            display: 'grid',
            gridTemplateColumns: { xs: '1fr', sm: 'repeat(3, minmax(0, 1fr))' },
            gap: { xs: 2.5, md: 4 },
          }}
        >
          {pillars.map((pillar) => {
            const Icon = pillar.icon;
            return (
              <Box
                component="li"
                key={pillar.title}
                sx={{
                  display: 'grid',
                  gridTemplateColumns: 'auto minmax(0, 1fr)',
                  gap: 1.5,
                  alignItems: 'start',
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
                    variant="body2"
                    sx={{ display: 'block', fontWeight: 600, color: 'text.primary' }}
                  >
                    {pillar.title}
                  </Typography>
                  <Typography
                    component="span"
                    variant="body2"
                    color="text.secondary"
                    sx={{ display: 'block', mt: 0.25 }}
                  >
                    {pillar.body}
                  </Typography>
                </Box>
              </Box>
            );
          })}
        </Box>
      </Container>
    </Box>
  );
}
