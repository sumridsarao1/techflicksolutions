import Box from '@mui/material/Box';
import Container from '@mui/material/Container';
import PageHeader from '../components/sections/PageHeader';
import ServiceDirectory from '../components/sections/ServiceDirectory';
import ContactCTA from '../components/sections/ContactCTA';

export default function ServicesPage() {
  return (
    <Box>
      <PageHeader
        title="IT services and digital marketing."
        description="From cloud and applications to paid media and social, every engagement starts with the problem and ends with something you can measure. Open a service to see the problem it solves, how we work, and the value it delivers."
      />

      <Box component="section" sx={{ pt: { xs: 1, md: 1.5 }, pb: { xs: 3, md: 4 } }}>
        <Container maxWidth="lg">
          <ServiceDirectory />
        </Container>
      </Box>

      <ContactCTA />
    </Box>
  );
}
