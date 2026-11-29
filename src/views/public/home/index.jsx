import { useState } from 'react';
import {
  Box, Button, FormControl, FormLabel, Input, Menu, MenuButton, MenuItem,
  MenuList, Select, SimpleGrid, Stack, Textarea, useColorModeValue, useToast,
} from '@chakra-ui/react';
import { useNavigate, useParams } from 'react-router-dom';
import { MdLanguage } from 'react-icons/md';
import PortalBrand from 'components/brand/PortalBrand';
import { useLanguage } from 'contexts/LanguageContext';
import { useAuth } from 'contexts/AuthContext';
import { savePublicSubmission } from 'services/publicComplaints';
import { LANGUAGE_NAMES, t } from 'utils/i18n';
import ProductCarousel from './ProductCarousel';
import './landing.css';

const emptyForm = {
  type: 'complaint',
  name: '',
  phone: '',
  email: '',
  address: '',
  location: '',
  message: '',
  attachmentLinks: '',
};

const fields = [
  { key: 'name', label: 'fullName', maxLength: 200, autoComplete: 'name', required: true },
  { key: 'phone', label: 'phone', maxLength: 60, type: 'tel', autoComplete: 'tel', required: true },
  { key: 'email', label: 'email', maxLength: 254, type: 'email', autoComplete: 'email' },
  { key: 'location', label: 'location', maxLength: 200 },
  { key: 'address', label: 'address', maxLength: 500, autoComplete: 'street-address' },
];

export default function PublicHome() {
  const { language, setLanguage } = useLanguage();
  const navigate = useNavigate();
  const { workspaceId } = useParams();
  const { isAuthenticated } = useAuth();
  const workspacePath = isAuthenticated ? '/admin/complaint-form' : '/auth/sign-in';
  const toast = useToast();
  const [form, setForm] = useState(emptyForm);
  const [submitting, setSubmitting] = useState(false);
  const appearance = useColorModeValue('light', 'dark');
  const fieldBackground = useColorModeValue('cream.50', 'navy.900');
  const fieldBorder = useColorModeValue('cream.200', 'navy.600');
  const label = (key) => t(`landing.${key}`, language);
  const set = (key, value) => setForm((previous) => ({ ...previous, [key]: value }));
  const controlStyle = {
    bg: fieldBackground,
    borderColor: fieldBorder,
    borderRadius: '8px',
    focusBorderColor: 'brand.500',
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!form.name.trim() || !form.phone.trim() || !form.message.trim()) {
      toast({
        title: t('common.error', language),
        description: t('complaint.requiredFieldsMissing', language),
        status: 'warning',
        duration: 4000,
        isClosable: true,
      });
      return;
    }

    setSubmitting(true);

    try {
      await savePublicSubmission(workspaceId, form);

      setForm(emptyForm);

      toast({
        title: t('complaint.complaintRegistered', language),
        description: t('complaint.complaintRegisteredDesc', language),
        status: 'success',
        duration: 5000,
        isClosable: true,
      });
    } catch (err) {
      console.error(err);
      toast({
        title: t('common.error', language),
        description: err.message || 'Submission failed',
        status: 'error',
        duration: 5000,
        isClosable: true,
      });
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <Box className="dairy-landing" data-theme={appearance} dir={language === 'en' ? 'ltr' : 'rtl'}>
      <header className="dairy-header">
        <div className="dairy-container dairy-header__inner">
          <PortalBrand surface="colored" size="sm" />
          <div className="dairy-header__controls">
            <Menu>
              <MenuButton as={Button} className="dairy-language" size="sm" leftIcon={<MdLanguage />}>
                {LANGUAGE_NAMES[language]}
              </MenuButton>
              <MenuList>
                {Object.entries(LANGUAGE_NAMES).map(([code, name]) => (
                  <MenuItem key={code} onClick={() => setLanguage(code)}>{name}</MenuItem>
                ))}
              </MenuList>
            </Menu>
            <Button className="dairy-staff" size="sm" onClick={() => navigate(workspacePath)}>
              {isAuthenticated ? 'My workspace' : 'Sign in'}
            </Button>
          </div>
        </div>
      </header>

      <main>
        <ProductCarousel
          language={language}
          actionHref={workspaceId ? '#complaint-form' : workspacePath}
          actionLabel={workspaceId ? label('getStarted') : isAuthenticated ? 'Open my workspace' : 'Get started'}
        />

        {workspaceId && <section className="dairy-feedback" id="complaint-form" aria-labelledby="feedback-title">
          <div className="dairy-container dairy-feedback__inner">
            <div className="dairy-feedback__intro">
              <h2 id="feedback-title">{label('formTitle')}</h2>
              <p>{label('formSubtitle')}</p>
            </div>
            <form className="dairy-feedback__form" onSubmit={handleSubmit}>
              <Stack spacing={5}>
                <FormControl isRequired>
                  <FormLabel>{label('feedbackType')}</FormLabel>
                  <Select {...controlStyle} value={form.type} onChange={(e) => set('type', e.target.value)}>
                    <option value="complaint">{label('typeComplaint')}</option>
                    <option value="suggestion">{label('typeSuggestion')}</option>
                  </Select>
                </FormControl>
                <SimpleGrid columns={{ base: 1, md: 2 }} gap={5}>
                  {fields.map(({ key, label: fieldLabel, maxLength, type, autoComplete, required }) => (
                    <FormControl key={key} isRequired={required} gridColumn={key === 'address' ? '1 / -1' : undefined}>
                      <FormLabel>{label(fieldLabel)}</FormLabel>
                      <Input
                        {...controlStyle}
                        type={type}
                        autoComplete={autoComplete}
                        maxLength={maxLength}
                        value={form[key]}
                        onChange={(e) => set(key, e.target.value)}
                      />
                    </FormControl>
                  ))}
                </SimpleGrid>
                <FormControl isRequired>
                  <FormLabel>{label('message')}</FormLabel>
                  <Textarea
                    {...controlStyle}
                    minH="130px"
                    placeholder={label('messagePlaceholder')}
                    maxLength={5000}
                    value={form.message}
                    onChange={(e) => set('message', e.target.value)}
                  />
                </FormControl>
                <FormControl>
                  <FormLabel>{label('attachments')}</FormLabel>
                  <Input
                    {...controlStyle}
                    placeholder="https://example.com/image.jpg"
                    maxLength={2000}
                    value={form.attachmentLinks}
                    onChange={(e) => set('attachmentLinks', e.target.value)}
                  />
                </FormControl>
                <Button
                  type="submit"
                  alignSelf={{ base: 'stretch', sm: 'flex-start' }}
                  variant="brand"
                  size="lg"
                  isLoading={submitting}
                  loadingText={label('submitting')}
                >
                  {label('submit')}
                </Button>
              </Stack>
            </form>
          </div>
        </section>}
      </main>
      <footer className="dairy-footer">
        <div className="dairy-container">Customer Feedback</div>
      </footer>
    </Box>
  );
}
