import { Box, Image, useColorModeValue } from '@chakra-ui/react';
import { useId } from 'react';
import nashartecLogo from 'assets/img/nashartec-logo.gif';

const logoWidths = { sm: '126px', md: '168px', lg: '220px' };
const plum = '0.32 0.14 0.24';
const palePlum = '0.95 0.88 0.92';

export default function PortalBrand({ variant, surface, size = 'md', ...props }) {
  const filterId = useId();
  const themeTint = useColorModeValue(plum, palePlum);
  const tint = surface === 'colored' ? palePlum : themeTint;
  const channels = tint.split(' ').map((channel) => `0 0 0 0 ${channel}`).join(' ');

  return (
    <Box position="relative" w={logoWidths[size]} maxW="100%" {...props}>
      <svg aria-hidden="true" width="0" height="0" style={{ position: 'absolute' }}>
        <defs>
          <filter id={filterId} colorInterpolationFilters="sRGB">
            <feColorMatrix type="matrix" values={`${channels} 0.30 1.01 0.10 0 -0.12`} />
          </filter>
        </defs>
      </svg>
      <Image
        src={nashartecLogo}
        alt="Nashartec"
        w="100%"
        aspectRatio={678 / 380}
        objectFit="contain"
        filter={`url("#${filterId}")`}
      />
    </Box>
  );
}
