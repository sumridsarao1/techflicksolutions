import { useEffect, useRef, useState } from 'react';
import { Link as RouterLink, useLocation } from 'react-router-dom';
import AppBar from '@mui/material/AppBar';
import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import Container from '@mui/material/Container';
import Drawer from '@mui/material/Drawer';
import IconButton from '@mui/material/IconButton';
import Stack from '@mui/material/Stack';
import Toolbar from '@mui/material/Toolbar';
import Typography from '@mui/material/Typography';
import { alpha, useTheme as useMuiTheme } from '@mui/material/styles';
import useMediaQuery from '@mui/material/useMediaQuery';
import { Menu, Moon, Sun, X } from 'lucide-react';
import { useTheme } from '../../hooks/useTheme';
import { site } from '../../data/site';
import BrandMark from '../atoms/BrandMark';

const navigation = [
  { name: 'Home', href: '/', end: true },
  { name: 'About', href: '/about', end: false },
  { name: 'Services', href: '/services', end: false },
  { name: 'Work', href: '/portfolio', end: false },
  { name: 'Contact', href: '/contact', end: false },
];

function isActiveRoute(pathname: string, href: string, end: boolean) {
  return end ? pathname === href : pathname === href || pathname.startsWith(`${href}/`);
}

export default function Header() {
  const [drawerOpen, setDrawerOpen] = useState(false);
  const restoreFocusOnClose = useRef(false);
  const menuButtonRef = useRef<HTMLButtonElement>(null);
  const { pathname } = useLocation();
  const { theme, toggleTheme } = useTheme();
  const muiTheme = useMuiTheme();
  const isDesktop = useMediaQuery(muiTheme.breakpoints.up('md'));
  const themeLabel = theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode';

  useEffect(() => {
    restoreFocusOnClose.current = false;
    setDrawerOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (isDesktop) {
      restoreFocusOnClose.current = false;
      setDrawerOpen(false);
    }
  }, [isDesktop]);

  useEffect(() => {
    if (drawerOpen || !restoreFocusOnClose.current) return;
    const timer = window.setTimeout(() => {
      restoreFocusOnClose.current = false;
      menuButtonRef.current?.focus();
    }, 300);
    return () => window.clearTimeout(timer);
  }, [drawerOpen]);

  const closeDrawer = () => {
    restoreFocusOnClose.current = false;
    setDrawerOpen(false);
  };

  const closeDrawerAndRestoreFocus = () => {
    restoreFocusOnClose.current = true;
    setDrawerOpen(false);
  };

  return (
    <>
      <AppBar
        position="sticky"
        sx={(currentTheme) => ({
          bgcolor: alpha(currentTheme.palette.background.default, 0.88),
          backdropFilter: 'saturate(180%) blur(12px)',
          borderBottom: `1px solid ${currentTheme.palette.divider}`,
          boxShadow: 'none',
        })}
      >
        <Container maxWidth="lg">
          <Toolbar disableGutters sx={{ minHeight: { xs: 64, md: 72 }, gap: { xs: 1, md: 2 } }}>
            <Box
              component={RouterLink}
              to="/"
              aria-label={`${site.name} home`}
              sx={(currentTheme) => ({
                display: 'inline-flex',
                alignItems: 'center',
                gap: 1.25,
                minHeight: 44,
                minWidth: 0,
                mr: 'auto',
                color: 'text.primary',
                textDecoration: 'none',
                borderRadius: 2,
                '&:focus-visible': {
                  outline: `3px solid ${currentTheme.palette.primary.main}`,
                  outlineOffset: 4,
                },
              })}
            >
              <BrandMark size={36} />
              <Typography
                component="span"
                sx={{
                  fontWeight: 700,
                  fontSize: { xs: '0.9375rem', sm: '1.0625rem' },
                  letterSpacing: '-0.025em',
                  lineHeight: 1.1,
                  whiteSpace: 'normal',
                  overflowWrap: 'anywhere',
                }}
              >
                {site.name}
              </Typography>
            </Box>

            <Stack
              component="nav"
              aria-label="Primary"
              direction="row"
              spacing={0.5}
              sx={{ display: { xs: 'none', md: 'flex' }, alignItems: 'center' }}
            >
              {navigation.map((item) => {
                const active = isActiveRoute(pathname, item.href, item.end);
                return (
                  <Button
                    key={item.name}
                    component={RouterLink}
                    to={item.href}
                    aria-current={active ? 'page' : undefined}
                    sx={{
                      px: 1.75,
                      color: active ? 'text.primary' : 'text.secondary',
                      bgcolor: active ? 'action.selected' : 'transparent',
                      fontWeight: active ? 600 : 500,
                      '&:hover': {
                        bgcolor: active ? 'action.selected' : 'action.hover',
                        color: 'text.primary',
                      },
                    }}
                  >
                    {item.name}
                  </Button>
                );
              })}
            </Stack>

            <Stack
              direction="row"
              spacing={1}
              sx={{ display: { xs: 'none', md: 'flex' }, alignItems: 'center' }}
            >
              <IconButton
                onClick={toggleTheme}
                aria-label="Dark mode"
                aria-pressed={theme === 'dark'}
                title={themeLabel}
              >
                {theme === 'dark' ? <Sun size={18} aria-hidden="true" /> : <Moon size={18} aria-hidden="true" />}
              </IconButton>
              <Button variant="contained" component={RouterLink} to="/contact">
                Get in touch
              </Button>
            </Stack>

            <Stack
              direction="row"
              spacing={0.75}
              sx={{ display: { xs: 'flex', md: 'none' }, alignItems: 'center' }}
            >
              <IconButton
                onClick={toggleTheme}
                aria-label="Dark mode"
                aria-pressed={theme === 'dark'}
                title={themeLabel}
              >
                {theme === 'dark' ? <Sun size={18} aria-hidden="true" /> : <Moon size={18} aria-hidden="true" />}
              </IconButton>
              <IconButton
                ref={menuButtonRef}
                aria-label="Open menu"
                aria-expanded={drawerOpen}
                aria-controls="mobile-navigation"
                onClick={() => setDrawerOpen(true)}
              >
                <Menu size={20} aria-hidden="true" />
              </IconButton>
            </Stack>
          </Toolbar>
        </Container>
      </AppBar>

      <Drawer
        anchor="right"
        open={drawerOpen}
        onClose={closeDrawerAndRestoreFocus}
        slotProps={{
          paper: {
            id: 'mobile-navigation',
            sx: {
              width: { xs: 'min(320px, 86vw)', sm: 340 },
              bgcolor: 'background.paper',
              backgroundImage: 'none',
            },
          },
        }}
      >
        <Box sx={{ display: 'flex', flexDirection: 'column', minHeight: '100%', p: 2.5 }}>
          <Stack direction="row" sx={{ mb: 2.5, alignItems: 'center', justifyContent: 'space-between' }}>
            <Stack direction="row" spacing={1.25} sx={{ alignItems: 'center' }}>
              <BrandMark size={32} />
              <Typography component="span" sx={{ fontWeight: 700, letterSpacing: '-0.025em' }}>
                {site.name}
              </Typography>
            </Stack>
            <IconButton aria-label="Close menu" onClick={closeDrawerAndRestoreFocus}>
              <X size={20} aria-hidden="true" />
            </IconButton>
          </Stack>

          <Stack component="nav" aria-label="Mobile" spacing={0.5} sx={{ flex: 1 }}>
            {navigation.map((item) => {
              const active = isActiveRoute(pathname, item.href, item.end);
              return (
                <Button
                  key={item.name}
                  component={RouterLink}
                  to={item.href}
                  onClick={closeDrawer}
                  aria-current={active ? 'page' : undefined}
                  fullWidth
                  sx={{
                    justifyContent: 'flex-start',
                    px: 2,
                    minHeight: 48,
                    fontSize: '1rem',
                    color: active ? 'primary.main' : 'text.primary',
                    bgcolor: active ? 'action.selected' : 'transparent',
                    '&:hover': { bgcolor: 'action.hover' },
                  }}
                >
                  {item.name}
                </Button>
              );
            })}
          </Stack>

          <Button
            variant="contained"
            size="large"
            component={RouterLink}
            to="/contact"
            onClick={closeDrawer}
            fullWidth
          >
            Get in touch
          </Button>
        </Box>
      </Drawer>
    </>
  );
}
