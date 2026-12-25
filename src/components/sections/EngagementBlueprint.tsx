import { Link as RouterLink } from 'react-router-dom';
import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import Chip from '@mui/material/Chip';
import Paper from '@mui/material/Paper';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';
import type { Project } from '../../data/work';

interface EngagementBlueprintProps {
  project: Project;
}

const listReset = {
  m: 0,
  p: 0,
  listStyle: 'none',
};

export function BulletList({ items }: { items: string[] }) {
  return (
    <Box
      component="ul"
      sx={{
        ...listReset,
        mt: 1.25,
        display: 'grid',
        gap: 1,
      }}
    >
      {items.map((item) => (
        <Box
          component="li"
          key={item}
          sx={{
            display: 'grid',
            gridTemplateColumns: 'auto minmax(0, 1fr)',
            gap: 1.25,
            alignItems: 'baseline',
          }}
        >
          <Box
            aria-hidden="true"
            sx={{
              width: 6,
              height: 6,
              borderRadius: '50%',
              bgcolor: 'primary.main',
              transform: 'translateY(-2px)',
            }}
          />
          <Typography variant="body2" color="text.secondary">
            {item}
          </Typography>
        </Box>
      ))}
    </Box>
  );
}

export default function EngagementBlueprint({ project }: EngagementBlueprintProps) {
  const titleId = `${project.slug}-title`;
  const approachId = `${project.slug}-approach`;

  return (
    <Paper
      component="article"
      aria-labelledby={titleId}
      elevation={2}
      sx={{
        p: { xs: 2.5, md: 4.5 },
        borderRadius: 4,
        border: 1,
        borderColor: 'divider',
        bgcolor: 'background.paper',
        display: 'grid',
        gridTemplateColumns: { xs: '1fr', md: 'minmax(0, 0.92fr) minmax(0, 1.08fr)' },
        gap: { xs: 3, md: 5 },
        alignItems: 'start',
      }}
    >
      <Stack spacing={2.5} sx={{ minWidth: 0 }}>
        <Box>
          <Chip
            label={project.category}
            size="small"
            sx={{ bgcolor: 'tonal', color: 'text.secondary' }}
          />
        </Box>

        <Typography
          id={titleId}
          component="h2"
          variant="h2"
          sx={{ fontSize: { xs: '1.625rem', md: '2.25rem' }, maxWidth: 620 }}
        >
          {project.title}
        </Typography>

        <Typography color="text.secondary" sx={{ maxWidth: 620 }}>
          {project.summary}
        </Typography>

        <Box>
          <Typography component="h3" variant="h4" sx={{ fontWeight: 700 }}>
            The problem
          </Typography>
          <Typography variant="body2" color="text.secondary" sx={{ mt: 0.75, maxWidth: 620 }}>
            {project.problem}
          </Typography>
        </Box>

        <Box>
          <Typography component="h3" variant="h4" sx={{ fontWeight: 700 }}>
            What we implemented
          </Typography>
          <BulletList items={project.implemented} />
        </Box>

        <Box>
          <Typography component="h3" variant="h4" sx={{ fontWeight: 700 }}>
            What it does today
          </Typography>
          <BulletList items={project.outcomes} />
        </Box>

        <Box>
          <Button
            variant="outlined"
            component={RouterLink}
            to={`/services#${project.serviceSlug}`}
            sx={{ alignSelf: 'flex-start' }}
          >
            Explore {project.service}
          </Button>
        </Box>
      </Stack>

      <Paper
        elevation={0}
        sx={{
          p: { xs: 2.5, sm: 3.25 },
          borderRadius: 3,
          bgcolor: 'tonal',
          minWidth: 0,
        }}
      >
        <Typography id={approachId} component="h3" variant="h4" sx={{ fontWeight: 700 }}>
          How we built it
        </Typography>

        <Box
          component="ol"
          aria-labelledby={approachId}
          sx={{
            ...listReset,
            mt: 2.25,
          }}
        >
          {project.approach.map((step, index) => (
            <Box
              component="li"
              key={step.title}
              sx={{
                position: 'relative',
                display: 'grid',
                gridTemplateColumns: 'auto minmax(0, 1fr)',
                gap: 1.75,
                pb: index === project.approach.length - 1 ? 0 : 2.5,
                '&:not(:last-of-type)::before': {
                  content: '""',
                  position: 'absolute',
                  left: 5,
                  top: 15,
                  bottom: 0,
                  width: '1px',
                  bgcolor: 'divider',
                },
              }}
            >
              <Box
                aria-hidden="true"
                sx={{
                  position: 'relative',
                  zIndex: 1,
                  width: 11,
                  height: 11,
                  mt: '6px',
                  borderRadius: '50%',
                  bgcolor: 'primary.main',
                  boxShadow: (theme) => `0 0 0 4px ${theme.palette.tonal}`,
                }}
              />
              <Box sx={{ minWidth: 0 }}>
                <Typography
                  component="span"
                  variant="body2"
                  sx={{ display: 'block', fontWeight: 700, color: 'text.primary' }}
                >
                  {step.title}
                </Typography>
                <Typography
                  variant="body2"
                  color="text.secondary"
                  sx={{ mt: 0.5, overflowWrap: 'anywhere' }}
                >
                  {step.detail}
                </Typography>
              </Box>
            </Box>
          ))}
        </Box>

        {project.stack.length > 0 && (
          <Box sx={{ mt: 3, pt: 2.5, borderTop: 1, borderColor: 'divider' }}>
            <Typography component="h3" variant="h4" sx={{ fontWeight: 700 }}>
              Stack
            </Typography>
            <Stack direction="row" sx={{ flexWrap: 'wrap', gap: 1, mt: 1.5 }}>
              {project.stack.map((item) => (
                <Chip
                  key={item}
                  label={item}
                  size="small"
                  variant="outlined"
                  sx={{ borderColor: 'divider', bgcolor: 'background.paper', color: 'text.secondary' }}
                />
              ))}
            </Stack>
          </Box>
        )}
      </Paper>
    </Paper>
  );
}
