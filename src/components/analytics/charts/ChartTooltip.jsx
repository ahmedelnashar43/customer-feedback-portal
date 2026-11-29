import { Box, Text } from '@chakra-ui/react';
import React from 'react';

export default function ChartTooltip({ active, payload, label }) {
  if (!active || !payload?.length) return null;

  return (
    <Box
      bg="white"
      borderWidth="1px"
      borderColor="gray.200"
      borderRadius="12px"
      boxShadow="0 8px 30px rgba(81, 36, 62, 0.12)"
      px="14px"
      py="10px"
      minW="120px"
    >
      {label && (
        <Text fontSize="xs" fontWeight="700" color="gray.600" mb="6px">
          {label}
        </Text>
      )}
      {payload.map((entry, i) => (
        <FlexRow
          key={i}
          color={entry.color || entry.payload?.fill}
          name={entry.name}
          value={entry.value}
        />
      ))}
    </Box>
  );
}

function FlexRow({ color, name, value }) {
  return (
    <Box display="flex" alignItems="center" gap="8px" mb="4px">
      <Box w="8px" h="8px" borderRadius="full" bg={color} flexShrink={0} />
      <Text fontSize="sm" color="gray.700" flex="1">
        {name}
      </Text>
      <Text fontSize="sm" fontWeight="700" color="gray.800">
        {value}
      </Text>
    </Box>
  );
}
