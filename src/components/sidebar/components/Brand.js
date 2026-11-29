import React from 'react';
import { Flex, Text, useColorModeValue } from '@chakra-ui/react';
import { HSeparator } from 'components/separator/Separator';
import PortalBrand from 'components/brand/PortalBrand';

export function SidebarBrand() {
  const subtitleColor = useColorModeValue('secondaryGray.600', 'secondaryGray.400');

  return (
    <Flex align="center" direction="column" px="12px" pt="6px" w="100%">
      <PortalBrand variant="blend" size="md" maxW="100%" mb="8px" />
      <Text
        fontSize="xs"
        color={subtitleColor}
        fontWeight="600"
        textAlign="center"
        mb="14px"
        lineHeight="1.5"
      >
        Customer Feedback
      </Text>
      <HSeparator mb="20px" />
    </Flex>
  );
}

export default SidebarBrand;
