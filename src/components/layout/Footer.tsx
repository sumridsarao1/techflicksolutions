import { Link as RouterLink } from 'react-router-dom';
import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import Container from '@mui/material/Container';
import IconButton from '@mui/material/IconButton';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';
import { Instagram, Linkedin, Mail } from 'lucide-react';
import BrandMark from '../atoms/BrandMark';
import { isConfigured, site } from '../../data/site';

const footerLinks = [
  { name: 'About', href: '/about' },
  { name: 'Services', href: '/services' },
  { name: 'Work', href: '/portfolio' },
  { name: 'Contact', href: '/contact' },
];

export default function Footer() {
  const currentYear = new Date().getFullYear();
  const { email, instagram, linkedin } = site.contact;

  const socialLinks = [
    { name: 'Instagram', href: instagram, icon: Instagram },
    { name: 'LinkedIn', href: linkedin, icon: Linkedin },
  ].filter((link) => isConfigured(link.href));

  const hasChannels = socialLinks.length > 0 || isConfigured(email);

  return (
    <Box component="footer" sx={{ borderTop: 1, borderColor: 'divider', bgcolor: 'background.default' }}>
      <Container maxWidth="lg">
        <Stack
          direction={{ xs: 'column', md: 'row' }}
          spacing={3}
          sx={{
            py: { xs: 4, md: 5 },
            justifyContent: 'space-between',
            alignItems: { md: 'flex-start' },
          }}
        >
          <Box sx={{ maxWidth: 380 }}>
            <Stack direction="row" spacing={1.25} sx={{ alignItems: 'center' }}>
              <BrandMark size={32} />
              <Typography component="span" sx={{ fontWeight: 700, letterSpacing: '-0.025em' }}>
                {site.name}
              </Typography>
            </Stack>
            <Typography variant="body2" color="text.secondary" sx={{ mt: 1.5 }}>
              IT services and digital marketing for growing businesses.
            </Typography>
          </Box>

          <Stack
            component="nav"
            aria-label="Footer"
            direction="row"
            sx={{ flexWrap: 'wrap', columnGap: 0.5, rowGap: 0.5 }}
          >
            {footerLinks.map((link) => (
              <Button
                key={link.name}
                component={RouterLink}
                to={link.href}
                sx={{
                  color: 'text.secondary',
                  fontWeight: 500,
                  '&:hover': { color: 'text.primary' },
                }}
              >
                {link.name}
              </Button>
            ))}
          </Stack>
        </Stack>

        <Stack
          direction={{ xs: 'column', sm: 'row' }}
          spacing={1.5}
          sx={{
            borderTop: 1,
            borderColor: 'divider',
            py: 2.5,
            justifyContent: 'space-between',
            alignItems: { sm: 'center' },
          }}
        >
          <Typography variant="body2" color="text.secondary">
            © {currentYear} {site.name}. All rights reserved.
          </Typography>

          {hasChannels && (
            <Stack direction="row" spacing={0.75} sx={{ alignItems: 'center' }}>
              {socialLinks.map((link) => (
                <IconButton
                  key={link.name}
                  component="a"
                  href={link.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`${link.name} (opens in a new tab)`}
                  title={`${link.name} (opens in a new tab)`}
                >
                  <link.icon size={17} aria-hidden="true" />
                </IconButton>
              ))}
              {isConfigured(email) && (
                <IconButton component="a" href={`mailto:${email}`} aria-label="Email">
                  <Mail size={17} aria-hidden="true" />
                </IconButton>
              )}
            </Stack>
          )}
        </Stack>
      </Container>
    </Box>
  );
}
