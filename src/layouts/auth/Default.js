import { Box, Flex } from '@chakra-ui/react';
import PropTypes from 'prop-types';
import React from 'react';
import LoginBackground from 'components/auth/LoginBackground';
import LoginFooter from 'components/auth/LoginFooter';
import LoginWelcomePanel from 'components/auth/LoginWelcomePanel';

const fadeUp = 'from { opacity: 0; transform: translateY(20px); } to { opacity: 1; transform: translateY(0); }';

function AuthIllustration(props) {
  const { children } = props;

  return (
    <Flex minH="100vh" w="100%" position="relative" overflow="hidden">
      <Box display={{ base: 'none', lg: 'block' }} w="50%" flexShrink={0}>
        <LoginWelcomePanel />
      </Box>

      <Flex
        direction="column"
        w={{ base: '100%', lg: '50%' }}
        minH="100vh"
        position="relative"
        align="center"
        justify="center"
        px={{ base: '20px', sm: '32px', md: '48px' }}
        py={{ base: '32px', md: '40px' }}
        overflowY="auto"
      >
        <LoginBackground />

        <Box
          position="relative"
          zIndex="1"
          w="100%"
          maxW="420px"
          animation={`${fadeUp} 0.55s cubic-bezier(0.22, 1, 0.36, 1)`}
        >
          {children}
        </Box>

        <Box position="relative" zIndex="1" w="100%" maxW="420px" mt="24px">
          <LoginFooter />
        </Box>
      </Flex>
    </Flex>
  );
}

AuthIllustration.propTypes = {
  illustrationBackground: PropTypes.string,
  image: PropTypes.any,
};

export default AuthIllustration;
