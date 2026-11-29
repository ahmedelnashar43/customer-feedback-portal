import {
  FormControl,
  FormLabel,
  Icon,
  Input,
  InputGroup,
  InputLeftElement,
  InputRightElement,
  Text,
  useColorModeValue,
} from '@chakra-ui/react';
import React from 'react';

export default function LoginFormField({
  label,
  required,
  leftIcon,
  rightElement,
  id,
  ...inputProps
}) {
  const textColor = useColorModeValue('navy.800', 'white');
  const muted = useColorModeValue('secondaryGray.500', 'secondaryGray.400');
  const inputBg = useColorModeValue('gray.50', 'navy.900');
  const border = useColorModeValue('gray.200', 'whiteAlpha.200');

  return (
    <FormControl mb="18px">
      <FormLabel htmlFor={id} fontSize="sm" fontWeight="600" color={textColor} mb="6px">
        {label}
        {required && (
          <Text as="span" color="brand.500" ml="3px">
            *
          </Text>
        )}
      </FormLabel>
      <InputGroup size="lg">
        {leftIcon && (
          <InputLeftElement h="48px" pointerEvents="none">
            <Icon as={leftIcon} color="brand.500" boxSize="18px" />
          </InputLeftElement>
        )}
        <Input
          id={id}
          h="48px"
          pl={leftIcon ? '44px' : undefined}
          bg={inputBg}
          borderRadius="12px"
          borderWidth="1.5px"
          borderColor={border}
          fontSize="sm"
          transition="all 0.2s ease"
          _placeholder={{ color: muted, fontSize: 'sm' }}
          _hover={{ borderColor: 'brand.300', bg: 'white' }}
          _focus={{
            borderColor: 'brand.500',
            bg: 'white',
            boxShadow: '0 0 0 3px rgba(135, 68, 108, 0.12)',
          }}
          {...inputProps}
        />
        {rightElement && (
          <InputRightElement h="48px" pr="12px">
            {rightElement}
          </InputRightElement>
        )}
      </InputGroup>
    </FormControl>
  );
}
