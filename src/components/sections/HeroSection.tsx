import { Link as RouterLink } from 'react-router-dom';
import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import Container from '@mui/material/Container';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';

const facts = [
  { value: '10+', label: 'years active' },
  { value: '60+', label: 'clients served' },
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
      </Container>
    </Box>
  );
}
