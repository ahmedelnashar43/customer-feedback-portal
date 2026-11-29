import React, { useState } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import {
  Alert,
  AlertIcon,
  Box,
  Button,
  Divider,
  Heading,
  HStack,
  Icon,
  Text,
  useColorModeValue,
  useToast,
  VStack,
} from '@chakra-ui/react';
import DefaultAuth from 'layouts/auth/Default';
import LoginFormField from 'components/auth/LoginFormField';
import PortalBrand from 'components/brand/PortalBrand';
import { MdEmail, MdLock, MdOutlineRemoveRedEye } from 'react-icons/md';
import { RiEyeCloseLine } from 'react-icons/ri';
import { FcGoogle } from 'react-icons/fc';
import { useAuth } from 'contexts/AuthContext';

const popIn = 'from { opacity: 0; transform: scale(0.96); } to { opacity: 1; transform: scale(1); }';

function SignIn() {
  const { login, register, loginWithGoogle, googleRedirectError, isAuthenticated, isFirebaseConfigured } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const toast = useToast();

  const textColor = useColorModeValue('navy.800', 'white');
  const textMuted = useColorModeValue('secondaryGray.600', 'secondaryGray.400');
  const cardBg = useColorModeValue('white', 'navy.800');
  const cardBorder = useColorModeValue('gray.100', 'whiteAlpha.100');
  const cardShadow = useColorModeValue(
    '0 14px 44px rgba(81, 36, 62, 0.10), 0 8px 24px rgba(0,0,0,0.06)',
    '0 24px 64px rgba(0, 0, 0, 0.4)',
  );
  const dividerColor = useColorModeValue('gray.200', 'whiteAlpha.200');
  const googleBtnBg = useColorModeValue('white', 'navy.900');
  const googleBtnHover = useColorModeValue('gray.50', 'whiteAlpha.100');

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [show, setShow] = useState(false);
  const [loading, setLoading] = useState(false);
  const [googleLoading, setGoogleLoading] = useState(false);
  const [error, setError] = useState('');
  const [creatingAccount, setCreatingAccount] = useState(false);

  React.useEffect(() => {
    if (isAuthenticated) {
      navigate('/admin/complaint-form', { replace: true });
    }
  }, [isAuthenticated, navigate]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    const result = await (creatingAccount ? register : login)(email, password);
    setLoading(false);
    if (result.success) {
      const from = location.state?.from?.pathname || '/admin/complaint-form';
      navigate(from, { replace: true });
      toast({
        title: 'You’re in!',
        description: 'Welcome to the complaints dashboard.',
        status: 'success',
        duration: 2500,
        isClosable: true,
        position: 'top',
      });
    } else {
      setError(result.error);
    }
  };

  const handleGoogleSignIn = async () => {
    setError('');
    setGoogleLoading(true);
    const result = await loginWithGoogle();
    if (result.redirecting) return;
    setGoogleLoading(false);
    if (result.success) {
      const from = location.state?.from?.pathname || '/admin/complaint-form';
      navigate(from, { replace: true });
      toast({
        title: 'Signed in with Google',
        status: 'success',
        duration: 2500,
        isClosable: true,
        position: 'top',
      });
    } else if (result.error && !result.error.includes('cancelled')) {
      setError(result.error);
    }
  };

  return (
    <DefaultAuth>
      <Box display={{ base: 'flex', lg: 'none' }} justify="center" mb="24px">
        <PortalBrand variant="blend" size="lg" maxW="220px" />
      </Box>

      <Box
        as="form"
        onSubmit={handleSubmit}
        bg={cardBg}
        borderRadius="18px"
        borderWidth="1px"
        borderColor={cardBorder}
        boxShadow={cardShadow}
        p={{ base: '28px', md: '36px' }}
        animation={`${popIn} 0.5s cubic-bezier(0.34, 1.2, 0.64, 1) 0.1s both`}
      >
        <VStack spacing="6px" mb="28px" textAlign="center">
          <Box display={{ base: 'none', lg: 'block' }} mb="8px">
            <PortalBrand variant="blend" size="md" maxW="200px" mx="auto" />
          </Box>
          <Heading
            color={textColor}
            fontSize="2xl"
            fontWeight="800"
            letterSpacing="-0.02em"
          >
            {creatingAccount ? 'Create your workspace' : 'Sign in to your workspace'}
          </Heading>
          <Text color={textMuted} fontSize="md">
            {creatingAccount ? 'Create an account with your email.' : 'Use Google or your email to open your private workspace.'}
          </Text>
        </VStack>

        {!isFirebaseConfigured && (
          <Alert status="warning" mb="20px" borderRadius="14px" fontSize="sm">
            <AlertIcon />
            Firebase is not configured. Copy <strong>.env.example</strong> to <strong>.env</strong>{' '}
            and add your project keys, then restart the app.
          </Alert>
        )}

        {(error || googleRedirectError) && (
          <Alert status="error" mb="20px" borderRadius="14px" variant="subtle" fontSize="sm">
            <AlertIcon />
            {error || googleRedirectError}
          </Alert>
        )}

        <Button
          w="100%"
          h="52px"
          borderRadius="14px"
          fontWeight="600"
          fontSize="md"
          variant="outline"
          borderColor={cardBorder}
          bg={googleBtnBg}
          leftIcon={<Icon as={FcGoogle} boxSize="22px" />}
          mb="20px"
          isLoading={googleLoading}
          loadingText="Connecting..."
          onClick={handleGoogleSignIn}
          type="button"
          isDisabled={!isFirebaseConfigured}
          _hover={{ bg: googleBtnHover }}
        >
          Continue with Google
        </Button>

        <HStack mb="20px">
          <Divider borderColor={dividerColor} />
          <Text fontSize="xs" color={textMuted} whiteSpace="nowrap" px="8px">
            or email
          </Text>
          <Divider borderColor={dividerColor} />
        </HStack>

        <LoginFormField
          id="email"
          label="Email"
          type="email"
          required
          leftIcon={MdEmail}
          placeholder="you@company.com"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          autoComplete="email"
        />

        <LoginFormField
          id="password"
          label="Password"
          required
          leftIcon={MdLock}
          type={show ? 'text' : 'password'}
          placeholder="Your password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          autoComplete={creatingAccount ? 'new-password' : 'current-password'}
          rightElement={
            <Icon
              as={show ? RiEyeCloseLine : MdOutlineRemoveRedEye}
              color={textMuted}
              boxSize="20px"
              cursor="pointer"
              _hover={{ color: 'brand.500' }}
              onClick={() => setShow(!show)}
            />
          }
        />

        <Button
          type="submit"
          w="100%"
          h="52px"
          borderRadius="14px"
          fontWeight="700"
          fontSize="md"
          colorScheme="green"
          bg="brand.500"
          _hover={{
            bg: 'brand.600',
            transform: 'translateY(-2px)',
            boxShadow: '0 12px 28px rgba(81,36,62,0.35)',
          }}
          _active={{ transform: 'translateY(0)' }}
          isLoading={loading}
          loadingText={creatingAccount ? 'Creating account...' : 'Signing in...'}
          transition="all 0.2s ease"
          isDisabled={!isFirebaseConfigured}
        >
          {creatingAccount ? 'Create account' : 'Sign in'}
        </Button>
        <Button
          type="button" variant="link" color="brand.600" mt={5} isDisabled={loading || googleLoading}
          onClick={() => { setCreatingAccount(!creatingAccount); setError(''); }}
        >
          {creatingAccount ? 'Already have an account? Sign in' : 'New here? Create an account'}
        </Button>
      </Box>
    </DefaultAuth>
  );
}

export default SignIn;

