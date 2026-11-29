import {
  Box,
  Flex,
  Icon,
  Text,
  VStack,
  usePrefersReducedMotion,
} from '@chakra-ui/react';
import React, { useEffect, useState } from 'react';
import { MdAssignment, MdInsights, MdSupportAgent } from 'react-icons/md';
import PortalBrand from 'components/brand/PortalBrand';

const float = '0%, 100% { transform: translateY(0px); } 50% { transform: translateY(-10px); }';

const fadeIn = 'from { opacity: 0; transform: translateY(16px); } to { opacity: 1; transform: translateY(0); }';

const MESSAGES = [
  'Register complaints in seconds',
  'Track investigations easily',
  'See trends on your dashboard',
];

const PILLS = [
  { icon: MdAssignment, label: 'Quick intake' },
  { icon: MdSupportAgent, label: 'Easy follow-up' },
  { icon: MdInsights, label: 'Clear reports' },
];

export default function LoginWelcomePanel() {
  const reduceMotion = usePrefersReducedMotion();
  const [msgIndex, setMsgIndex] = useState(0);

  useEffect(() => {
    if (reduceMotion) return undefined;
    const t = setInterval(() => setMsgIndex((i) => (i + 1) % MESSAGES.length), 3500);
    return () => clearInterval(t);
  }, [reduceMotion]);

  return (
    <Flex
      direction="column"
      justify="center"
      align="center"
      h="100%"
      minH="100vh"
      px="48px"
      py="48px"
      position="relative"
      overflow="hidden"
      bgGradient="linear(160deg, #713454 0%, #87446C 45%, #AD6F96 100%)"
    >
      <Box
        position="absolute"
        inset="0"
        opacity={0.15}
        backgroundImage="radial-gradient(circle at 20% 30%, white 1px, transparent 1px)"
        backgroundSize="32px 32px"
        pointerEvents="none"
      />

      {!reduceMotion && (
        <>
          <Box
            position="absolute"
            top="15%"
            right="12%"
            w="80px"
            h="80px"
            borderRadius="full"
            bg="whiteAlpha.200"
            animation={`${float} 6s ease-in-out infinite`}
          />
          <Box
            position="absolute"
            bottom="20%"
            left="10%"
            w="56px"
            h="56px"
            borderRadius="full"
            bg="whiteAlpha.150"
            animation={`${float} 7s ease-in-out infinite 0.5s`}
          />
        </>
      )}

      <VStack
        spacing="32px"
        position="relative"
        zIndex="1"
        maxW="420px"
        textAlign="center"
        animation={reduceMotion ? undefined : `${fadeIn} 0.7s ease-out`}
      >
        <PortalBrand variant="blend" surface="colored" size="lg" maxW="260px" mx="auto" />

        <VStack spacing="12px">
          <Text
            color="white"
            fontSize={{ md: '2xl', xl: '3xl' }}
            fontWeight="800"
            lineHeight="1.2"
            letterSpacing="-0.02em"
          >
            Customer complaints,
            <br />
            made simple
          </Text>
          <Text
            key={msgIndex}
            color="whiteAlpha.900"
            fontSize="lg"
            fontWeight="500"
            minH="28px"
            animation={reduceMotion ? undefined : `${fadeIn} 0.4s ease-out`}
          >
            {MESSAGES[msgIndex]}
          </Text>
        </VStack>

        <Flex gap="10px" flexWrap="wrap" justify="center">
          {PILLS.map(({ icon, label }) => (
            <Flex
              key={label}
              align="center"
              gap="8px"
              px="16px"
              py="10px"
              borderRadius="full"
              bg="whiteAlpha.200"
              borderWidth="1px"
              borderColor="whiteAlpha.300"
              transition="transform 0.2s ease"
              _hover={{ transform: 'scale(1.03)', bg: 'whiteAlpha.250' }}
            >
              <Icon as={icon} color="white" boxSize="18px" />
              <Text color="white" fontSize="sm" fontWeight="600">
                {label}
              </Text>
            </Flex>
          ))}
        </Flex>
      </VStack>
    </Flex>
  );
}
