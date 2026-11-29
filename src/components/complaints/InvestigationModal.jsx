import {
  Badge,
  Box,
  Button,
  Divider,
  Flex,
  Input,
  FormControl,
  FormLabel,
  Grid,
  GridItem,
  Modal,
  ModalBody,
  ModalCloseButton,
  ModalContent,
  ModalFooter,
  ModalHeader,
  ModalOverlay,
  Select,
  SimpleGrid,
  Text,
  Textarea,
  useColorModeValue,
} from '@chakra-ui/react';
import React, { useEffect, useState } from 'react';
import AttachmentLinksField from 'components/complaints/AttachmentLinksField';
import { useAuth } from 'contexts/AuthContext';
import {
  COMPLAINT_STATUSES,
  INVESTIGATION_OUTCOMES,
  ROOT_CAUSE_OPTIONS,
  getCategoryMeta,
  getProductLabel,
  getStatusMeta,
} from 'utils/complaintConstants';

export default function InvestigationModal({
  complaint,
  isOpen,
  onClose,
  onSave,
}) {
  const { user } = useAuth();
  const textColor = useColorModeValue('navy.700', 'white');
  const sectionBg = useColorModeValue('cream.100', 'navy.800');

  const [form, setForm] = useState({
    status: 'pending',
    customerName: '',
    customerPhone: '',
    customerEmail: '',
    customerCity: '',
    customerDistrict: '',
    customerCareAgent: '',
    productCategory: '',
    product: '',
    batchNumber: '',
    expiryDate: '',
    purchaseDate: '',
    purchaseLocation: '',
    quantityAffected: '',
    priority: 'medium',
    assignedTo: 'Unassigned',
    channel: 'phone',
    description: '',
    customerExpectation: '',
    rootCause: '',
    investigationOutcome: '',
    investigationNotes: '',
    correctiveAction: '',
    investigationAttachments: [],
  });


  useEffect(() => {
    if (complaint) {
      setForm({
        status: complaint.status || 'pending',
        customerName: complaint.customerName || '',
        customerPhone: complaint.customerPhone || '',
        customerEmail: complaint.customerEmail || '',
        customerCity: complaint.customerCity || '',
        customerDistrict: complaint.customerDistrict || '',
        customerCareAgent: complaint.customerCareAgent || '',
        productCategory: getCategoryMeta(complaint.productCategory).label || '',
        product: complaint.product ? getProductLabel(complaint.productCategory, complaint.product) : '',
        batchNumber: complaint.batchNumber || '',
        expiryDate: complaint.expiryDate || '',
        purchaseDate: complaint.purchaseDate || '',
        purchaseLocation: complaint.purchaseLocation || '',
        quantityAffected: complaint.quantityAffected || '',
        priority: complaint.priority || 'medium',
        assignedTo: complaint.assignedTo || 'Unassigned',
        channel: complaint.channel || 'phone',
        description: complaint.description || '',
        customerExpectation: complaint.customerExpectation || '',
        rootCause: complaint.rootCause || '',
        investigationOutcome: complaint.investigationOutcome || '',
        investigationNotes: complaint.investigationNotes || '',
        correctiveAction: complaint.correctiveAction || '',
        investigationAttachments: complaint.investigationAttachments || [],
      });
    }
  }, [complaint]);

  if (!complaint) return null;

  const set = (key, val) => setForm((p) => ({ ...p, [key]: val }));
  const catMeta = getCategoryMeta(complaint.productCategory);
  const statusMeta = getStatusMeta(form.status);

  const handleSave = async () => {
    const isClosing = ['completed', 'voided'].includes(form.status);
    const needsInvestigation =
      isClosing && (!form.rootCause || !form.investigationOutcome);

    if (needsInvestigation) {
      window.alert(
        'Please select root cause and investigation outcome before completing or voiding.',
      );
      return;
    }

    await onSave(complaint.id, {
      ...form,
      investigatedBy: user?.displayName || user?.email || user?.username || 'Unknown',
      investigatedAt: new Date().toISOString(),
    });
    onClose();
  };

  const startInvestigation = () => {
    set('status', 'under_investigation');
  };

  return (
    <Modal isOpen={isOpen} onClose={onClose} size="4xl" scrollBehavior="inside">
      <ModalOverlay />
      <ModalContent maxH="90vh">
        <ModalHeader borderBottomWidth="1px">
          <Flex align="center" gap="12px" flexWrap="wrap">
            <Text color={textColor}>Investigation — {complaint.id}</Text>
            <Badge colorScheme={statusMeta.color}>{statusMeta.label}</Badge>
            <Badge colorScheme={catMeta.color}>{catMeta.label}</Badge>
          </Flex>
          <Text fontSize="sm" fontWeight="normal" color="gray.500" mt="4px">
            Review intake data, document root cause & outcome, then close the case.
          </Text>
        </ModalHeader>
        <ModalCloseButton />
        <ModalBody py="24px">
          <Box bg={sectionBg} borderRadius="16px" p="20px" mb="24px">
            <Text fontWeight="700" fontSize="sm" mb="16px" color="brand.600">
              Customer intake (editable)
            </Text>
            <SimpleGrid columns={{ base: 1, md: 2, lg: 3 }} spacing="16px">
              <FormControl>
                <FormLabel fontSize="sm" fontWeight="600">Customer name</FormLabel>
                <Input value={form.customerName} onChange={(e) => set('customerName', e.target.value)} />
              </FormControl>
              <FormControl>
                <FormLabel fontSize="sm" fontWeight="600">Phone</FormLabel>
                <Input value={form.customerPhone} onChange={(e) => set('customerPhone', e.target.value)} />
              </FormControl>
              <FormControl>
                <FormLabel fontSize="sm" fontWeight="600">Email</FormLabel>
                <Input value={form.customerEmail} onChange={(e) => set('customerEmail', e.target.value)} />
              </FormControl>
              <FormControl>
                <FormLabel fontSize="sm" fontWeight="600">City</FormLabel>
                <Input value={form.customerCity} onChange={(e) => set('customerCity', e.target.value)} />
              </FormControl>
              <FormControl>
                <FormLabel fontSize="sm" fontWeight="600">District</FormLabel>
                <Input value={form.customerDistrict} onChange={(e) => set('customerDistrict', e.target.value)} />
              </FormControl>
              <FormControl>
                <FormLabel fontSize="sm" fontWeight="600">Customer care agent</FormLabel>
                <Input value={form.customerCareAgent} onChange={(e) => set('customerCareAgent', e.target.value)} />
              </FormControl>
              <FormControl>
                <FormLabel fontSize="sm" fontWeight="600">Product category</FormLabel>
                <Input value={form.productCategory} placeholder="Enter a category" onChange={(e) => set('productCategory', e.target.value)} />
              </FormControl>
              <FormControl>
                <FormLabel fontSize="sm" fontWeight="600">Specific product</FormLabel>
                <Input value={form.product} placeholder="Enter the product name" onChange={(e) => set('product', e.target.value)} />
              </FormControl>
              <FormControl>
                <FormLabel fontSize="sm" fontWeight="600">Batch #</FormLabel>
                <Input value={form.batchNumber} onChange={(e) => set('batchNumber', e.target.value)} />
              </FormControl>
              <FormControl>
                <FormLabel fontSize="sm" fontWeight="600">Expiry date</FormLabel>
                <Input type="date" value={form.expiryDate} onChange={(e) => set('expiryDate', e.target.value)} />
              </FormControl>
              <FormControl>
                <FormLabel fontSize="sm" fontWeight="600">Purchase date</FormLabel>
                <Input type="date" value={form.purchaseDate} onChange={(e) => set('purchaseDate', e.target.value)} />
              </FormControl>
              <FormControl>
                <FormLabel fontSize="sm" fontWeight="600">Purchase location</FormLabel>
                <Input value={form.purchaseLocation} onChange={(e) => set('purchaseLocation', e.target.value)} />
              </FormControl>
              <FormControl>
                <FormLabel fontSize="sm" fontWeight="600">Quantity</FormLabel>
                <Input value={form.quantityAffected} onChange={(e) => set('quantityAffected', e.target.value)} />
              </FormControl>
              <FormControl>
                <FormLabel fontSize="sm" fontWeight="600">Channel</FormLabel>
                <Select value={form.channel} onChange={(e) => set('channel', e.target.value)}>
                  <option value="phone">Phone / WhatsApp</option>
                  <option value="email">Email</option>
                  <option value="in_person">In Person</option>
                  <option value="social">Social Media</option>
                  <option value="website">Website</option>
                  <option value="retailer">Retailer / Store</option>
                </Select>
              </FormControl>
              <FormControl>
                <FormLabel fontSize="sm" fontWeight="600">Priority</FormLabel>
                <Select value={form.priority} onChange={(e) => set('priority', e.target.value)}>
                  <option value="low">Low</option>
                  <option value="medium">Medium</option>
                  <option value="high">High</option>
                  <option value="critical">Critical</option>
                </Select>
              </FormControl>
              <FormControl>
                <FormLabel fontSize="sm" fontWeight="600">Assign to team</FormLabel>
                <Select value={form.assignedTo} onChange={(e) => set('assignedTo', e.target.value)}>
                  <option value="Unassigned">Unassigned</option>
                  <option value="Quality Assurance">Quality Assurance</option>
                  <option value="Production Team">Production Team</option>
                  <option value="Customer Care">Customer Care</option>
                  <option value="Distribution">Distribution</option>
                  <option value="Regional Supervisor">Regional Supervisor</option>
                </Select>
              </FormControl>
            </SimpleGrid>
            <Divider my="16px" />
            <FormControl mb="12px">
              <FormLabel fontSize="sm" fontWeight="600">Complaint description</FormLabel>
              <Textarea value={form.description} onChange={(e) => set('description', e.target.value)} rows={4} />
            </FormControl>
            <FormControl>
              <FormLabel fontSize="sm" fontWeight="600">Customer expectation</FormLabel>
              <Textarea value={form.customerExpectation} onChange={(e) => set('customerExpectation', e.target.value)} rows={3} />
            </FormControl>
            {(complaint.attachments?.length > 0) && (
              <Box mt="16px">
                <AttachmentLinksField
                  label="Customer attachment links"
                  attachments={complaint.attachments}
                  onChange={() => {}}
                  readOnly
                />
              </Box>
            )}
          </Box>

          <Text fontWeight="700" fontSize="md" color={textColor} mb="16px">
            Investigation & closure
          </Text>

          <Grid templateColumns={{ base: '1fr', md: '1fr 1fr' }} gap="16px" mb="16px">
            <GridItem>
              <FormControl>
                <FormLabel fontWeight="600">Case status</FormLabel>
                <Select
                  value={form.status}
                  onChange={(e) => set('status', e.target.value)}
                >
                  {COMPLAINT_STATUSES.map((s) => (
                    <option key={s.value} value={s.value}>
                      {s.label}
                    </option>
                  ))}
                </Select>
              </FormControl>
            </GridItem>
            <GridItem display="flex" alignItems="flex-end">
              <Button
                variant="outline"
                colorScheme="brand"
                w="100%"
                onClick={startInvestigation}
                isDisabled={form.status === 'under_investigation'}
              >
                Mark under investigation
              </Button>
            </GridItem>
          </Grid>

          <SimpleGrid columns={{ base: 1, md: 2 }} spacing="16px" mb="16px">
            <FormControl isRequired={['completed', 'voided'].includes(form.status)}>
              <FormLabel fontWeight="600">Root cause analysis</FormLabel>
              <Select
                value={form.rootCause}
                onChange={(e) => set('rootCause', e.target.value)}
              >
                {ROOT_CAUSE_OPTIONS.map((o) => (
                  <option key={o.value} value={o.value}>
                    {o.label}
                  </option>
                ))}
              </Select>
            </FormControl>
            <FormControl isRequired={['completed', 'voided'].includes(form.status)}>
              <FormLabel fontWeight="600">Investigation outcome</FormLabel>
              <Select
                value={form.investigationOutcome}
                onChange={(e) => set('investigationOutcome', e.target.value)}
              >
                {INVESTIGATION_OUTCOMES.map((o) => (
                  <option key={o.value} value={o.value}>
                    {o.label}
                  </option>
                ))}
              </Select>
            </FormControl>
          </SimpleGrid>

          <FormControl mb="16px">
            <FormLabel fontWeight="600">Investigation findings</FormLabel>
            <Textarea
              placeholder="Document what was found during the investigation..."
              value={form.investigationNotes}
              onChange={(e) => set('investigationNotes', e.target.value)}
              rows={4}
            />
          </FormControl>

          <FormControl mb="16px">
            <FormLabel fontWeight="600">Corrective / preventive action</FormLabel>
            <Textarea
              placeholder="Actions taken or recommended to prevent recurrence..."
              value={form.correctiveAction}
              onChange={(e) => set('correctiveAction', e.target.value)}
              rows={3}
            />
          </FormControl>

          <AttachmentLinksField
            label="Investigation attachment links"
            hint="Paste links to reports, photos, or documents relevant to the investigation."
            attachments={form.investigationAttachments}
            onChange={(investigationAttachments) =>
              set('investigationAttachments', investigationAttachments)
            }
          />

          <Box mt="20px" borderWidth="1px" borderRadius="12px" p="16px">
            <Text fontWeight="700" fontSize="sm" mb="12px" color={textColor}>
              Edit tracker
            </Text>
            {Array.isArray(complaint.editHistory) && complaint.editHistory.length > 0 ? (
              <Box>
                {complaint.editHistory.slice().reverse().map((entry, index) => (
                  <Box key={`${entry.changedAt}-${index}`} borderBottomWidth="1px" py="10px">
                    <Text fontSize="sm" fontWeight="600">
                      {entry.summary || 'Complaint updated'}
                    </Text>
                    <Text fontSize="xs" color="gray.500" mt="4px">
                      {entry.changedBy} • {new Date(entry.changedAt).toLocaleString()}
                    </Text>
                    {entry.changedFields?.length > 0 && (
                      <Text fontSize="xs" color="gray.500" mt="4px">
                        Fields: {entry.changedFields.join(', ')}
                      </Text>
                    )}
                  </Box>
                ))}
              </Box>
            ) : (
              <Text fontSize="sm" color="gray.500">
                No edits recorded yet.
              </Text>
            )}
          </Box>

          {complaint.investigatedBy && (
            <Text fontSize="xs" color="gray.500" mt="12px">
              Last updated by {complaint.investigatedBy}
              {complaint.investigatedAt &&
                ` on ${new Date(complaint.investigatedAt).toLocaleString()}`}
            </Text>
          )}
        </ModalBody>
        <ModalFooter borderTopWidth="1px" gap="12px">
          <Button variant="outline" onClick={onClose}>
            Cancel
          </Button>
          <Button variant="brand" onClick={handleSave}>
            Save investigation
          </Button>
        </ModalFooter>
      </ModalContent>
    </Modal>
  );
}
