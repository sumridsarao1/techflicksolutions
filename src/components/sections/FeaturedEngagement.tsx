import Box from '@mui/material/Box';
import Container from '@mui/material/Container';
import EngagementBlueprint from './EngagementBlueprint';
import { featuredProject } from '../../data/work';

export default function FeaturedEngagement() {
  if (!featuredProject) return null;

  return (
    <Box component="section" sx={{ pb: { xs: 6, md: 9 } }}>
      <Container maxWidth="lg">
        <EngagementBlueprint project={featuredProject} />
      </Container>
    </Box>
  );
}
