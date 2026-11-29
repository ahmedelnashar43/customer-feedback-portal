import {
  Box,
  Flex,
  HStack,
  Icon,
  IconButton,
  Link,
  Text,
  useColorModeValue,
  useToast,
  VStack,
} from '@chakra-ui/react';
import React, { useCallback } from 'react';
import { useDropzone } from 'react-dropzone';
import { MdAttachFile, MdClose, MdCloudUpload } from 'react-icons/md';
import {
  ACCEPTED_FILE_TYPES,
  filesToAttachments,
  formatFileSize,
  MAX_ATTACHMENTS,
} from 'utils/fileAttachments';

export default function FileUploadField({
  label = 'Attachments',
  hint = 'Photos, PDF, or Word documents — max 5 files, 5 MB each',
  attachments = [],
  onChange,
  readOnly = false,
}) {
  const toast = useToast();
  const dropBg = useColorModeValue('cream.100', 'navy.800');
  const dropBorder = useColorModeValue('brand.200', 'whiteAlpha.200');
  const dropHover = useColorModeValue('brand.50', 'whiteAlpha.100');
  const textColor = useColorModeValue('navy.700', 'white');
  const muted = useColorModeValue('secondaryGray.600', 'secondaryGray.400');
  const fileBg = useColorModeValue('white', 'navy.900');
  const fileBorder = useColorModeValue('gray.100', 'whiteAlpha.100');

  const onDrop = useCallback(
    async (acceptedFiles) => {
      if (!acceptedFiles.length) return;
      const { attachments: next, errors } = await filesToAttachments(
        acceptedFiles,
        attachments,
      );
      onChange(next);
      if (errors.length) {
        toast({
          title: 'Some files were skipped',
          description: errors.join(' '),
          status: 'warning',
          duration: 5000,
          isClosable: true,
        });
      }
    },
    [attachments, onChange, toast],
  );

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop,
    accept: ACCEPTED_FILE_TYPES,
    disabled: readOnly || attachments.length >= MAX_ATTACHMENTS,
    maxFiles: MAX_ATTACHMENTS - attachments.length,
  });

  const removeFile = (id) => {
    onChange(attachments.filter((f) => f.id !== id));
  };

  return (
    <Box>
      <Text fontSize="sm" fontWeight="bold" color={textColor} mb="8px" ms="10px">
        {label}
      </Text>
      {!readOnly && attachments.length < MAX_ATTACHMENTS && (
        <Flex
          {...getRootProps()}
          direction="column"
          align="center"
          justify="center"
          p="24px"
          mb="12px"
          borderRadius="14px"
          borderWidth="2px"
          borderStyle="dashed"
          borderColor={isDragActive ? 'brand.400' : dropBorder}
          bg={isDragActive ? dropHover : dropBg}
          cursor="pointer"
          transition="all 0.2s ease"
          _hover={{ borderColor: 'brand.400', bg: dropHover }}
        >
          <input {...getInputProps()} />
          <Icon as={MdCloudUpload} boxSize="32px" color="brand.500" mb="10px" />
          <Text fontSize="sm" fontWeight="600" color={textColor}>
            {isDragActive ? 'Drop files here' : 'Drag & drop or click to upload'}
          </Text>
          <Text fontSize="xs" color={muted} mt="4px" textAlign="center">
            {hint}
          </Text>
        </Flex>
      )}

      {attachments.length > 0 && (
        <VStack align="stretch" spacing="8px">
          {attachments.map((file) => (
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
              <HStack spacing="10px" flex="1" minW="0">
                <Icon as={MdAttachFile} color="brand.500" boxSize="18px" flexShrink={0} />
                <Box minW="0">
                  {(file.url || file.dataUrl) ? (
                    <Link
                      href={file.url || file.dataUrl}
                      isExternal
                      fontSize="sm"
                      fontWeight="600"
                      color="brand.600"
                      noOfLines={1}
                    >
                      {file.name}
                    </Link>
                  ) : (
                    <Text fontSize="sm" fontWeight="600" color={textColor} noOfLines={1}>
                      {file.name}
                    </Text>
                  )}
                  <Text fontSize="xs" color={muted}>
                    {formatFileSize(file.size)}
                  </Text>
                </Box>
              </HStack>
              {!readOnly && (
                <IconButton
                  aria-label={`Remove ${file.name}`}
                  icon={<Icon as={MdClose} />}
                  size="sm"
                  variant="ghost"
                  colorScheme="red"
                  onClick={() => removeFile(file.id)}
                />
              )}
            </Flex>
          ))}
        </VStack>
      )}

      {readOnly && attachments.length === 0 && (
        <Text fontSize="sm" color={muted} ms="10px">
          No files attached
        </Text>
      )}
    </Box>
  );
}
