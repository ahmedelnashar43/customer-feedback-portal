import { Box, HStack, Text, useColorModeValue } from '@chakra-ui/react';

const sizes = {
  sm: { mark: '34px', type: 'md' },
  md: { mark: '42px', type: 'lg' },
  lg: { mark: '48px', type: 'xl' },
};

export default function PortalBrand({ variant, surface, size = 'md', ...props }) {
  const { mark, type } = sizes[size] || sizes.md;
  const themeInk = useColorModeValue('brand.800', 'brand.50');
  const onColor = surface === 'colored';

  return (
    <HStack spacing={2.5} justify="center" w="fit-content" maxW="100%" {...props}>
      <HStack
        aria-hidden="true" dir="ltr" justify="center" spacing={0.5} flexShrink={0}
        boxSize={mark} clipPath="polygon(19% 0, 81% 0, 100% 19%, 100% 81%, 81% 100%, 19% 100%, 0 81%, 0 19%)"
        bgGradient={onColor ? 'linear(145deg, #a06289, #653654)' : 'linear(145deg, #87446c, #51243e)'}
        color="white" fontWeight="800" fontSize={type} lineHeight="1"
      >
        <Box as="span" color="#f2bddd" fontWeight="600">‹</Box>
        <Box as="span">N</Box>
        <Box as="span" color="#f2bddd" fontWeight="600">›</Box>
      </HStack>
      <Text color={onColor ? 'white' : themeInk} fontSize={type} fontWeight="700" letterSpacing="-0.035em" lineHeight="1" whiteSpace="nowrap">
        Nashartec
      </Text>
    </HStack>
  );
}
