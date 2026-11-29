import { Box, useColorModeValue } from '@chakra-ui/react';
import React from 'react';

const float1 = '0%, 100% { transform: translate(0, 0) scale(1); } 50% { transform: translate(12px, -18px) scale(1.06); }';

const float2 = '0%, 100% { transform: translate(0, 0) scale(1); } 50% { transform: translate(-16px, 12px) scale(1.04); }';

const float3 = '0%, 100% { transform: translate(-50%, 0) scale(1); opacity: 0.4; } 50% { transform: translate(-50%, -12px) scale(1.08); opacity: 0.55; }';

export default function LoginBackground() {
  const gradient = useColorModeValue(
    'linear(145deg, #FCF8F2 0%, #F3E5EE 40%, #E6CDDD 100%)',
    'linear(145deg, #1E161D 0%, #2A2027 50%, #1E161D 100%)',
  );

  return (
    <Box position="absolute" inset="0" overflow="hidden" pointerEvents="none" zIndex="0">
      <Box position="absolute" inset="0" bgGradient={gradient} />
      <Box
        position="absolute"
        top="8%"
        right="-5%"
        w="280px"
        h="280px"
        borderRadius="full"
        bg="brand.200"
        opacity={0.45}
        filter="blur(70px)"
        animation={`${float1} 9s ease-in-out infinite`}
      />
      <Box
        position="absolute"
        bottom="12%"
        left="-8%"
        w="240px"
        h="240px"
        borderRadius="full"
        bg="brand.200"
        opacity={0.35}
        filter="blur(60px)"
        animation={`${float2} 11s ease-in-out infinite`}
      />
      <Box
        position="absolute"
        top="45%"
        left="50%"
        w="180px"
        h="180px"
        borderRadius="full"
        bg="brand.100"
        opacity={0.5}
        filter="blur(50px)"
        animation={`${float3} 8s ease-in-out infinite`}
      />
    </Box>
  );
}
