import Box from '@mui/material/Box';
import Container from '@mui/material/Container';
import EngagementBlueprint from './EngagementBlueprint';
import { featuredEngagement } from '../../data/work';

export default function FeaturedEngagement() {
  if (!featuredEngagement) return null;

  return (
    <Box component="section" sx={{ pb: { xs: 6, md: 9 } }}>
      <Container maxWidth="lg">
        <EngagementBlueprint engagement={featuredEngagement} />
      </Container>
    </Box>
  );
}
