import { Link as RouterLink } from 'react-router-dom';
import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import Container from '@mui/material/Container';
import Paper from '@mui/material/Paper';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';

export default function ContactCTA() {
  return (
    <Box component="section" sx={{ pt: { xs: 5, md: 7 }, pb: { xs: 6, md: 9 } }}>
      <Container maxWidth="lg">
        <Paper
          elevation={0}
          sx={{
            p: { xs: 3, md: 4 },
            borderRadius: 4,
            bgcolor: 'tonalAccent',
          }}
        >
          <Stack
            direction={{ xs: 'column', md: 'row' }}
            spacing={2.5}
            sx={{ alignItems: { md: 'center' }, justifyContent: 'space-between' }}
          >
            <Box sx={{ maxWidth: 680 }}>
              <Typography
                component="h2"
                variant="h3"
                sx={{ fontSize: { xs: '1.5rem', md: '1.875rem' }, letterSpacing: '-0.03em' }}
              >
                Have a project or growth target in mind?
              </Typography>
              <Typography variant="body2" color="text.secondary" sx={{ mt: 1 }}>
                Tell us what you are trying to fix or grow. We will review the fit and outline
                clear next steps.
              </Typography>
            </Box>
            <Button
              variant="contained"
              size="large"
              component={RouterLink}
              to="/contact"
              sx={{ flexShrink: 0, alignSelf: { xs: 'flex-start', md: 'auto' } }}
            >
              Get in touch
            </Button>
          </Stack>
        </Paper>
      </Container>
    </Box>
  );
}
