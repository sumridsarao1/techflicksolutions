import { alpha, createTheme, type Theme } from '@mui/material/styles';

export type ThemeMode = 'light' | 'dark';

declare module '@mui/material/styles' {
  interface Palette {
    tonal: string;
    tonalAccent: string;
    controlBorder: string;
  }
  interface PaletteOptions {
    tonal?: string;
    tonalAccent?: string;
    controlBorder?: string;
  }
}

const fontFamily = '"Archivo", system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif';

function buildShadows(mode: ThemeMode): Theme['shadows'] {
  const rgb = mode === 'light' ? '15, 23, 42' : '0, 0, 0';
  return [
    'none',
    ...Array.from({ length: 24 }, (_, index) => {
      const elevation = index + 1;
      const y = Math.min(2 + elevation * 3, 24);
      const blur = Math.min(6 + elevation * 8, 64);
      const opacity =
        mode === 'light'
          ? Math.min(0.05 + elevation * 0.015, 0.18)
          : Math.min(0.24 + elevation * 0.03, 0.5);
      return `0px ${y}px ${blur}px rgba(${rgb}, ${opacity})`;
    }),
  ] as Theme['shadows'];
}

const lightPalette = {
  primary: {
    main: '#2251F5',
    dark: '#1740D1',
    light: '#5B7CFF',
    contrastText: '#FFFFFF',
  },
  secondary: {
    main: '#EEF1F6',
    dark: '#E2E8F0',
    light: '#F6F8FB',
    contrastText: '#10141F',
  },
  background: {
    default: '#F6F7F9',
    paper: '#FFFFFF',
  },
  text: {
    primary: '#10141F',
    secondary: '#4B5568',
    disabled: '#8A93A5',
  },
  divider: '#DCE2EC',
  controlBorder: '#758093',
  success: {
    main: '#0E7A55',
    light: '#DDF3E9',
    dark: '#0A5C40',
    contrastText: '#FFFFFF',
  },
  error: {
    main: '#B42318',
    light: '#FDE8E6',
    dark: '#8F1B12',
    contrastText: '#FFFFFF',
  },
  tonal: '#EEF1F6',
  tonalAccent: '#E8EEFF',
  action: {
    active: 'rgba(16, 20, 31, 0.1)',
    hover: 'rgba(16, 20, 31, 0.05)',
    selected: 'rgba(34, 81, 245, 0.09)',
    focus: 'rgba(34, 81, 245, 0.24)',
  },
};

const darkPalette = {
  primary: {
    main: '#6E8BFF',
    dark: '#8CA2FF',
    light: '#A6B7FF',
    contrastText: '#08102A',
  },
  secondary: {
    main: '#151C2E',
    dark: '#1B2438',
    light: '#1E2940',
    contrastText: '#F4F6FB',
  },
  background: {
    default: '#0B0E18',
    paper: '#111625',
  },
  text: {
    primary: '#F4F6FB',
    secondary: '#B6BFD0',
    disabled: '#7B869C',
  },
  divider: '#252E44',
  controlBorder: '#7B869C',
  success: {
    main: '#34D399',
    light: '#122C24',
    dark: '#6EE7B7',
    contrastText: '#052E20',
  },
  error: {
    main: '#FCA5A5',
    light: '#321A1A',
    dark: '#FECACA',
    contrastText: '#3A0B0B',
  },
  tonal: '#141B2C',
  tonalAccent: '#17233D',
  action: {
    active: 'rgba(244, 246, 251, 0.1)',
    hover: 'rgba(244, 246, 251, 0.06)',
    selected: 'rgba(110, 139, 255, 0.14)',
    focus: 'rgba(110, 139, 255, 0.35)',
  },
};

export function buildTheme(mode: ThemeMode) {
  const palette = mode === 'light' ? lightPalette : darkPalette;

  return createTheme({
    palette: {
      mode,
      ...palette,
    },
    shape: {
      borderRadius: 12,
    },
    spacing: 8,
    shadows: buildShadows(mode),
    typography: {
      fontFamily,
      h1: {
        fontFamily,
        fontWeight: 700,
        fontSize: 'clamp(2.25rem, 4.8vw, 3.5rem)',
        lineHeight: 1.06,
        letterSpacing: '-0.045em',
        overflowWrap: 'anywhere',
      },
      h2: {
        fontFamily,
        fontWeight: 700,
        fontSize: 'clamp(1.75rem, 3vw, 2.5rem)',
        lineHeight: 1.12,
        letterSpacing: '-0.035em',
        overflowWrap: 'anywhere',
      },
      h3: {
        fontFamily,
        fontWeight: 700,
        fontSize: 'clamp(1.25rem, 2vw, 1.5rem)',
        lineHeight: 1.25,
        letterSpacing: '-0.025em',
        overflowWrap: 'anywhere',
      },
      h4: {
        fontFamily,
        fontWeight: 600,
        fontSize: '1.0625rem',
        lineHeight: 1.35,
        letterSpacing: '-0.015em',
        overflowWrap: 'anywhere',
      },
      body1: {
        fontSize: '1rem',
        lineHeight: 1.65,
        letterSpacing: '-0.005em',
      },
      body2: {
        fontSize: '0.9375rem',
        lineHeight: 1.6,
        letterSpacing: '-0.003em',
      },
      button: {
        fontFamily,
        fontWeight: 600,
        fontSize: '0.9375rem',
        letterSpacing: '-0.01em',
        textTransform: 'none',
      },
      subtitle1: {
        fontWeight: 600,
        letterSpacing: '-0.01em',
      },
    },
    components: {
      MuiCssBaseline: {
        styleOverrides: {
          html: {
            scrollBehavior: 'smooth',
          },
          body: {
            WebkitFontSmoothing: 'antialiased',
            MozOsxFontSmoothing: 'grayscale',
            textRendering: 'optimizeLegibility',
          },
          '::selection': {
            backgroundColor: alpha(palette.primary.main, 0.22),
          },
          '@media (prefers-reduced-motion: reduce)': {
            html: {
              scrollBehavior: 'auto',
            },
            '*, *::before, *::after': {
              animationDuration: '0.01ms !important',
              animationIterationCount: '1 !important',
              transitionDuration: '0.01ms !important',
              scrollBehavior: 'auto !important',
            },
          },
        },
      },
      MuiContainer: {
        styleOverrides: {
          root: ({ theme }) => ({
            paddingLeft: theme.spacing(2.5),
            paddingRight: theme.spacing(2.5),
            [theme.breakpoints.up('sm')]: {
              paddingLeft: theme.spacing(4),
              paddingRight: theme.spacing(4),
            },
          }),
        },
      },
      MuiPaper: {
        styleOverrides: {
          root: {
            backgroundImage: 'none',
          },
        },
      },
      MuiButton: {
        defaultProps: {
          disableElevation: true,
        },
        styleOverrides: {
          root: ({ theme }) => ({
            minHeight: 44,
            borderRadius: 10,
            paddingLeft: theme.spacing(2.25),
            paddingRight: theme.spacing(2.25),
            whiteSpace: 'normal',
            lineHeight: 1.2,
            boxShadow: 'none',
            '&:hover': {
              boxShadow: 'none',
            },
            '&:focus-visible': {
              outline: `3px solid ${theme.palette.primary.main}`,
              outlineOffset: 2,
            },
          }),
          sizeLarge: ({ theme }) => ({
            minHeight: 48,
            paddingLeft: theme.spacing(3),
            paddingRight: theme.spacing(3),
            fontSize: '1rem',
          }),
          sizeSmall: {
            minHeight: 44,
            paddingLeft: 14,
            paddingRight: 14,
          },
          text: ({ theme }) => ({
            paddingLeft: theme.spacing(1.5),
            paddingRight: theme.spacing(1.5),
            '&:hover': {
              backgroundColor: theme.palette.action.hover,
            },
          }),
          outlined: ({ theme }) => ({
            borderColor: theme.palette.controlBorder,
            color: theme.palette.text.primary,
            backgroundColor: theme.palette.background.paper,
            '&:hover': {
              borderColor: theme.palette.text.primary,
              backgroundColor: theme.palette.action.hover,
            },
          }),
          contained: ({ theme }) => ({
            '&:hover': {
              backgroundColor: theme.palette.primary.dark,
            },
          }),
        },
      },
      MuiIconButton: {
        styleOverrides: {
          root: ({ theme }) => ({
            width: 44,
            height: 44,
            borderRadius: 10,
            border: `1px solid ${theme.palette.controlBorder}`,
            color: theme.palette.text.primary,
            '&:hover': {
              backgroundColor: theme.palette.action.hover,
              borderColor: theme.palette.text.secondary,
            },
            '&:focus-visible': {
              outline: `3px solid ${theme.palette.primary.main}`,
              outlineOffset: 2,
            },
          }),
        },
      },
      MuiToggleButton: {
        styleOverrides: {
          root: ({ theme }) => ({
            minHeight: 44,
            borderRadius: 999,
            paddingLeft: theme.spacing(2.25),
            paddingRight: theme.spacing(2.25),
            border: `1px solid ${theme.palette.controlBorder}`,
            color: theme.palette.text.secondary,
            fontWeight: 500,
            fontSize: '0.875rem',
            textTransform: 'none',
            '&:hover': {
              backgroundColor: theme.palette.action.hover,
              color: theme.palette.text.primary,
            },
            '&.Mui-selected': {
              backgroundColor: theme.palette.primary.main,
              borderColor: theme.palette.primary.main,
              color: theme.palette.primary.contrastText,
              fontWeight: 600,
              '&:hover': {
                backgroundColor: theme.palette.primary.main,
                color: theme.palette.primary.contrastText,
              },
            },
            '&:focus-visible': {
              outline: `3px solid ${theme.palette.primary.main}`,
              outlineOffset: 2,
            },
          }),
        },
      },
      MuiChip: {
        styleOverrides: {
          root: {
            borderRadius: 999,
            fontWeight: 500,
            fontSize: '0.8125rem',
            textTransform: 'none',
          },
          label: {
            paddingLeft: 10,
            paddingRight: 10,
          },
          sizeSmall: {
            height: 'auto',
            minHeight: 28,
            fontSize: '0.75rem',
          },
        },
      },
      MuiAccordion: {
        defaultProps: {
          disableGutters: true,
          elevation: 0,
        },
        styleOverrides: {
          root: {
            backgroundImage: 'none',
            '&:before': {
              display: 'none',
            },
          },
        },
      },
      MuiAccordionSummary: {
        styleOverrides: {
          root: ({ theme }) => ({
            minHeight: 64,
            '&.Mui-expanded': {
              minHeight: 64,
            },
            '&.Mui-focusVisible': {
              outline: `3px solid ${theme.palette.primary.main}`,
              outlineOffset: -3,
            },
            '& .MuiAccordionSummary-expandIconWrapper': {
              color: theme.palette.text.secondary,
            },
          }),
          content: {
            marginTop: 16,
            marginBottom: 16,
          },
        },
      },
      MuiAccordionDetails: {
        styleOverrides: {
          root: {
            padding: '0 24px 24px',
          },
        },
      },
      MuiOutlinedInput: {
        styleOverrides: {
          root: ({ theme }) => ({
            borderRadius: 10,
            backgroundColor: theme.palette.background.paper,
            '& .MuiOutlinedInput-notchedOutline': {
              borderColor: theme.palette.controlBorder,
            },
            '&:hover .MuiOutlinedInput-notchedOutline': {
              borderColor: theme.palette.text.secondary,
            },
            '&.Mui-focused .MuiOutlinedInput-notchedOutline': {
              borderWidth: 2,
              borderColor: theme.palette.primary.main,
            },
          }),
        },
      },
      MuiInputLabel: {
        styleOverrides: {
          root: ({ theme }) => ({
            color: theme.palette.text.secondary,
            '&.Mui-focused': {
              color: theme.palette.primary.main,
            },
          }),
        },
      },
      MuiFormLabel: {
        styleOverrides: {
          root: ({ theme }) => ({
            color: theme.palette.text.primary,
            '&.Mui-focused': {
              color: theme.palette.text.primary,
            },
          }),
        },
      },
      MuiAlert: {
        styleOverrides: {
          root: {
            borderRadius: 12,
            alignItems: 'flex-start',
            paddingTop: 14,
            paddingBottom: 14,
          },
          icon: {
            paddingTop: 2,
          },
        },
      },
      MuiLink: {
        styleOverrides: {
          root: ({ theme }) => ({
            fontWeight: 600,
            color: theme.palette.primary.main,
            textUnderlineOffset: 3,
            '&:focus-visible': {
              outline: `3px solid ${theme.palette.primary.main}`,
              outlineOffset: 2,
              borderRadius: 4,
            },
          }),
        },
      },
    },
  });
}
