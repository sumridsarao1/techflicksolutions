import { useEffect, useRef, useState, type ChangeEvent, type FormEvent } from 'react';
import Alert from '@mui/material/Alert';
import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import Checkbox from '@mui/material/Checkbox';
import Container from '@mui/material/Container';
import FormControl from '@mui/material/FormControl';
import FormControlLabel from '@mui/material/FormControlLabel';
import FormLabel from '@mui/material/FormLabel';
import Link from '@mui/material/Link';
import MenuItem from '@mui/material/MenuItem';
import Paper from '@mui/material/Paper';
import Stack from '@mui/material/Stack';
import TextField from '@mui/material/TextField';
import Typography from '@mui/material/Typography';
import { alpha } from '@mui/material/styles';
import { CheckCircle2, FileText, Mail, Phone } from 'lucide-react';
import PageHeader from '../components/sections/PageHeader';
import { isConfigured, site } from '../data/site';
import { services } from '../data/services';

interface FormState {
  name: string;
  email: string;
  company: string;
  budget: string;
  interestedIn: string[];
  message: string;
}

type FormErrors = Partial<Record<'name' | 'email' | 'message', string>>;

const initialForm: FormState = {
  name: '',
  email: '',
  company: '',
  budget: 'not-sure',
  interestedIn: [],
  message: '',
};

const budgetOptions = [
  { value: 'under-5000', label: 'Under $5K' },
  { value: '5000-10000', label: '$5K to $10K' },
  { value: '10000-25000', label: '$10K to $25K' },
  { value: '25000-50000', label: '$25K to $50K' },
  { value: '50000+', label: '$50K+' },
  { value: 'not-sure', label: 'Not sure yet' },
];

const steps = [
  {
    title: 'You share the problem and context.',
    body: 'Tell us what is not working, what you have tried, and any timeline or budget range. This form prepares an email that you send from your own inbox.',
    icon: Mail,
  },
  {
    title: 'We review the fit.',
    body: 'We look at your current systems or channels and reply with questions or a short call if the work fits.',
    icon: Phone,
  },
  {
    title: 'You get clear next steps.',
    body: 'If we are a good fit, we outline the scope, approach, and what a first phase would cover. Deeper assessments are scoped separately.',
    icon: FileText,
  },
];

export default function Contact() {
  const [formData, setFormData] = useState<FormState>(initialForm);
  const [errors, setErrors] = useState<FormErrors>({});
  const [submitted, setSubmitted] = useState(false);
  const statusHeadingRef = useRef<HTMLHeadingElement>(null);
  const formHeadingRef = useRef<HTMLHeadingElement>(null);
  const shouldFocusStatus = useRef(false);
  const shouldFocusForm = useRef(false);

  useEffect(() => {
    if (!submitted || !shouldFocusStatus.current) return;
    shouldFocusStatus.current = false;
    statusHeadingRef.current?.focus();
  }, [submitted]);

  useEffect(() => {
    if (submitted || !shouldFocusForm.current) return;
    shouldFocusForm.current = false;
    formHeadingRef.current?.focus();
  }, [submitted]);

  const contactEmail = site.contact.email;
  const hasEmail = isConfigured(contactEmail);
  const { phone, instagram, linkedin } = site.contact;
  const hasDirectChannels =
    hasEmail || isConfigured(phone) || isConfigured(instagram) || isConfigured(linkedin);

  const handleFieldChange =
    (field: 'name' | 'email' | 'company' | 'message') =>
    (event: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
      const { value } = event.target;
      setFormData((prev) => ({ ...prev, [field]: value }));
      if (field === 'name' || field === 'email' || field === 'message') {
        setErrors((prev) => ({ ...prev, [field]: undefined }));
      }
    };

  const toggleInterest = (interest: string, checked: boolean) => {
    setFormData((prev) => ({
      ...prev,
      interestedIn: checked
        ? [...prev.interestedIn, interest]
        : prev.interestedIn.filter((item) => item !== interest),
    }));
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const nextErrors: FormErrors = {};
    if (!formData.name.trim()) nextErrors.name = 'Please enter your name.';
    if (!formData.email.trim()) {
      nextErrors.email = 'Please enter your email address.';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email.trim())) {
      nextErrors.email = 'Please enter a valid email address.';
    }
    if (!formData.message.trim()) {
      nextErrors.message = 'Please tell us a little about what you need.';
    }

    setErrors(nextErrors);

    if (Object.keys(nextErrors).length > 0) {
      const firstInvalid = (['name', 'email', 'message'] as const).find(
        (field) => nextErrors[field]
      );
      if (firstInvalid) {
        window.setTimeout(() => document.getElementById(firstInvalid)?.focus(), 0);
      }
      return;
    }

    const budgetLabel =
      budgetOptions.find((option) => option.value === formData.budget)?.label ?? formData.budget;
    const body = [
      `Name: ${formData.name}`,
      `Email: ${formData.email}`,
      `Company: ${formData.company || 'N/A'}`,
      `Budget Range: ${budgetLabel}`,
      `Interested In: ${formData.interestedIn.join(', ') || 'Not specified'}`,
      '',
      'Message:',
      formData.message,
    ].join('\n');

    if (hasEmail) {
      window.location.href = `mailto:${contactEmail}?subject=${encodeURIComponent(
        'Project inquiry for Techflick Solutions'
      )}&body=${encodeURIComponent(body)}`;
    }

    shouldFocusStatus.current = true;
    setSubmitted(true);
  };

  const resetForm = () => {
    setFormData(initialForm);
    setErrors({});
    shouldFocusForm.current = true;
    setSubmitted(false);
  };

  return (
    <Box>
      <PageHeader
        title="Tell us what you're trying to build or grow."
        description="Share your goals, current systems or channels, and budget range. This form prepares an email draft that you send from your own inbox."
      />

      <Box component="section" sx={{ pt: { xs: 1, md: 1.5 }, pb: { xs: 6, md: 9 } }}>
        <Container maxWidth="lg">
          <Box
            sx={{
              display: 'grid',
              gridTemplateColumns: { xs: '1fr', lg: 'minmax(0, 0.82fr) minmax(0, 1.18fr)' },
              gap: { xs: 5, lg: 6 },
              alignItems: 'start',
            }}
          >
            <Box component="section" aria-labelledby="contact-next-heading">
              <Typography
                id="contact-next-heading"
                variant="h2"
                sx={{ fontSize: { xs: '1.5rem', md: '1.75rem' } }}
              >
                What happens next
              </Typography>

              <Stack spacing={2.5} sx={{ mt: 3 }}>
                {steps.map((step) => {
                  const Icon = step.icon;
                  return (
                    <Box
                      key={step.title}
                      sx={{
                        display: 'grid',
                        gridTemplateColumns: 'auto minmax(0, 1fr)',
                        gap: 2,
                      }}
                    >
                      <Box
                        aria-hidden="true"
                        sx={{
                          display: 'grid',
                          placeItems: 'center',
                          width: 44,
                          height: 44,
                          borderRadius: 2,
                          bgcolor: 'tonalAccent',
                          color: 'primary.main',
                        }}
                      >
                        <Icon size={20} />
                      </Box>
                      <Box>
                        <Typography component="h3" variant="h4" sx={{ fontWeight: 600 }}>
                          {step.title}
                        </Typography>
                        <Typography variant="body2" color="text.secondary" sx={{ mt: 0.5 }}>
                          {step.body}
                        </Typography>
                      </Box>
                    </Box>
                  );
                })}
              </Stack>

              {hasDirectChannels && (
                <Box sx={{ mt: 3.5, p: 2.5, borderRadius: 3, bgcolor: 'tonal' }}>
                  <Typography variant="body2" sx={{ fontWeight: 600, color: 'text.primary' }}>
                    Prefer a direct channel?
                  </Typography>
                  <Stack spacing={0.5} sx={{ mt: 1, alignItems: 'flex-start' }}>
                    {hasEmail && (
                      <Link
                        href={`mailto:${contactEmail}`}
                        sx={{
                          display: 'inline-flex',
                          alignItems: 'center',
                          minHeight: 44,
                          overflowWrap: 'anywhere',
                        }}
                      >
                        {contactEmail}
                      </Link>
                    )}
                    {isConfigured(phone) && (
                      <Link
                        href={`tel:${phone.replace(/[^+\d]/g, '')}`}
                        sx={{ display: 'inline-flex', alignItems: 'center', minHeight: 44 }}
                      >
                        {phone}
                      </Link>
                    )}
                    {isConfigured(instagram) && (
                      <Link
                        href={instagram}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label="Instagram (opens in a new tab)"
                        sx={{ display: 'inline-flex', alignItems: 'center', minHeight: 44 }}
                      >
                        Instagram
                      </Link>
                    )}
                    {isConfigured(linkedin) && (
                      <Link
                        href={linkedin}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label="LinkedIn (opens in a new tab)"
                        sx={{ display: 'inline-flex', alignItems: 'center', minHeight: 44 }}
                      >
                        LinkedIn
                      </Link>
                    )}
                  </Stack>
                </Box>
              )}
            </Box>

            <Paper
              elevation={2}
              sx={{
                p: { xs: 2.5, sm: 4 },
                borderRadius: 4,
                border: 1,
                borderColor: 'divider',
                bgcolor: 'background.paper',
              }}
            >
              <Typography
                ref={formHeadingRef}
                component="h2"
                variant="h2"
                tabIndex={-1}
                sx={{
                  fontSize: { xs: '1.5rem', md: '1.75rem' },
                  '&:focus': { outline: 'none' },
                }}
              >
                Send a message
              </Typography>
              <Typography variant="body2" color="text.secondary" sx={{ mt: 1 }}>
                Fields marked with an asterisk are required.
              </Typography>

              {!hasEmail && !submitted && (
                <Alert severity="info" role="status" sx={{ mt: 3 }}>
                  <Typography component="h3" variant="h4" sx={{ fontWeight: 700 }}>
                    The contact form is not live yet
                  </Typography>
                  <Typography variant="body2" color="text.secondary" sx={{ mt: 1 }}>
                    We are still connecting the contact inbox. You can review the form, but a
                    message cannot be sent from this page yet.
                  </Typography>
                </Alert>
              )}

              {submitted ? (
                hasEmail ? (
                  <Alert
                    severity="success"
                    role="status"
                    aria-live="polite"
                    icon={<CheckCircle2 size={22} aria-hidden="true" />}
                    sx={{ mt: 3 }}
                  >
                    <Typography
                      ref={statusHeadingRef}
                      component="h3"
                      variant="h4"
                      tabIndex={-1}
                      sx={{ fontWeight: 700, '&:focus': { outline: 'none' } }}
                    >
                      Your message is ready to send
                    </Typography>
                    <Typography variant="body2" color="text.secondary" sx={{ mt: 1 }}>
                      Your email app should now open with the message prepared. Press send there to
                      deliver it. Nothing leaves this page automatically.
                    </Typography>
                    <Typography variant="body2" color="text.secondary" sx={{ mt: 1 }}>
                      If nothing opened, email{' '}
                      <Link href={`mailto:${contactEmail}`}>{contactEmail}</Link>.
                    </Typography>
                    <Button variant="outlined" size="small" onClick={resetForm} sx={{ mt: 2 }}>
                      Write another message
                    </Button>
                  </Alert>
                ) : (
                  <Alert
                    severity="warning"
                    role="status"
                    aria-live="polite"
                    sx={{ mt: 3 }}
                  >
                    <Typography
                      ref={statusHeadingRef}
                      component="h3"
                      variant="h4"
                      tabIndex={-1}
                      sx={{ fontWeight: 700, '&:focus': { outline: 'none' } }}
                    >
                      The message was not prepared
                    </Typography>
                    <Typography variant="body2" color="text.secondary" sx={{ mt: 1 }}>
                      The contact inbox has not been connected yet. Nothing was sent or opened.
                      Please check back once contact details are available.
                    </Typography>
                    <Button variant="outlined" size="small" onClick={resetForm} sx={{ mt: 2 }}>
                      Back to the form
                    </Button>
                  </Alert>
                )
              ) : (
                <Box
                  component="form"
                  onSubmit={handleSubmit}
                  noValidate
                  sx={{ mt: 3, display: 'grid', gap: 2.5 }}
                >
                  <Box
                    sx={{
                      display: 'grid',
                      gridTemplateColumns: { xs: '1fr', sm: '1fr 1fr' },
                      gap: 2,
                    }}
                  >
                    <TextField
                      id="name"
                      name="name"
                      label="Full name"
                      autoComplete="name"
                      value={formData.name}
                      onChange={handleFieldChange('name')}
                      required
                      fullWidth
                      error={Boolean(errors.name)}
                      helperText={errors.name}
                    />
                    <TextField
                      id="email"
                      name="email"
                      type="email"
                      label="Email"
                      autoComplete="email"
                      value={formData.email}
                      onChange={handleFieldChange('email')}
                      required
                      fullWidth
                      error={Boolean(errors.email)}
                      helperText={errors.email}
                      slotProps={{
                        htmlInput: {
                          inputMode: 'email',
                          autoCapitalize: 'none',
                          spellCheck: false,
                        },
                      }}
                    />
                  </Box>

                  <Box
                    sx={{
                      display: 'grid',
                      gridTemplateColumns: { xs: '1fr', sm: '1fr 1fr' },
                      gap: 2,
                    }}
                  >
                    <TextField
                      id="company"
                      name="company"
                      label="Company"
                      autoComplete="organization"
                      value={formData.company}
                      onChange={handleFieldChange('company')}
                      fullWidth
                    />
                    <TextField
                      select
                      id="budget"
                      name="budget"
                      label="Indicative budget"
                      value={formData.budget}
                      onChange={(event) =>
                        setFormData((prev) => ({ ...prev, budget: event.target.value }))
                      }
                      helperText="A rough range is fine. Choose Not sure yet if you do not have one."
                      fullWidth
                    >
                      {budgetOptions.map((option) => (
                        <MenuItem key={option.value} value={option.value}>
                          {option.label}
                        </MenuItem>
                      ))}
                    </TextField>
                  </Box>

                  <FormControl component="fieldset">
                    <FormLabel
                      component="legend"
                      sx={{ fontSize: '0.875rem', fontWeight: 600, mb: 1 }}
                    >
                      What are you interested in?
                    </FormLabel>
                    <Box
                      sx={{
                        display: 'grid',
                        gridTemplateColumns: { xs: '1fr', sm: '1fr 1fr' },
                        gap: 1,
                      }}
                    >
                      {services.map((service) => {
                        const interest = service.title;
                        const selected = formData.interestedIn.includes(interest);
                        return (
                          <FormControlLabel
                            key={interest}
                            control={
                              <Checkbox
                                checked={selected}
                                onChange={(event) => toggleInterest(interest, event.target.checked)}
                              />
                            }
                            label={interest}
                            sx={(theme) => ({
                              m: 0,
                              minHeight: 48,
                              px: 1.25,
                              border: 1,
                              borderColor: selected
                                ? theme.palette.primary.main
                                : theme.palette.controlBorder,
                              borderRadius: 2,
                              bgcolor: selected
                                ? alpha(theme.palette.primary.main, theme.palette.mode === 'light' ? 0.07 : 0.14)
                                : 'transparent',
                              '&:hover': {
                                borderColor: selected
                                  ? theme.palette.primary.main
                                  : theme.palette.text.secondary,
                              },
                              '&:focus-within': {
                                outline: `3px solid ${theme.palette.primary.main}`,
                                outlineOffset: 2,
                              },
                              '& .MuiFormControlLabel-label': {
                                fontSize: '0.875rem',
                                color: 'text.primary',
                                lineHeight: 1.3,
                              },
                            })}
                          />
                        );
                      })}
                    </Box>
                  </FormControl>

                  <TextField
                    id="message"
                    name="message"
                    label="How can we help?"
                    value={formData.message}
                    onChange={handleFieldChange('message')}
                    required
                    fullWidth
                    multiline
                    minRows={4}
                    error={Boolean(errors.message)}
                    helperText={errors.message}
                  />

                  <Stack
                    direction={{ xs: 'column', sm: 'row' }}
                    spacing={2}
                    sx={{ alignItems: { sm: 'center' } }}
                  >
                    <Button
                      type="submit"
                      variant="contained"
                      size="large"
                      sx={{ flexShrink: 0 }}
                    >
                      Continue in email app
                    </Button>
                    <Typography
                      variant="body2"
                      color="text.secondary"
                      sx={{ fontSize: '0.8125rem', lineHeight: 1.5 }}
                    >
                      Nothing is sent until you press send in your email app.
                    </Typography>
                  </Stack>
                </Box>
              )}
            </Paper>
          </Box>
        </Container>
      </Box>
    </Box>
  );
}
