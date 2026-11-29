import {
  Badge,
  Box,
  Button,
  Center,
  SimpleGrid,
  Text,
  useColorModeValue,
} from '@chakra-ui/react';
import React, { useEffect, useMemo, useState } from 'react';
import { MdDownload } from 'react-icons/md';
import PageHeader from 'components/layout/PageHeader';
import AnalyticsChartCard from 'components/analytics/AnalyticsChartCard';
import AnalyticsKpiCard from 'components/analytics/AnalyticsKpiCard';
import ModernBarChart from 'components/analytics/charts/ModernBarChart';
import ModernDonutChart from 'components/analytics/charts/ModernDonutChart';
import { useAuth } from 'contexts/AuthContext';
import { subscribePublicSubmissions } from 'services/publicComplaints';

function ChartEmpty() {
  return (
    <Center minH="260px" flexDirection="column" gap="8px">
      <Box w="48px" h="48px" borderRadius="full" bg="brand.50" display="flex" alignItems="center" justifyContent="center" fontSize="24px" color="brand.400">
        —
      </Box>
      <Text color="gray.500" fontSize="sm">No public feedback data yet</Text>
    </Center>
  );
}

function escapeCsvCell(value) {
  const text = String(value || '');
  return (/^(\s*[=+@-]|[\t\r\n])/.test(text) ? "'" + text : text).replace(/"/g, '""');
}

function exportPublicSubmissionsCsv(items) {
  const rows = items.map((item) => ({
    id: item.id,
    type: item.type || 'complaint',
    name: item.name || '',
    email: item.email || '',
    phone: item.phone || '',
    location: item.location || '',
    address: item.address || '',
    message: item.message || '',
    receivedAt: item.receivedAt || '',
  }));

  const headers = ['id', 'type', 'name', 'email', 'phone', 'location', 'address', 'message', 'receivedAt'];
  const csv = [headers.join(','), ...rows.map((row) => headers.map((header) => `"${escapeCsvCell(row[header])}"`).join(','))].join('\n');
  const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
  const url = window.URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = 'public-feedback-analytics.csv';
  link.click();
  window.URL.revokeObjectURL(url);
}

export default function PublicAnalytics() {
  const { user } = useAuth();
  const [submissions, setSubmissions] = useState([]);
  const [loadError, setLoadError] = useState(false);
  const pageBg = useColorModeValue('cream.50', 'navy.900');

  useEffect(() => subscribePublicSubmissions(user?.uid, setSubmissions, () => setLoadError(true)), [user?.uid]);


  const total = submissions.length;
  const complaints = submissions.filter((item) => item.type === 'complaint').length;
  const suggestions = submissions.filter((item) => item.type === 'suggestion').length;
  const byType = useMemo(() => {
    const data = [
      { label: 'Complaints', value: complaints },
      { label: 'Suggestions', value: suggestions },
    ].filter((item) => item.value > 0);
    return data;
  }, [complaints, suggestions]);

  const byLocation = useMemo(() => {
    const map = {};
    submissions.forEach((item) => {
      const key = item.location || 'Unknown';
      map[key] = (map[key] || 0) + 1;
    });
    return Object.entries(map)
      .sort((a, b) => b[1] - a[1])
      .slice(0, 8)
      .map(([label, value]) => ({ label, value }));
  }, [submissions]);

  const recent = useMemo(() => submissions.slice(0, 8), [submissions]);

  if (loadError) return <Text role="alert">Could not load customer feedback.</Text>;

  return (
    <Box pt={{ base: '130px', md: '80px', xl: '80px' }} pb="48px" bg={pageBg} mx={{ base: '-20px', md: '-30px' }} px={{ base: '20px', md: '30px' }} minH="100vh">
      <PageHeader title="Public Analytics" subtitle="Customer feedback submitted from the landing page.">
        <Button leftIcon={<MdDownload />} variant="brand" size="sm" mt="12px" borderRadius="12px" onClick={() => exportPublicSubmissionsCsv(submissions)} isDisabled={!submissions.length}>
          Export feedback (CSV)
        </Button>
      </PageHeader>

      <SimpleGrid columns={{ base: 1, md: 3 }} spacing={6} mb={8}>
        <AnalyticsKpiCard label="Total feedback" value={total} />
        <AnalyticsKpiCard label="Complaints" value={complaints} />
        <AnalyticsKpiCard label="Suggestions" value={suggestions} />
      </SimpleGrid>

      <SimpleGrid columns={{ base: 1, lg: 2 }} spacing={6} mb={6}>
        <AnalyticsChartCard title="Feedback by type" accent="green.400">
          {byType.length ? <ModernDonutChart data={byType} /> : <ChartEmpty />}
        </AnalyticsChartCard>
        <AnalyticsChartCard title="Feedback by location" accent="blue.400">
          {byLocation.length ? <ModernBarChart data={byLocation} /> : <ChartEmpty />}
        </AnalyticsChartCard>
      </SimpleGrid>

      <AnalyticsChartCard title="Latest submissions" minH="auto">
        {recent.length ? (
          <Box display="grid" gap={3}>
            {recent.map((item) => (
              <Box key={item.id} borderWidth="1px" borderColor="gray.200" borderRadius="12px" p={4}>
                <Box display="flex" justifyContent="space-between" alignItems="center" gap={3} mb={2}>
                  <Text fontWeight="700">{item.name || 'Anonymous'}</Text>
                  <Badge colorScheme={item.type === 'complaint' ? 'red' : 'green'}>{item.type || 'complaint'}</Badge>
                </Box>
                <Text fontSize="sm" color="gray.600" mb={2}>{item.message || 'No message provided'}</Text>
                <Text fontSize="xs" color="gray.500">{item.location || 'No location'} • {item.email || 'No email'} • {item.receivedAt ? new Date(item.receivedAt).toLocaleString() : 'Unknown'}</Text>
              </Box>
            ))}
          </Box>
        ) : (
          <ChartEmpty />
        )}
      </AnalyticsChartCard>
    </Box>
  );
}
