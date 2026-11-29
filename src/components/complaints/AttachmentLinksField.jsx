import {
  Box,
  Button,
  Flex,
  FormControl,
  FormLabel,
  HStack,
  Icon,
  IconButton,
  Input,
  Link,
  Text,
  useColorModeValue,
  useToast,
  VStack,
} from '@chakra-ui/react';
import React, { useCallback, useMemo, useState } from 'react';
import { MdClose } from 'react-icons/md';

function formatLinkName(url) {
  try {
    const parsed = new URL(url);
    return `${parsed.hostname}${parsed.pathname !== '/' ? parsed.pathname : ''}`;
  } catch (err) {
    return url;
  }
}

export default function AttachmentLinksField({
  label = 'Attachments',
  hint = 'Paste media or document URLs below; one link per item.',
  attachments = [],
  onChange,
  readOnly = false,
}) {
  const toast = useToast();
  const [link, setLink] = useState('');
  const textColor = useColorModeValue('navy.700', 'white');
  const muted = useColorModeValue('secondaryGray.600', 'secondaryGray.400');
  const fileBg = useColorModeValue('white', 'navy.900');
  const fileBorder = useColorModeValue('gray.100', 'whiteAlpha.100');

  const normalizedAttachments = useMemo(
    () => attachments || [],
    [attachments],
  );

  const addLink = useCallback(() => {
    const nextLink = link.trim();
    if (!nextLink) return;
    const isDuplicate = normalizedAttachments.some((item) => item.url === nextLink);
    if (isDuplicate) {
      toast({
        title: 'Duplicate link',
        description: 'This URL has already been added.',
        status: 'warning',
        duration: 4000,
        isClosable: true,
      });
      return;
    }
    const next = [
      ...normalizedAttachments,
      {
        id: `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`,
        name: formatLinkName(nextLink),
        url: nextLink,
        type: 'link',
        uploadedAt: new Date().toISOString(),
      },
    ];
    onChange(next);
    setLink('');
  }, [link, normalizedAttachments, onChange, toast]);

  const removeLink = useCallback(
    (id) => {
      onChange(normalizedAttachments.filter((item) => item.id !== id));
    },
    [normalizedAttachments, onChange],
  );

  return (
    <Box>
      <FormControl mb="16px">
        <FormLabel fontSize="sm" fontWeight="bold" ms="10px">
          {label}
        </FormLabel>
        {!readOnly && (
          <HStack spacing="12px" mb="12px" align="start">
            <Input
              value={link}
              onChange={(e) => setLink(e.target.value)}
              placeholder="Paste a media URL here"
              bg={fileBg}
              borderColor={fileBorder}
            />
            <Button colorScheme="brand" onClick={addLink} minW="120px">
              Add link
            </Button>
          </HStack>
        )}
        <Text fontSize="xs" color={muted} mb="12px" ms="10px">
          {hint}
        </Text>
      </FormControl>

      {normalizedAttachments.length > 0 ? (
        <VStack align="stretch" spacing="8px">
          {normalizedAttachments.map((file) => (
            <Flex
              key={file.id}
              align="center"
              justify="space-between"
              p="10px 14px"
              borderRadius="12px"
              bg={fileBg}
              borderWidth="1px"
              borderColor={fileBorder}
            >
              <Box minW="0">
                <Link
                  href={file.url}
                  isExternal
                  fontSize="sm"
                  fontWeight="600"
                  color="brand.600"
                  noOfLines={1}
                >
                  {file.name || file.url}
                </Link>
                <Text fontSize="xs" color={muted} noOfLines={1}>
                  {file.url}
                </Text>
              </Box>
              {!readOnly && (
                <IconButton
                  aria-label={`Remove ${file.name || 'link'}`}
                  icon={<Icon as={MdClose} />}
                  size="sm"
                  variant="ghost"
                  colorScheme="red"
                  onClick={() => removeLink(file.id)}
                />
              )}
            </Flex>
          ))}
        </VStack>
      ) : (
        <Text fontSize="sm" color={muted} ms="10px">
          {readOnly ? 'No links attached.' : 'No links added yet.'}
        </Text>
      )}
    </Box>
  );
}
