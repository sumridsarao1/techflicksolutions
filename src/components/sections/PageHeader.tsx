import Box from '@mui/material/Box';
import Container from '@mui/material/Container';
import Typography from '@mui/material/Typography';

interface PageHeaderProps {
  title: string;
  description: string;
}

export default function PageHeader({ title, description }: PageHeaderProps) {
  return (
    <Box component="section" sx={{ pt: { xs: 5, md: 7 }, pb: { xs: 2.5, md: 3.5 } }}>
      <Container maxWidth="lg">
        <Typography variant="h1" sx={{ maxWidth: 860 }}>
          {title}
        </Typography>
        <Typography
          color="text.secondary"
          sx={{ mt: 2, maxWidth: 640, fontSize: { xs: '1.0625rem', md: '1.125rem' } }}
        >
          {description}
        </Typography>
      </Container>
    </Box>
  );
}
