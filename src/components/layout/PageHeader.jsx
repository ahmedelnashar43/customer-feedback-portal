import { Box, Heading, Text, useColorModeValue } from '@chakra-ui/react';
import React from 'react';

export default function PageHeader({ title, subtitle, children }) {
  const textColor = useColorModeValue('navy.700', 'white');
  const subColor = useColorModeValue('secondaryGray.600', 'secondaryGray.500');

  return (
    <Box
      mb="28px"
      pb="20px"
      borderBottomWidth="1px"
      borderColor={useColorModeValue('brand.100', 'whiteAlpha.200')}
    >
      <Heading color={textColor} fontSize={{ base: 'xl', md: '2xl' }} mb="6px">
        {title}
      </Heading>
      {subtitle && (
        <Text color={subColor} fontSize="md" maxW="720px">
          {subtitle}
        </Text>
      )}
      {children}
    </Box>
  );
}
