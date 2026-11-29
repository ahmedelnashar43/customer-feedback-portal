import { Box, Flex, Text, useColorModeValue } from '@chakra-ui/react';
import React from 'react';

export default function ChartLegend({ items }) {
  const textColor = useColorModeValue('gray.600', 'gray.400');

  return (
    <Flex flexWrap="wrap" gap="16px" justify="center" mt="12px">
      {items.map((item) => (
        <Flex key={item.label} align="center" gap="8px">
          <Box w="10px" h="10px" borderRadius="full" bg={item.color} />
          <Text fontSize="xs" fontWeight="600" color={textColor}>
            {item.label}
          </Text>
          {item.value != null && (
            <Text fontSize="xs" fontWeight="700" color={textColor}>
              ({item.value})
            </Text>
          )}
        </Flex>
      ))}
    </Flex>
  );
}
