import {
  Box,
  Flex,
  HStack,
  Icon,
  SimpleGrid,
  Text,
  VStack,
  usePrefersReducedMotion,
} from '@chakra-ui/react';
import React, { useEffect, useState } from 'react';
import {
  MdAnalytics,
  MdAssignment,
  MdSecurity,
  MdVerified,
} from 'react-icons/md';
import PortalBrand from 'components/brand/PortalBrand';


const shimmer = '0% { background-position: 200% center; } 100% { background-position: -200% center; }';

const fadeUp = 'from { opacity: 0; transform: translateY(20px); } to { opacity: 1; transform: translateY(0); }';

const pulse = '0%, 100% { opacity: 1; } 50% { opacity: 0.5; }';

const MODULES = [
  {
    icon: MdAssignment,
    title: 'Intake',
    desc: 'Structured complaint registration',
  },
  {
    icon: MdSecurity,
    title: 'Investigation',
    desc: 'Root cause & resolution workflow',
  },
  {
    icon: MdAnalytics,
    title: 'Analytics',
    desc: 'KPIs, trends & CSV export',
  },
];

const HIGHLIGHTS = [
  {
    step: '01',
    title: 'Register complaints',
    desc: 'Customer, product & channel data in a guided form',
  },
  {
    step: '02',
    title: 'Investigate & resolve',
    desc: 'Assign teams, document outcomes, close the loop',
  },
  {
    step: '03',
    title: 'Measure & improve',
    desc: 'Dashboards for status, categories, and batch tracking',
  },
];

const TAGLINES = [
  { ar: 'طعم وصحة كل يوم', en: 'Taste & health, every day' },
  { ar: 'جودة تثق بها', en: 'Quality you can trust' },
  { ar: 'رعاية عملاء تستمع', en: 'Customer care that listens' },
];

function LiveClock() {
  const [time, setTime] = useState(() =>
    new Date().toLocaleTimeString('en-SA', { hour: '2-digit', minute: '2-digit' }),
  );

  useEffect(() => {
    const t = setInterval(() => {
      setTime(
        new Date().toLocaleTimeString('en-SA', { hour: '2-digit', minute: '2-digit' }),
      );
    }, 30000);
    return () => clearInterval(t);
  }, []);

  return (
    <Text fontSize="xs" color="whiteAlpha.700" fontWeight="600" fontFamily="mono">
      {time} AST
    </Text>
  );
}

export default function LoginHeroPanel({ compact = false }) {
  const reduceMotion = usePrefersReducedMotion();
  const [taglineIndex, setTaglineIndex] = useState(0);
  const [highlightIndex, setHighlightIndex] = useState(0);

  useEffect(() => {
    if (reduceMotion) return undefined;
    const t1 = setInterval(() => {
      setTaglineIndex((i) => (i + 1) % TAGLINES.length);
    }, 5000);
    const t2 = setInterval(() => {
      setHighlightIndex((i) => (i + 1) % HIGHLIGHTS.length);
    }, 6000);
    return () => {
      clearInterval(t1);
      clearInterval(t2);
    };
  }, [reduceMotion]);

  const tagline = TAGLINES[taglineIndex];
  const active = HIGHLIGHTS[highlightIndex];

  return (
    <Box
      position="relative"
      h={compact ? '240px' : '100%'}
      minH={compact ? '240px' : '100vh'}
      overflow="hidden"
    >

      <Box
        position="absolute"
        inset="0"
        bgGradient="linear(155deg, rgba(56,32,50,0.94) 0%, rgba(113,52,84,0.82) 38%, rgba(81,36,62,0.9) 100%)"
      />
      <Box
        position="absolute"
        inset="0"
        opacity={0.4}
        backgroundImage="linear-gradient(rgba(255,255,255,0.03) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.03) 1px, transparent 1px)"
        backgroundSize="48px 48px"
        pointerEvents="none"
      />

      {!compact && (
        <Flex
          position="absolute"
          top="0"
          left="0"
          right="0"
          zIndex="2"
          px="40px"
          py="28px"
          justify="space-between"
          align="center"
        >
          <HStack spacing="10px">
            <Box
              w="8px"
              h="8px"
              borderRadius="full"
              bg="brand.300"
              animation={reduceMotion ? undefined : `${pulse} 2s ease-in-out infinite`}
            />
            <Text fontSize="xs" color="whiteAlpha.900" fontWeight="600" letterSpacing="0.5px">
              System operational
            </Text>
          </HStack>
          <LiveClock />
        </Flex>
      )}

      <Flex
        position="relative"
        zIndex="1"
        direction="column"
        justify="center"
        align="center"
        h="100%"
        px={compact ? '20px' : { md: '48px', xl: '64px' }}
        py={compact ? '32px' : '80px'}
        textAlign="center"
      >
        {!compact && (
          <Box mb="32px" animation={reduceMotion ? undefined : `${fadeUp} 0.9s ease-out`}>
            <PortalBrand variant="blend" surface="colored" maxW="320px" maxH="130px" w="100%" />
          </Box>
        )}

        <VStack spacing="8px" mb={compact ? '12px' : '20px'} key={taglineIndex}>
          <Text
            color="white"
            fontSize={compact ? '2xl' : { md: '3xl', xl: '4xl' }}
            fontWeight="800"
            letterSpacing="-0.02em"
            lineHeight="1.15"
            animation={reduceMotion ? undefined : `${fadeUp} 0.5s ease-out`}
          >
            {tagline.ar}
          </Text>
          <Text
            color="whiteAlpha.700"
            fontSize={compact ? 'sm' : 'lg'}
            fontWeight="500"
            letterSpacing="0.02em"
          >
            {tagline.en}
          </Text>
        </VStack>

        {!compact && (
          <>
            <Box
              w="100%"
              maxW="460px"
              p="28px"
              borderRadius="24px"
              bg="rgba(255,255,255,0.08)"
              backdropFilter="blur(20px)"
              borderWidth="1px"
              borderColor="rgba(255,255,255,0.18)"
              boxShadow="0 24px 80px rgba(0,0,0,0.25)"
              mb="28px"
              textAlign="left"
              key={highlightIndex}
              animation={reduceMotion ? undefined : `${fadeUp} 0.5s ease-out`}
            >
              <HStack mb="16px" spacing="12px">
                <Flex
                  w="40px"
                  h="40px"
                  borderRadius="12px"
                  bg="whiteAlpha.200"
                  align="center"
                  justify="center"
                >
                  <Text color="white" fontWeight="800" fontSize="sm">
                    {active.step}
                  </Text>
                </Flex>
                <Box flex="1">
                  <Text
                    fontSize="xs"
                    color="brand.200"
                    fontWeight="700"
                    textTransform="uppercase"
                    letterSpacing="1.2px"
                  >
                    Workflow
                  </Text>
                  <Text color="white" fontSize="lg" fontWeight="700">
                    {active.title}
                  </Text>
                </Box>
              </HStack>
              <Text color="whiteAlpha.800" fontSize="sm" lineHeight="1.7" mb="16px">
                {active.desc}
              </Text>
              <Flex gap="6px">
                {HIGHLIGHTS.map((_, i) => (
                  <Box
                    key={i}
                    flex={i === highlightIndex ? 2 : 1}
                    h="3px"
                    borderRadius="full"
                    bg={i === highlightIndex ? 'white' : 'whiteAlpha.300'}
                    transition="all 0.4s cubic-bezier(0.4, 0, 0.2,  1)"
                  />
                ))}
              </Flex>
            </Box>

            <SimpleGrid columns={3} gap="14px" w="100%" maxW="460px" mb="28px">
              {MODULES.map(({ icon, title, desc }) => (
                <Box
                  key={title}
                  p="16px"
                  borderRadius="16px"
                  bg="rgba(0,0,0,0.25)"
                  borderWidth="1px"
                  borderColor="whiteAlpha.200"
                  textAlign="left"
                  transition="transform 0.2s ease, background 0.2s ease"
                  _hover={{
                    transform: 'translateY(-2px)',
                    bg: 'rgba(0,0,0,0.35)',
                  }}
                >
                  <Icon as={icon} color="brand.200" boxSize="22px" mb="10px" />
                  <Text color="white" fontSize="sm" fontWeight="700" mb="4px">
                    {title}
                  </Text>
                  <Text color="whiteAlpha.600" fontSize="xs" lineHeight="1.4">
                    {desc}
                  </Text>
                </Box>
              ))}
            </SimpleGrid>

            <HStack
              spacing="20px"
              mb="28px"
              flexWrap="wrap"
              justify="center"
              opacity={0.9}
            >
              <HStack spacing="6px">
                <Icon as={MdVerified} color="brand.200" boxSize="16px" />
                <Text fontSize="xs" color="whiteAlpha.800" fontWeight="600">
                  Encrypted session
                </Text>
              </HStack>
              <HStack spacing="6px">
                <Icon as={MdSecurity} color="brand.200" boxSize="16px" />
                <Text fontSize="xs" color="whiteAlpha.800" fontWeight="600">
                  Role-based access
                </Text>
              </HStack>
            </HStack>

          </>
        )}

        {compact && (
          <Text color="whiteAlpha.800" fontSize="sm" maxW="300px">
            Enterprise complaints management for Customer Feedback
          </Text>
        )}
      </Flex>

      {!compact && (
        <Box
          position="absolute"
          bottom="0"
          left="0"
          right="0"
          h="4px"
          bgGradient="linear(90deg, transparent, rgba(255,255,255,0.4), transparent)"
          backgroundSize="200% 100%"
          animation={reduceMotion ? undefined : `${shimmer} 4s linear infinite`}
        />
      )}
    </Box>
  );
}
