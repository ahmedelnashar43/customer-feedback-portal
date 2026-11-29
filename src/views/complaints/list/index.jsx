import {
  Alert,
  AlertIcon,
  Badge,
  Box,
  Button,
  Center,
  Flex,
  Icon,
  IconButton,
  Menu,
  MenuButton,
  MenuItem,
  MenuList,
  SimpleGrid,
  Spinner,
  Table,
  Tbody,
  Td,
  Text,
  Th,
  Thead,
  Tr,
  useColorModeValue,
  useDisclosure,
  useToast,
} from '@chakra-ui/react';
import Card from 'components/card/Card';
import MiniStatistics from 'components/card/MiniStatistics';
import IconBox from 'components/icons/IconBox';
import ComplaintFilters from 'components/complaints/ComplaintFilters';
import ComplaintReportModal from 'components/complaints/ComplaintReportModal';
import InvestigationModal from 'components/complaints/InvestigationModal';
import PageHeader from 'components/layout/PageHeader';
import { useComplaints } from 'contexts/ComplaintsContext';
import { useAuth } from 'contexts/AuthContext';
import React, { useMemo, useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import {
  MdAssignment,
  MdCheckCircle,
  MdHourglassEmpty,
  MdBlock,
  MdMoreVert,
  MdScience,
  MdPictureAsPdf,
} from 'react-icons/md';
import {
  COMPLAINT_STATUSES,
  EMPTY_FILTERS,
  getCategoryMeta,
  getPriorityMeta,
  getProductLabel,
  getStatusMeta,
} from 'utils/complaintConstants';
import { filterComplaints } from 'utils/complaintFilters';
import { canDeleteComplaint } from 'utils/rolePermissions';

export default function ComplaintsList() {
  const {
    complaints,
    updateComplaint,
    deleteComplaint,
    restoreComplaint,
    deleteComplaintPermanently,
    loading,
    syncError,
  } = useComplaints();
  const { user } = useAuth();
  const toast = useToast();
  const textColor = useColorModeValue('navy.700', 'white');
  const [searchParams] = useSearchParams();
  const {
    isOpen: isReportOpen,
    onOpen: onReportOpen,
    onClose: onReportClose,
  } = useDisclosure();
  const [selectedReport, setSelectedReport] = useState(null);
  const borderColor = useColorModeValue('gray.200', 'whiteAlpha.200');
  const tabBarBg = useColorModeValue('cream.100', 'navy.800');
  const theadBg = useColorModeValue('brand.50', 'navy.700');
  const rowHoverBg = useColorModeValue('green.50', 'navy.700');
  const [filters, setFilters] = useState(EMPTY_FILTERS);
  const [statusTab, setStatusTab] = useState('all');
  const [showDeleted, setShowDeleted] = useState(false);
  const [selected, setSelected] = useState(null);
  const { isOpen, onOpen, onClose } = useDisclosure();
  const brandColor = useColorModeValue('brand.500', 'white');
  const boxBg = useColorModeValue('secondaryGray.300', 'whiteAlpha.100');

  // Handle search from URL query parameter
  useEffect(() => {
    const searchParam = searchParams.get('search');
    if (searchParam) {
      setFilters(prev => ({ ...prev, search: searchParam }));
    }
  }, [searchParams]);

  const tabFiltered = useMemo(() => {
    let list = filterComplaints(complaints, {
      ...filters,
      includeDeleted: showDeleted,
      status: statusTab === 'deleted' ? 'deleted' : filters.status,
    });
    if (statusTab !== 'all' && statusTab !== 'deleted') {
      list = list.filter((c) => c.status === statusTab);
    }
    return list.sort(
      (a, b) => new Date(b.receivedAt) - new Date(a.receivedAt),
    );
  }, [complaints, filters, statusTab, showDeleted]);

  const counts = useMemo(() => {
    const base = filterComplaints(complaints, { ...filters, status: '', includeDeleted: true });
    const tally = { all: base.length, deleted: base.filter((c) => c.isDeleted).length };
    COMPLAINT_STATUSES.forEach((s) => {
      tally[s.value] = base.filter((c) => !c.isDeleted && c.status === s.value).length;
    });
    return tally;
  }, [complaints, filters]);

  const openInvestigation = (complaint) => {
    setSelected(complaint);
    onOpen();
  };

  const handleRestoreComplaint = async (complaint) => {
    const result = await restoreComplaint(complaint.id);
    toast({
      title: result.success ? 'Complaint restored' : 'Restore failed',
      description: result.success ? undefined : result.error,
      status: result.success ? 'success' : 'error',
      duration: 4000,
      isClosable: true,
    });
  };

  const handlePermanentDelete = async (complaint) => {
    if (!window.confirm(`Permanently delete ${complaint.id}?`)) return;
    const result = await deleteComplaintPermanently(complaint.id);
    toast({
      title: result.success ? 'Complaint permanently deleted' : 'Delete failed',
      description: result.success ? undefined : result.error,
      status: result.success ? 'warning' : 'error',
      duration: 4000,
      isClosable: true,
    });
  };

  const handleSaveInvestigation = async (id, updates) => {
    const result = await updateComplaint(id, updates);
    if (result.success) {
      toast({
        title: 'Investigation saved',
        description: 'Thank you for updating this complaint.',
        status: 'success',
        duration: 4000,
      });
    } else {
      toast({
        title: 'Save failed',
        description: result.error,
        status: 'error',
        duration: 6000,
        isClosable: true,
      });
    }
  };

  const statusTabs = [
    { key: 'all', label: 'All' },
    ...COMPLAINT_STATUSES.map((s) => ({ key: s.value, label: s.label })),
    { key: 'deleted', label: 'Deleted' },
  ];

  // Pagination
  const [currentPage, setCurrentPage] = useState(1);
  const PAGE_SIZE = 10;
  const totalPages = Math.max(1, Math.ceil(tabFiltered.length / PAGE_SIZE));

  useEffect(() => {
    // reset to first page when filters or data change
    setCurrentPage(1);
  }, [tabFiltered]);

  const pageItems = tabFiltered.slice(
    (currentPage - 1) * PAGE_SIZE,
    currentPage * PAGE_SIZE,
  );

  return (
    <Box pt={{ base: '130px', md: '80px', xl: '80px' }}>
      <PageHeader
        title="Investigate Complaints"
        subtitle="Step 2 — Open pending cases, document root cause analysis and investigation outcomes, then mark as Completed or Voided."
      />

      {syncError && (
        <Alert status="error" borderRadius="12px" mb="24px" fontSize="sm">
          <AlertIcon />
          {syncError}
        </Alert>
      )}

      {loading ? (
        <Center py="80px">
          <Spinner size="xl" color="brand.500" thickness="4px" />
        </Center>
      ) : (
        <>
      <SimpleGrid columns={{ base: 1, md: 2, lg: 4 }} gap="20px" mb="24px">
        <MiniStatistics
          startContent={
            <IconBox
              w="56px"
              h="56px"
              bg={boxBg}
              icon={
                <Icon w="28px" h="28px" as={MdHourglassEmpty} color="orange.400" />
              }
            />
          }
          name="Pending"
          value={counts.pending || 0}
        />
        <MiniStatistics
          startContent={
            <IconBox
              w="56px"
              h="56px"
              bg={boxBg}
              icon={
                <Icon w="28px" h="28px" as={MdScience} color="blue.400" />
              }
            />
          }
          name="Under investigation"
          value={counts.under_investigation || 0}
        />
        <MiniStatistics
          startContent={
            <IconBox
              w="56px"
              h="56px"
              bg={boxBg}
              icon={
                <Icon w="28px" h="28px" as={MdCheckCircle} color="green.400" />
              }
            />
          }
          name="Completed"
          value={counts.completed || 0}
        />
        <MiniStatistics
          startContent={
            <IconBox
              w="56px"
              h="56px"
              bg={boxBg}
              icon={
                <Icon w="28px" h="28px" as={MdBlock} color="red.400" />
              }
            />
          }
          name="Voided"
          value={counts.voided || 0}
        />
      </SimpleGrid>

      <ComplaintFilters
        filters={filters}
        onChange={setFilters}
        onReset={setFilters}
        showStatus={false}
      />

      <Card p="0" overflow="hidden" borderRadius="20px">
        <Flex
          gap="8px"
          p="16px"
          flexWrap="wrap"
          borderBottomWidth="1px"
          borderColor={borderColor}
          bg={tabBarBg}
        >
          {statusTabs.map((tab) => (
            <Button
              key={tab.key}
              size="sm"
              variant={statusTab === tab.key ? 'brand' : 'outline'}
              onClick={() => {
                setStatusTab(tab.key);
                setShowDeleted(tab.key === 'deleted');
              }}
            >
              {tab.label}
              <Badge ml="8px" borderRadius="full">
                {counts[tab.key] ?? 0}
              </Badge>
            </Button>
          ))}
        </Flex>

        <Box overflowX="auto">
          <Table variant="simple" size="sm">
            <Thead bg={theadBg}>
              <Tr>
                <Th>ID</Th>
                <Th>Customer</Th>
                <Th>Category</Th>
                <Th>Product</Th>
                <Th>Batch</Th>
                <Th>Priority</Th>
                <Th>Status</Th>
                <Th>Root cause</Th>
                <Th w="120px">Actions</Th>
              </Tr>
            </Thead>
            <Tbody>
              {tabFiltered.length === 0 ? (
                <Tr>
                  <Td colSpan={9} textAlign="center" py="48px" color="gray.500">
                    No complaints found.
                  </Td>
                </Tr>
              ) : (
                pageItems.map((c) => {
                  const statusMeta = getStatusMeta(c.status);
                  const priorityMeta = getPriorityMeta(c.priority);
                  const catMeta = getCategoryMeta(c.productCategory);
                  return (
                    <Tr key={c.id} _hover={{ bg: rowHoverBg }}>
                      <Td fontWeight="700" fontSize="xs" color="brand.600">
                        {c.id}
                      </Td>
                      <Td>
                        <Text fontSize="sm" fontWeight="600">
                          {c.customerName}
                        </Text>
                        <Text fontSize="xs" color="gray.500">
                          {c.customerPhone}
                        </Text>
                      </Td>
                      <Td>
                        <Badge colorScheme={catMeta.color} fontSize="xs">
                          {catMeta.label}
                        </Badge>
                      </Td>
                      <Td fontSize="xs" maxW="120px">
                        {getProductLabel(c.productCategory, c.product)}
                      </Td>
                      <Td fontSize="xs">{c.batchNumber || '—'}</Td>
                      <Td>
                        <Badge colorScheme={priorityMeta.color} fontSize="xs">
                          {priorityMeta.label}
                        </Badge>
                      </Td>
                      <Td>
                        <Badge colorScheme={statusMeta.color}>{statusMeta.label}</Badge>
                      </Td>
                      <Td fontSize="xs" color="gray.600" maxW="100px" isTruncated>
                        {c.rootCause ? c.rootCause.replace(/_/g, ' ') : '—'}
                      </Td>
                      <Td>
                        <Flex gap="4px" flexWrap="wrap">
                          {!showDeleted ? (
                            <>
                              <Button
                                size="xs"
                                variant="brand"
                                leftIcon={<MdAssignment />}
                                onClick={() => openInvestigation(c)}
                              >
                                Investigate
                              </Button>
                              <Button
                                size="xs"
                                variant="outline"
                                leftIcon={<Icon as={MdPictureAsPdf} />}
                                onClick={() => {
                                  setSelectedReport(c);
                                  onReportOpen();
                                }}
                              >
                                Report
                              </Button>
                            </>
                          ) : (
                            <>
                              <Button
                                size="xs"
                                colorScheme="green"
                                onClick={() => handleRestoreComplaint(c)}
                              >
                                Restore
                              </Button>
                              <Button
                                size="xs"
                                variant="outline"
                                colorScheme="red"
                                onClick={() => handlePermanentDelete(c)}
                              >
                                Delete permanently
                              </Button>
                            </>
                          )}
                          {!showDeleted && (
                            <Menu>
                              <MenuButton
                                as={IconButton}
                                icon={<MdMoreVert />}
                                variant="ghost"
                                size="xs"
                                aria-label="More"
                              />
                              <MenuList>
                                {canDeleteComplaint(user?.role) && (
                                  <MenuItem
                                    color="red.500"
                                    onClick={async () => {
                                      if (!window.confirm(`Move ${c.id} to Deleted?`)) return;
                                      const result = await deleteComplaint(c.id);
                                      toast({
                                        title: result.success ? 'Moved to deleted' : 'Delete failed',
                                        description: result.success ? undefined : result.error,
                                        status: result.success ? 'info' : 'error',
                                        duration: 4000,
                                        isClosable: true,
                                      });
                                    }}
                                  >
                                    Move to deleted
                                  </MenuItem>
                                )}
                              </MenuList>
                            </Menu>
                          )}
                        </Flex>
                      </Td>
                    </Tr>
                  );
                })
              )}
            </Tbody>
          </Table>
        </Box>

        {totalPages > 1 && (
          <Flex justify="center" gap="8px" p="12px">
            {Array.from({ length: totalPages }).map((_, i) => {
              const page = i + 1;
              return (
                <Button
                  key={page}
                  size="sm"
                  variant={currentPage === page ? 'brand' : 'outline'}
                  onClick={() => setCurrentPage(page)}
                >
                  {`Page ${page}`}
                </Button>
              );
            })}
          </Flex>
        )}
      </Card>
        </>
      )}

      <InvestigationModal
        complaint={selected}
        isOpen={isOpen}
        onClose={onClose}
        onSave={handleSaveInvestigation}
      />
      <ComplaintReportModal
        complaint={selectedReport}
        isOpen={isReportOpen}
        onClose={onReportClose}
      />
    </Box>
  );
}
