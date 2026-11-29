import { Box, Text, useColorModeValue } from '@chakra-ui/react';
import React from 'react';

export default function AnalyticsKpiCard({
  label,
  value,
  hint,
  accent = '#87446C',
  icon,
}) {
  const textColor = useColorModeValue('navy.700', 'white');
  const hintColor = useColorModeValue('secondaryGray.600', 'secondaryGray.500');
  const bg = useColorModeValue('white', 'navy.800');

  return (
    <Box
      bg={bg}
      borderRadius="20px"
      p="20px"
      position="relative"
      overflow="hidden"
      borderWidth="1px"
      borderColor={useColorModeValue('gray.100', 'whiteAlpha.100')}
      boxShadow="0 2px 12px rgba(81, 36, 62, 0.05)"
      transition="all 0.2s ease"
      _hover={{
        transform: 'translateY(-2px)',
        boxShadow: '0 8px 24px rgba(81, 36, 62, 0.12)',
      }}
    >
      <Box
        position="absolute"
        top="0"
        right="0"
        w="80px"
        h="80px"
        borderRadius="full"
        bg={accent}
        opacity={0.08}
        transform="translate(30%, -30%)"
      />
      {icon && (
        <Box
          w="40px"
          h="40px"
          borderRadius="12px"
          bg={`${accent}18`}
          color={accent}
          display="flex"
          alignItems="center"
          justifyContent="center"
          fontSize="20px"
          mb="12px"
        >
          {icon}
        </Box>
      )}
      <Text
        fontSize="xs"
        fontWeight="600"
        color={hintColor}
        textTransform="uppercase"
        letterSpacing="0.6px"
        mb="6px"
      >
        {label}
      </Text>
      <Text fontSize="2xl" fontWeight="800" color={textColor} lineHeight="1.1">
        {value}
      </Text>
      {hint && (
        <Text fontSize="xs" color={hintColor} mt="8px">
          {hint}
        </Text>
      )}
    </Box>
  );
}
