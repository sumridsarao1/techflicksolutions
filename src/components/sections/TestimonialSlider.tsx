import { useState } from 'react';
import Box from '@mui/material/Box';
import Container from '@mui/material/Container';
import IconButton from '@mui/material/IconButton';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';
import { ChevronLeft, ChevronRight, Quote } from 'lucide-react';
import testimonialsData from '../../data/testimonials.json';

interface TestimonialItem {
  id: number;
  quote: string;
  title: string;
  company: string;
}

const testimonials = testimonialsData.testimonials as TestimonialItem[];

export default function TestimonialSlider() {
  const [current, setCurrent] = useState(0);
  const testimonial = testimonials[current];

  const goTo = (index: number) => {
    setCurrent((index + testimonials.length) % testimonials.length);
  };

  if (!testimonial) return null;

  return (
    <Box component="section" sx={{ bgcolor: 'secondary.main', py: { xs: 6, md: 8 } }}>
      <Container maxWidth="lg">
        <Box sx={{ maxWidth: 900 }}>
          <Typography variant="h2">What marketing clients say</Typography>
          <Typography color="text.secondary" sx={{ mt: 1.5 }}>
            Feedback from digital marketing engagements.
          </Typography>

          <Box
            aria-live="polite"
            aria-atomic="true"
            sx={{
              mt: 4,
              display: 'flex',
              alignItems: 'flex-start',
              gap: { xs: 0, sm: 2.5 },
            }}
          >
            <Box
              aria-hidden="true"
              sx={{
                display: { xs: 'none', sm: 'grid' },
                placeItems: 'center',
                width: 44,
                height: 44,
                borderRadius: 2,
                bgcolor: 'background.paper',
                color: 'primary.main',
                flexShrink: 0,
              }}
            >
              <Quote size={20} />
            </Box>

            <Box>
              <Typography
                component="blockquote"
                sx={{
                  m: 0,
                  fontSize: { xs: '1.25rem', md: '1.625rem' },
                  lineHeight: 1.45,
                  fontWeight: 500,
                  letterSpacing: '-0.02em',
                  color: 'text.primary',
                }}
              >
                “{testimonial.quote}”
              </Typography>
              <Typography color="text.secondary" sx={{ mt: 2.5 }}>
                <Box component="span" sx={{ color: 'text.primary', fontWeight: 600 }}>
                  {testimonial.title}
                </Box>
                , {testimonial.company}
              </Typography>
            </Box>
          </Box>

          <Stack direction="row" spacing={1} sx={{ mt: 4, alignItems: 'center' }}>
            <IconButton aria-label="Previous testimonial" onClick={() => goTo(current - 1)}>
              <ChevronLeft size={20} aria-hidden="true" />
            </IconButton>
            <IconButton aria-label="Next testimonial" onClick={() => goTo(current + 1)}>
              <ChevronRight size={20} aria-hidden="true" />
            </IconButton>
            <Typography variant="body2" color="text.secondary" sx={{ ml: 1.5 }} aria-hidden="true">
              {current + 1} of {testimonials.length}
            </Typography>
          </Stack>
        </Box>
      </Container>
    </Box>
  );
}
