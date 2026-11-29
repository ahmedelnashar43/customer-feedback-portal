import { Box, Text, useColorModeValue } from '@chakra-ui/react';
import React from 'react';

export default function FormSection({ title, description, children, accent }) {
  const titleColor = useColorModeValue('navy.700', 'white');
  const descColor = useColorModeValue('secondaryGray.600', 'secondaryGray.500');
  const borderColor = useColorModeValue('brand.100', 'whiteAlpha.200');
  const accentColor = accent || 'brand.500';

  return (
    <Box
      mb="28px"
      pb="24px"
      borderBottomWidth="1px"
      borderColor={borderColor}
      _last={{ borderBottom: 'none', mb: 0, pb: 0 }}
    >
      <Box
        borderLeftWidth="4px"
        borderColor={accentColor}
        pl="14px"
        mb="18px"
      >
        <Text fontWeight="700" fontSize="md" color={titleColor}>
          {title}
        </Text>
        {description && (
          <Text fontSize="sm" color={descColor} mt="4px">
            {description}
          </Text>
        )}
      </Box>
      {children}
    </Box>
  );
}
