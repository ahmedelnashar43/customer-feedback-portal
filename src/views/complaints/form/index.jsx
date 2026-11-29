import {
  Box,
  Button,
  Flex,
  FormControl,
  FormLabel,
  Input,
  Select,
  SimpleGrid,
  Text,
  Textarea,
  useColorModeValue,
  useToast,
  Alert,
  AlertIcon,
} from '@chakra-ui/react';
import InputField from 'components/fields/InputField';
import Card from 'components/card/Card';
import AttachmentLinksField from 'components/complaints/AttachmentLinksField';
import FormSection from 'components/complaints/FormSection';
import PageHeader from 'components/layout/PageHeader';
import { useComplaints } from 'contexts/ComplaintsContext';
import React, { useState } from 'react';
import {
  ASSIGNEES,
  CHANNELS,
  createEmptyComplaintForm,
  getCategoryMeta,
  getProductLabel,
} from 'utils/complaintConstants';

export default function ComplaintForm() {
  const { complaints, addComplaint, syncError } = useComplaints();
  const toast = useToast();
  const textColor = useColorModeValue('navy.700', 'white');
  const [form, setForm] = useState(createEmptyComplaintForm);
  const [submitting, setSubmitting] = useState(false);


  const set = (key, value) => setForm((prev) => ({ ...prev, [key]: value }));


  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!form.customerName.trim() || !form.description.trim()) {
      toast({
        title: 'Required fields missing',
        description: 'Customer name and complaint description are required.',
        status: 'warning',
        duration: 4000,
        isClosable: true,
      });
      return;
    }
    if (!form.customerPhone.trim()) {
      toast({
        title: 'Phone required',
        description: 'Customer phone number is required for follow-up.',
        status: 'warning',
        duration: 4000,
        isClosable: true,
      });
      return;
    }
    
    if (!form.productCategory.trim() || !form.product.trim()) {
      toast({ title: 'Enter a product category and product name.', status: 'warning', isClosable: true });
      return;
    }
    setSubmitting(true);
    const result = await addComplaint(form);
    setSubmitting(false);
    
    if (result.success) {
      setForm(createEmptyComplaintForm());
      toast({
        title: 'Complaint registered',
        description:
          'Saved successfully. Complete investigation from the Investigate tab.',
        status: 'success',
        duration: 5000,
        isClosable: true,
      });
    } else {
      const errorDesc = result.error || 'Failed to save complaint.';
      toast({
        title: 'Could not save',
        description: errorDesc,
        status: 'error',
        duration: 8000,
        isClosable: true,
      });
      
      // Log detailed error for debugging
      console.error('Complaint submission failed:', {
        form,
        error: result.error,
        attachmentCount: form.attachments?.length || 0,
      });
    }
  };

  const recentPending = complaints
    .filter((c) => c.status === 'pending')
    .slice(0, 5);


  return (
    <Box pt={{ base: '130px', md: '80px', xl: '80px' }}>
      <PageHeader
        title="Register Customer Complaint"
        subtitle="Step 1 — Record all data received from the customer. Investigation and closure are done later from the Investigate Complaints tab."
      />

      {syncError && (
        <Alert status="error" borderRadius="12px" mb="24px" fontSize="sm">
          <AlertIcon />
          {syncError}
        </Alert>
      )}

      <Alert status="info" borderRadius="12px" mb="24px" variant="left-accent">
        <AlertIcon />
        <Box>
          <Text fontWeight="600" fontSize="sm">
            Workflow
          </Text>
          <Text fontSize="sm">
            Register here → Investigate & add root cause → Mark Completed or
            Voided
          </Text>
        </Box>
      </Alert>

      <SimpleGrid columns={{ base: 1, xl: 3 }} gap="24px">
        <Box gridColumn={{ xl: 'span 2' }}>
          <Card p={{ base: '20px', md: '32px' }} borderRadius="20px">
            <form onSubmit={handleSubmit}>
              <FormSection
                title="Customer information"
                description="Contact details and location per complaint intake"
                accent="brand.500"
              >
                <SimpleGrid columns={{ base: 1, md: 2 }} gap="4px">
                  <InputField
                    id="customerName"
                    label="Customer full name"
                    extra="*"
                    placeholder="As provided by customer"
                    value={form.customerName}
                    onChange={(e) => set('customerName', e.target.value)}
                  />
                  <InputField
                    id="customerPhone"
                    label="Mobile number"
                    extra="*"
                    placeholder="05xxxxxxxx"
                    value={form.customerPhone}
                    onChange={(e) => set('customerPhone', e.target.value)}
                  />
                  <InputField
                    id="customerEmail"
                    label="Email"
                    type="email"
                    placeholder="optional"
                    value={form.customerEmail}
                    onChange={(e) => set('customerEmail', e.target.value)}
                  />
                  <InputField
                    id="customerCity"
                    label="City"
                    extra="*"
                    placeholder="e.g. Riyadh"
                    value={form.customerCity}
                    onChange={(e) => set('customerCity', e.target.value)}
                  />
                  <InputField
                    id="customerDistrict"
                    label="District / Hay"
                    placeholder="Neighborhood"
                    value={form.customerDistrict}
                    onChange={(e) => set('customerDistrict', e.target.value)}
                  />
                  <InputField
                    id="customerCareAgent"
                    label="Customer care agent who filled the form"
                    placeholder="Agent name"
                    value={form.customerCareAgent}
                    onChange={(e) => set('customerCareAgent', e.target.value)}
                  />
                  <FormControl mb="24px">
                    <FormLabel fontSize="sm" fontWeight="bold" ms="10px">
                      Date & time received
                    </FormLabel>
                    <Input
                      type="datetime-local"
                      value={form.receivedAt}
                      onChange={(e) => set('receivedAt', e.target.value)}
                    />
                  </FormControl>
                </SimpleGrid>
              </FormSection>

              <FormSection
                title="Product details"
                description="Enter the product and any details that help identify it"
                accent="brand.500"
              >
                <SimpleGrid columns={{ base: 1, md: 2 }} gap="4px">
                  <FormControl mb="24px">
                    <FormLabel fontSize="sm" fontWeight="bold" ms="10px">
                      Product category *
                    </FormLabel>
                    <Input value={form.productCategory} placeholder="Enter a category" onChange={(e) => set('productCategory', e.target.value)} />
                  </FormControl>
                  <FormControl mb="24px">
                    <FormLabel fontSize="sm" fontWeight="bold" ms="10px">
                      Specific product *
                    </FormLabel>
                    <Input value={form.product} placeholder="Enter the product name" onChange={(e) => set('product', e.target.value)} />
                  </FormControl>
                  <InputField
                    id="batchNumber"
                    label="Batch number"
                    placeholder="If applicable"
                    value={form.batchNumber}
                    onChange={(e) => set('batchNumber', e.target.value)}
                  />
                  <FormControl mb="24px">
                    <FormLabel fontSize="sm" fontWeight="bold" ms="10px">
                      Expiry date
                    </FormLabel>
                    <Input
                      type="date"
                      value={form.expiryDate}
                      onChange={(e) => set('expiryDate', e.target.value)}
                    />
                  </FormControl>
                  <FormControl mb="24px">
                    <FormLabel fontSize="sm" fontWeight="bold" ms="10px">
                      Purchase date
                    </FormLabel>
                    <Input
                      type="date"
                      value={form.purchaseDate}
                      onChange={(e) => set('purchaseDate', e.target.value)}
                    />
                  </FormControl>
                  <InputField
                    id="purchaseLocation"
                    label="Purchase location"
                    placeholder="Store / retailer name"
                    value={form.purchaseLocation}
                    onChange={(e) => set('purchaseLocation', e.target.value)}
                  />
                  <InputField
                    id="quantityAffected"
                    label="Quantity affected"
                    placeholder="e.g. 1 pack, 2 liters"
                    value={form.quantityAffected}
                    onChange={(e) => set('quantityAffected', e.target.value)}
                  />
                </SimpleGrid>
              </FormSection>

              <FormSection
                title="Complaint details"
                description="How the customer contacted support and what they reported"
                accent="orange.400"
              >
                <SimpleGrid columns={{ base: 1, md: 2 }} gap="4px">
                  <FormControl mb="24px">
                    <FormLabel fontSize="sm" fontWeight="bold" ms="10px">
                      Channel received
                    </FormLabel>
                    <Select
                      value={form.channel}
                      onChange={(e) => set('channel', e.target.value)}
                    >
                      {CHANNELS.map((c) => (
                        <option key={c.value} value={c.value}>
                          {c.label}
                        </option>
                      ))}
                    </Select>
                  </FormControl>
                  <FormControl mb="24px">
                    <FormLabel fontSize="sm" fontWeight="bold" ms="10px">
                      Priority
                    </FormLabel>
                    <Select
                      value={form.priority}
                      onChange={(e) => set('priority', e.target.value)}
                    >
                      <option value="low">Low</option>
                      <option value="medium">Medium</option>
                      <option value="high">High</option>
                      <option value="critical">Critical</option>
                    </Select>
                  </FormControl>
                  <FormControl mb="24px">
                    <FormLabel fontSize="sm" fontWeight="bold" ms="10px">
                      Assign to team
                    </FormLabel>
                    <Select
                      value={form.assignedTo}
                      onChange={(e) => set('assignedTo', e.target.value)}
                    >
                      {ASSIGNEES.map((a) => (
                        <option key={a} value={a}>
                          {a}
                        </option>
                      ))}
                    </Select>
                  </FormControl>
                </SimpleGrid>
                <FormControl mb="20px">
                  <FormLabel fontSize="sm" fontWeight="bold" ms="10px">
                    Complaint description *
                  </FormLabel>
                  <Textarea
                    placeholder="Full details as reported by the customer — taste, smell, packaging, foreign object, etc."
                    value={form.description}
                    onChange={(e) => set('description', e.target.value)}
                    rows={5}
                  />
                </FormControl>
                <FormControl mb="8px">
                  <FormLabel fontSize="sm" fontWeight="bold" ms="10px">
                    Customer expectation
                  </FormLabel>
                  <Textarea
                    placeholder="Replacement, refund, apology, callback..."
                    value={form.customerExpectation}
                    onChange={(e) => set('customerExpectation', e.target.value)}
                    rows={2}
                  />
                </FormControl>
              </FormSection>

              <FormSection
                title="Supporting documents"
                description="Paste URLs for photos, packaging, receipts, or product evidence."
                accent="brand.500"
              >
                <AttachmentLinksField
                  label="Complaint attachment links"
                  hint="Paste a URL per link. These will be saved as reference links instead of uploading files."
                  attachments={form.attachments}
                  onChange={(attachments) => set('attachments', attachments)}
                />
              </FormSection>

              <Flex gap="12px" flexWrap="wrap" pt="8px">
                <Button
                  type="submit"
                  variant="brand"
                  size="lg"
                  isLoading={submitting}
                  px="32px"
                >
                  Register complaint
                </Button>
                <Button
                  type="button"
                  variant="outline"
                  size="lg"
                  onClick={() => setForm(createEmptyComplaintForm())}
                >
                  Clear form
                </Button>
              </Flex>
            </form>
          </Card>
        </Box>

        <Box>
          <Card p="24px" borderRadius="20px" mb="20px" bg="brand.500" color="white">
            <Text fontWeight="700" fontSize="lg" mb="8px">
              Pending investigation
            </Text>
            <Text fontSize="3xl" fontWeight="800" mb="4px">
              {complaints.filter((c) => c.status === 'pending').length}
            </Text>
            <Text fontSize="sm" opacity={0.9}>
              cases awaiting root cause analysis
            </Text>
          </Card>

          <Card p="20px" borderRadius="20px">
            <Text fontWeight="700" fontSize="md" color={textColor} mb="16px">
              Latest pending
            </Text>
            {recentPending.length === 0 ? (
              <Text color="gray.500" fontSize="sm">
                No pending complaints.
              </Text>
            ) : (
              recentPending.map((c) => {
                const cat = getCategoryMeta(c.productCategory);
                return (
                  <Box
                    key={c.id}
                    py="14px"
                    borderBottomWidth="1px"
                    borderColor="gray.100"
                  >
                    <Flex justify="space-between" mb="4px">
                      <Text fontWeight="600" fontSize="sm" color={textColor}>
                        {c.customerName}
                      </Text>
                      <Text fontSize="xs" color="brand.500">
                        {c.id}
                      </Text>
                    </Flex>
                    <Text fontSize="xs" color="gray.500" mb="4px">
                      {cat.label} ·{' '}
                      {getProductLabel(c.productCategory, c.product)}
                    </Text>
                    <Text fontSize="sm" color="gray.600" noOfLines={2}>
                      {c.description}
                    </Text>
                  </Box>
                );
              })
            )}
          </Card>
        </Box>
      </SimpleGrid>
    </Box>
  );
}
