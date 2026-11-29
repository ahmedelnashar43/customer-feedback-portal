import { Box, Flex, Text, useColorModeValue } from '@chakra-ui/react';
import Card from 'components/card/Card';
import React from 'react';

export default function AnalyticsChartCard({
  title,
  subtitle,
  children,
  minH = '360px',
  accent = 'brand.500',
  badge,
}) {
  const textColor = useColorModeValue('navy.700', 'white');
  const subColor = useColorModeValue('secondaryGray.600', 'secondaryGray.500');
  const accentBg = useColorModeValue('brand.50', 'whiteAlpha.100');
  const headerBorder = useColorModeValue('brand.100', 'whiteAlpha.200');

  return (
    <Card
      p="0"
      minH={minH}
      borderRadius="24px"
      h="100%"
      overflow="hidden"
      boxShadow="0 4px 24px rgba(81, 36, 62, 0.06)"
      _hover={{ boxShadow: '0 8px 32px rgba(81, 36, 62, 0.1)' }}
      transition="box-shadow 0.25s ease"
    >
      <Box
        px="24px"
        pt="20px"
        pb="16px"
        bg={accentBg}
        borderBottomWidth="1px"
        borderColor={headerBorder}
      >
        <Flex align="start" justify="space-between" gap="12px">
          <Box>
            <Flex align="center" gap="10px" mb={subtitle ? '6px' : 0}>
              <Box w="4px" h="20px" borderRadius="full" bg={accent} />
              <Text fontWeight="700" fontSize="md" color={textColor}>
                {title}
              </Text>
            </Flex>
            {subtitle && (
              <Text fontSize="sm" color={subColor} pl="14px">
                {subtitle}
              </Text>
            )}
          </Box>
          {badge}
        </Flex>
      </Box>
      <Box px="20px" py="20px" minH="280px">
        {children}
      </Box>
    </Card>
  );
}
