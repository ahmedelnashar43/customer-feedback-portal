import {
  Badge,
  Box,
  Button,
  Divider,
  Flex,
  Link,
  Modal,
  ModalBody,
  ModalCloseButton,
  ModalContent,
  ModalFooter,
  ModalHeader,
  ModalOverlay,
  SimpleGrid,
  Stack,
  Text,
  useColorModeValue,
} from '@chakra-ui/react';
import React, { useMemo } from 'react';

const fieldLabel = (label) => (
  <Text fontSize="xs" color="gray.500" fontWeight="600" mb="4px">
    {label}
  </Text>
);

function renderLinkList(title, links = []) {
  if (!links?.length) return null;

  return (
    <Box mb="24px">
      <Text fontSize="sm" fontWeight="700" mb="12px">
        {title}
      </Text>
      <Stack spacing="10px">
        {links.map((link, index) => (
          <Link
            key={`${link.id || link.url || index}-${index}`}
            href={link.url || link}
            isExternal
            fontSize="sm"
            color="brand.500"
            wordBreak="break-word"
          >
            {link.name || link.url || link}
          </Link>
        ))}
      </Stack>
    </Box>
  );
}

function renderRow(label, value) {
  return (
    <Box>
      {fieldLabel(label)}
      <Text fontSize="sm" fontWeight="500" color="gray.700">
        {value || '—'}
      </Text>
    </Box>
  );
}

function createPrintableHtml(complaint) {
  const reportDate = new Date().toLocaleString();
  const attachments = complaint.attachments || [];
  const investigationAttachments = complaint.investigationAttachments || [];

  const formatLine = (label, value) => `<tr><td style="font-weight:700;padding:6px 0;vertical-align:top;width:210px">${label}</td><td style="padding:6px 0;">${value || '—'}</td></tr>`;

  const formatLinks = (label, items) => {
    if (!items.length) return `<tr><td style="font-weight:700;padding:6px 0;vertical-align:top;width:210px">${label}</td><td style="padding:6px 0;">—</td></tr>`;
    const rows = items
      .map((item) => {
        const url = item.url || item;
        const name = item.name || url;
        return `<div style="margin-bottom:4px"><a href="${url}" target="_blank" rel="noopener noreferrer" style="color:#2b6cb0;text-decoration:none">${name}</a></div>`;
      })
      .join('');
    return `<tr><td style="font-weight:700;padding:6px 0;vertical-align:top;width:210px">${label}</td><td style="padding:6px 0;">${rows}</td></tr>`;
  };

  const style = `
    body { font-family: Arial, sans-serif; color: #1f2937; padding: 24px; }
    h1, h2, h3 { margin: 0 0 12px; }
    h1 { font-size: 26px; }
    h2 { font-size: 20px; margin-top: 28px; }
    table { width: 100%; border-collapse: collapse; margin-top: 8px; }
    td { border-bottom: 1px solid #e2e8f0; }
    .section { margin-bottom: 24px; }
    .meta { margin-bottom: 16px; }
    .badge { display: inline-block; padding: 4px 10px; border-radius: 999px; font-size: 12px; background: #2b6cb0; color: white; }
  `;

  return `<!DOCTYPE html><html><head><meta charset="utf-8"><title>Complaint Report ${complaint.id}</title><style>${style}</style></head><body>
    <div class="section">
      <h1>Complaint Report</h1>
      <div class="meta">
        <div><strong>ID:</strong> ${complaint.id || '—'}</div>
        <div><strong>Status:</strong> ${complaint.status || '—'}</div>
        <div><strong>Generated:</strong> ${reportDate}</div>
      </div>
      <div class="badge">Customer: ${complaint.customerName || 'Unknown'}</div>
    </div>

    <div class="section">
      <h2>Customer intake</h2>
      <table>
        ${formatLine('Customer name', complaint.customerName)}
        ${formatLine('Phone', complaint.customerPhone)}
        ${formatLine('Email', complaint.customerEmail)}
        ${formatLine('Customer care agent', complaint.customerCareAgent)}
        ${formatLine('City', complaint.customerCity)}
        ${formatLine('District', complaint.customerDistrict)}
        ${formatLine('Received at', complaint.receivedAt ? new Date(complaint.receivedAt).toLocaleString() : '')}
      </table>
    </div>

    <div class="section">
      <h2>Complaint details</h2>
      <table>
        ${formatLine('Product category', complaint.productCategory)}
        ${formatLine('Product', complaint.product)}
        ${formatLine('Batch number', complaint.batchNumber)}
        ${formatLine('Expiry date', complaint.expiryDate)}
        ${formatLine('Purchase date', complaint.purchaseDate)}
        ${formatLine('Purchase location', complaint.purchaseLocation)}
        ${formatLine('Quantity affected', complaint.quantityAffected)}
        ${formatLine('Channel', complaint.channel)}
        ${formatLine('Priority', complaint.priority)}
        ${formatLine('Description', complaint.description)}
        ${formatLine('Customer expectation', complaint.customerExpectation)}
      </table>
    </div>

    <div class="section">
      <h2>Investigation</h2>
      <table>
        ${formatLine('Status', complaint.status)}
        ${formatLine('Root cause', complaint.rootCause)}
        ${formatLine('Outcome', complaint.investigationOutcome)}
        ${formatLine('Investigation notes', complaint.investigationNotes)}
        ${formatLine('Corrective action', complaint.correctiveAction)}
        ${formatLine('Investigated by', complaint.investigatedBy)}
        ${formatLine('Investigated at', complaint.investigatedAt ? new Date(complaint.investigatedAt).toLocaleString() : '')}
      </table>
    </div>

    <div class="section">
      <h2>Attachment links</h2>
      <table>
        ${formatLinks('Customer attachments', attachments)}
        ${formatLinks('Investigation attachments', investigationAttachments)}
      </table>
    </div>
  </body></html>`;
}

export default function ComplaintReportModal({ complaint, isOpen, onClose }) {
  const textColor = useColorModeValue('navy.700', 'white');

  const reportItems = useMemo(() => {
    return {
      customerAttachments: complaint?.attachments || [],
      investigationAttachments: complaint?.investigationAttachments || [],
    };
  }, [complaint]);

  const handleDownloadPdf = () => {
    if (!complaint) return;
    const printable = window.open('', '_blank', 'width=900,height=700');
    printable.document.write(createPrintableHtml(complaint));
    printable.document.close();
    printable.focus();
    printable.print();
  };

  if (!complaint) return null;

  return (
    <Modal isOpen={isOpen} onClose={onClose} size="4xl" scrollBehavior="inside">
      <ModalOverlay />
      <ModalContent>
        <ModalHeader>
          Complaint report — {complaint.id}
        </ModalHeader>
        <ModalCloseButton />
        <ModalBody pb="24px">
          <Box mb="24px">
            <Flex align="center" justify="space-between" flexWrap="wrap" gap="12px">
              <Box>
                <Text fontSize="sm" color={textColor} fontWeight="700">
                  Full report preview
                </Text>
                <Text fontSize="xs" color="gray.500">
                  This includes intake, investigation findings, and all attachment links.
                </Text>
              </Box>
              <Badge colorScheme={complaint.status === 'completed' ? 'green' : complaint.status === 'voided' ? 'red' : 'blue'}>
                {complaint.status || 'Unknown'}
              </Badge>
            </Flex>
          </Box>

          <Box mb="24px">
            <Text fontSize="md" fontWeight="700" mb="12px">
              Customer intake
            </Text>
            <SimpleGrid columns={{ base: 1, md: 2 }} spacing="16px">
              {renderRow('Customer name', complaint.customerName)}
              {renderRow('Phone', complaint.customerPhone)}
              {renderRow('Email', complaint.customerEmail)}
              {renderRow('Customer care agent', complaint.customerCareAgent)}
              {renderRow('City', complaint.customerCity)}
              {renderRow('District', complaint.customerDistrict)}
              {renderRow('Received at', complaint.receivedAt ? new Date(complaint.receivedAt).toLocaleString() : '—')}
            </SimpleGrid>
          </Box>

          <Box mb="24px">
            <Text fontSize="md" fontWeight="700" mb="12px">
              Complaint details
            </Text>
            <SimpleGrid columns={{ base: 1, md: 2 }} spacing="16px">
              {renderRow('Product category', complaint.productCategory)}
              {renderRow('Product', complaint.product)}
              {renderRow('Batch number', complaint.batchNumber)}
              {renderRow('Expiry date', complaint.expiryDate)}
              {renderRow('Purchase date', complaint.purchaseDate)}
              {renderRow('Purchase location', complaint.purchaseLocation)}
              {renderRow('Quantity affected', complaint.quantityAffected)}
              {renderRow('Channel', complaint.channel)}
              {renderRow('Priority', complaint.priority)}
              {renderRow('Description', complaint.description)}
              {renderRow('Customer expectation', complaint.customerExpectation)}
            </SimpleGrid>
          </Box>

          <Box mb="24px">
            <Text fontSize="md" fontWeight="700" mb="12px">
              Investigation summary
            </Text>
            <SimpleGrid columns={{ base: 1, md: 2 }} spacing="16px">
              {renderRow('Root cause', complaint.rootCause)}
              {renderRow('Outcome', complaint.investigationOutcome)}
              {renderRow('Investigation notes', complaint.investigationNotes)}
              {renderRow('Corrective action', complaint.correctiveAction)}
              {renderRow('Investigated by', complaint.investigatedBy)}
              {renderRow('Investigated at', complaint.investigatedAt ? new Date(complaint.investigatedAt).toLocaleString() : '—')}
            </SimpleGrid>
          </Box>

          {renderLinkList('Customer attachment links', reportItems.customerAttachments)}
          {renderLinkList('Investigation attachment links', reportItems.investigationAttachments)}
        </ModalBody>

        <ModalFooter>
          <Button variant="outline" mr={3} onClick={onClose}>
            Close
          </Button>
          <Button colorScheme="brand" onClick={handleDownloadPdf}>
            Download PDF
          </Button>
        </ModalFooter>
      </ModalContent>
    </Modal>
  );
}
