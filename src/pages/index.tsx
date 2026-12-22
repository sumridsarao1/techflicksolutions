import Box from '@mui/material/Box';
import HeroSection from '../components/sections/HeroSection';
import ServicesGrid from '../components/sections/ServicesGrid';
import FeaturedEngagement from '../components/sections/FeaturedEngagement';
import TestimonialSlider from '../components/sections/TestimonialSlider';
import ContactCTA from '../components/sections/ContactCTA';

export default function Home() {
  return (
    <Box>
      <HeroSection />
      <ServicesGrid />
      <FeaturedEngagement />
      <TestimonialSlider />
      <ContactCTA />
    </Box>
  );
}
