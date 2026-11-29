import {
  Badge,
  Box,
  Button,
  Center,
  SimpleGrid,
  Text,
  useColorModeValue,
} from '@chakra-ui/react';
import AnalyticsChartCard from 'components/analytics/AnalyticsChartCard';
import AnalyticsKpiCard from 'components/analytics/AnalyticsKpiCard';
import AnalyticsTable from 'components/analytics/AnalyticsTable';
import WorkflowPipeline from 'components/analytics/WorkflowPipeline';
import ModernAreaChart from 'components/analytics/charts/ModernAreaChart';
import ModernBarChart from 'components/analytics/charts/ModernBarChart';
import ModernDonutChart from 'components/analytics/charts/ModernDonutChart';
import ModernHorizontalBar from 'components/analytics/charts/ModernHorizontalBar';
import ModernStackedBar from 'components/analytics/charts/ModernStackedBar';
import ComplaintFilters from 'components/complaints/ComplaintFilters';
import PageHeader from 'components/layout/PageHeader';
import { useComplaints } from 'contexts/ComplaintsContext';
import React, { useMemo, useState } from 'react';
import { MdDownload } from 'react-icons/md';
import {
  COMPLAINT_STATUSES,
  EMPTY_FILTERS,
} from 'utils/complaintConstants';
import { filterComplaints, groupByCategory, groupByStatus } from 'utils/complaintFilters';
import {
  categoryStatusMatrix,
  channelChart,
  cityPerformance,
  complaintsByPeriod,
  computeKPIs,
  exportComplaintsCsv,
  groupByField,
  groupByProduct,
  outcomeChart,
  priorityChart,
  productPerformance,
  rootCauseChart,
  statusTrendByMonth,
  teamPerformance,
  topBatches,
} from 'utils/analyticsUtils';
import { periodToRecharts, statusTrendToRecharts, toChartData } from 'utils/chartDataHelpers';
import {
  CATEGORY_COLORS,
  COMPLAINT_CHART,
  STATUS_COLORS,
} from 'theme/analyticsTheme';

function ChartEmpty() {
  return (
    <Center minH="260px" flexDirection="column" gap="8px">
      <Box
        w="48px"
        h="48px"
        borderRadius="full"
        bg="brand.50"
        display="flex"
        alignItems="center"
        justifyContent="center"
        fontSize="24px"
        color="brand.400"
      >
        —
      </Box>
      <Text color="gray.500" fontSize="sm">
        No data for the selected filters
      </Text>
    </Center>
  );
}

function SectionTitle({ children }) {
  const color = useColorModeValue('brand.700', 'brand.300');
  return (
    <Text fontWeight="800" fontSize="lg" color={color} mb="20px" mt="8px">
      {children}
    </Text>
  );
}

export default function ComplaintsAnalytics() {
  const { complaints } = useComplaints();
  const [filters, setFilters] = useState(EMPTY_FILTERS);
  const funnelBg = useColorModeValue('white', 'navy.800');
  const funnelBorder = useColorModeValue('brand.100', 'whiteAlpha.200');
  const statusCardBg = useColorModeValue('cream.50', 'navy.700');
  const pipelineTrackBg = useColorModeValue('gray.100', 'whiteAlpha.100');
  const pageBg = useColorModeValue(
    'cream.50',
    'navy.900',
  );

  const filtered = useMemo(
    () => filterComplaints(complaints, filters),
    [complaints, filters],
  );

  const kpis = useMemo(() => computeKPIs(filtered), [filtered]);
  const statusCounts = useMemo(() => groupByStatus(filtered), [filtered]);
  const categoryCounts = useMemo(() => groupByCategory(filtered), [filtered]);

  const monthlyData = useMemo(
    () => periodToRecharts(complaintsByPeriod(filtered, 'month', 12)),
    [filtered],
  );
  const weeklyData = useMemo(
    () => periodToRecharts(complaintsByPeriod(filtered, 'week', 8)),
    [filtered],
  );
  const stackedTrend = useMemo(() => {
    const trend = statusTrendByMonth(filtered, 6);
    return statusTrendToRecharts(trend, COMPLAINT_STATUSES);
  }, [filtered]);

  const statusDonut = useMemo(
    () =>
      COMPLAINT_STATUSES.map((s) => ({
        name: s.label,
        value: statusCounts[s.value] || 0,
      })).filter((d) => d.value > 0),
    [statusCounts],
  );

  const categoryDonut = useMemo(
    () =>
      Object.entries(categoryCounts).map(([name, value]) => ({ name, value })),
    [categoryCounts],
  );

  const priorityDonut = useMemo(() => {
    const p = priorityChart(filtered);
    return toChartData(p.labels, p.values).filter((d) => d.value > 0);
  }, [filtered]);

  const channelDonut = useMemo(() => {
    const c = channelChart(filtered);
    const colors = ['#87446C', '#3B82F6', '#F59E0B', '#8B5CF6', '#EC4899', '#64748B'];
    return {
      data: toChartData(c.labels, c.values).filter((d) => d.value > 0),
      colors,
    };
  }, [filtered]);

  const productBar = useMemo(() => {
    const c = groupByProduct(filtered);
    const entries = Object.entries(c)
      .sort((a, b) => b[1] - a[1])
      .slice(0, 8);
    return entries.map(([label, value]) => ({ label, name: label, value }));
  }, [filtered]);

  const cityBar = useMemo(() => {
    const c = cityPerformance(filtered);
    return toChartData(c.labels.slice(0, 10), c.values.slice(0, 10));
  }, [filtered]);

  const rootBar = useMemo(() => {
    const r = rootCauseChart(filtered);
    return toChartData(r.labels, r.values);
  }, [filtered]);

  const outcomeBar = useMemo(() => {
    const o = outcomeChart(filtered);
    return toChartData(o.labels, o.values);
  }, [filtered]);

  const purchaseBar = useMemo(() => {
    const c = groupByField(filtered, 'purchaseLocation', 'Not specified');
    const entries = Object.entries(c)
      .sort((a, b) => b[1] - a[1])
      .slice(0, 8);
    return entries.map(([label, value]) => ({ label, name: label, value }));
  }, [filtered]);

  const catMatrix = useMemo(() => categoryStatusMatrix(filtered), [filtered]);
  const teams = useMemo(() => teamPerformance(filtered), [filtered]);
  const batches = useMemo(() => topBatches(filtered), [filtered]);
  const products = useMemo(() => productPerformance(filtered), [filtered]);

  const hasData = filtered.length > 0;

  const stackedSeries = COMPLAINT_STATUSES.map((s, i) => ({
    key: s.value,
    name: s.label,
    color: STATUS_COLORS[i],
  }));

  return (
    <Box
      pt={{ base: '130px', md: '80px', xl: '80px' }}
      pb="48px"
      bg={pageBg}
      mx={{ base: '-20px', md: '-30px' }}
      px={{ base: '20px', md: '30px' }}
      minH="100vh"
    >
      <PageHeader
        title="Analytics & Insights"
        subtitle="Interactive dashboards powered by Recharts — explore every dimension of complaints with smooth, modern visualizations."
      >
        <Button
          leftIcon={<MdDownload />}
          variant="brand"
          size="sm"
          mt="12px"
          borderRadius="12px"
          onClick={() => exportComplaintsCsv(filtered)}
          isDisabled={!hasData}
        >
          Export filtered data (CSV)
        </Button>
      </PageHeader>

      <ComplaintFilters filters={filters} onChange={setFilters} onReset={setFilters} />

      <SectionTitle>Executive summary</SectionTitle>
      <SimpleGrid columns={{ base: 2, md: 3, lg: 4, xl: 6 }} gap="16px" mb="40px">
        <AnalyticsKpiCard label="Total" value={kpis.total} accent={COMPLAINT_CHART.primary} />
        <AnalyticsKpiCard label="Open backlog" value={kpis.open} hint="Pending + active" accent={COMPLAINT_CHART.pending} />
        <AnalyticsKpiCard label="Pending" value={kpis.pending} accent={COMPLAINT_CHART.pending} />
        <AnalyticsKpiCard label="Investigating" value={kpis.investigating} accent={COMPLAINT_CHART.investigating} />
        <AnalyticsKpiCard label="Completed" value={kpis.completed} accent={COMPLAINT_CHART.completed} />
        <AnalyticsKpiCard label="Voided" value={kpis.voided} accent={COMPLAINT_CHART.voided} />
        <AnalyticsKpiCard label="Completion rate" value={`${kpis.completionRate}%`} accent={COMPLAINT_CHART.completed} />
        <AnalyticsKpiCard label="Void rate" value={`${kpis.voidRate}%`} />
        <AnalyticsKpiCard label="Investigated" value={`${kpis.investigationRate}%`} />
        <AnalyticsKpiCard label="Avg. resolution" value={`${kpis.avgResolution}d`} />
        <AnalyticsKpiCard label="Avg. investigation" value={`${kpis.avgInvestigation}d`} />
        <AnalyticsKpiCard label="Critical + high" value={kpis.critical + kpis.high} accent={COMPLAINT_CHART.critical} />
        <AnalyticsKpiCard label="Unassigned" value={kpis.unassigned} />
        <AnalyticsKpiCard label="Batch recorded" value={`${kpis.batchRate}%`} />
        <AnalyticsKpiCard label="This month" value={kpis.thisMonth} />
        <AnalyticsKpiCard label="Top category" value={kpis.topCategoryLabel} />
      </SimpleGrid>

      <SectionTitle>Complaint workflow</SectionTitle>
      <WorkflowPipeline
        statusCounts={statusCounts}
        total={kpis.total}
        funnelBg={funnelBg}
        funnelBorder={funnelBorder}
        statusCardBg={statusCardBg}
        pipelineTrackBg={pipelineTrackBg}
      />

      <SectionTitle>Trends over time</SectionTitle>
      <SimpleGrid columns={{ base: 1, lg: 2 }} gap="24px" mb="24px">
        <AnalyticsChartCard
          title="Monthly volume"
          subtitle="Complaints received per month"
          accent={COMPLAINT_CHART.primary}
          badge={
            <Badge colorScheme="green" borderRadius="full">
              12 mo
            </Badge>
          }
        >
          {monthlyData.length > 0 ? (
            <ModernBarChart data={monthlyData} color={COMPLAINT_CHART.primaryDark} height={300} />
          ) : (
            <ChartEmpty />
          )}
        </AnalyticsChartCard>
        <AnalyticsChartCard
          title="Weekly trend"
          subtitle="Smooth area chart — last 8 weeks"
          accent={COMPLAINT_CHART.primaryLight}
        >
          {weeklyData.length > 0 ? (
            <ModernAreaChart
              data={weeklyData}
              color={COMPLAINT_CHART.primary}
              height={300}
              gradientId="weeklyGrad"
            />
          ) : (
            <ChartEmpty />
          )}
        </AnalyticsChartCard>
      </SimpleGrid>
      <Box mb="40px">
        <AnalyticsChartCard
          title="Status evolution"
          subtitle="Stacked view — how cases move through the pipeline"
          accent="blue.400"
          minH="400px"
        >
          {stackedTrend.length > 0 ? (
            <ModernStackedBar
              data={stackedTrend}
              series={stackedSeries}
              height={340}
            />
          ) : (
            <ChartEmpty />
          )}
        </AnalyticsChartCard>
      </Box>

      <SectionTitle>Product analytics</SectionTitle>
      <SimpleGrid columns={{ base: 1, md: 2, lg: 3 }} gap="24px" mb="24px">
        <AnalyticsChartCard title="By category" accent={COMPLAINT_CHART.milk}>
          {categoryDonut.length > 0 ? (
            <ModernDonutChart data={categoryDonut} colors={CATEGORY_COLORS} />
          ) : (
            <ChartEmpty />
          )}
        </AnalyticsChartCard>
        <AnalyticsChartCard title="By status" accent={COMPLAINT_CHART.primary}>
          {statusDonut.length > 0 ? (
            <ModernDonutChart data={statusDonut} colors={STATUS_COLORS} />
          ) : (
            <ChartEmpty />
          )}
        </AnalyticsChartCard>
        <AnalyticsChartCard title="By priority" accent="orange.400">
          {priorityDonut.length > 0 ? (
            <ModernDonutChart
              data={priorityDonut}
              colors={['#94A3B8', '#3B82F6', '#F59E0B', '#EF4444']}
            />
          ) : (
            <ChartEmpty />
          )}
        </AnalyticsChartCard>
      </SimpleGrid>
      <SimpleGrid columns={{ base: 1, lg: 2 }} gap="24px" mb="40px">
        <AnalyticsChartCard
          title="Top products"
          subtitle="Most reported SKUs"
          accent={COMPLAINT_CHART.milk}
        >
          {productBar.length > 0 ? (
            <ModernHorizontalBar
              data={productBar}
              colors={CATEGORY_COLORS}
            />
          ) : (
            <ChartEmpty />
          )}
        </AnalyticsChartCard>
        <AnalyticsChartCard title="Category × status" minH="auto" accent={COMPLAINT_CHART.fermented}>
          <AnalyticsTable
            columns={[
              { key: 'category', label: 'Category' },
              { key: 'total', label: 'Total' },
              { key: 'pending', label: 'Pending' },
              { key: 'investigating', label: 'Active' },
              { key: 'completed', label: 'Done' },
              { key: 'voided', label: 'Voided' },
            ]}
            rows={catMatrix}
          />
        </AnalyticsChartCard>
      </SimpleGrid>

      <SectionTitle>Investigation & quality</SectionTitle>
      <SimpleGrid columns={{ base: 1, lg: 2 }} gap="24px" mb="40px">
        <AnalyticsChartCard
          title="Root cause analysis"
          subtitle="Manufacturing, packaging, cold chain…"
          accent="red.400"
        >
          {rootBar.length > 0 ? (
            <ModernHorizontalBar
              data={rootBar}
              singleColor="#EF4444"
            />
          ) : (
            <ChartEmpty />
          )}
        </AnalyticsChartCard>
        <AnalyticsChartCard
          title="Investigation outcomes"
          subtitle="Replacement, refund, recall…"
          accent={COMPLAINT_CHART.fermented}
        >
          {outcomeBar.length > 0 ? (
            <ModernHorizontalBar
              data={outcomeBar}
              singleColor={COMPLAINT_CHART.fermented}
            />
          ) : (
            <ChartEmpty />
          )}
        </AnalyticsChartCard>
      </SimpleGrid>

      <SectionTitle>Customer & channel</SectionTitle>
      <SimpleGrid columns={{ base: 1, lg: 3 }} gap="24px" mb="40px">
        <AnalyticsChartCard title="By city" subtitle="Geographic distribution" accent={COMPLAINT_CHART.primary}>
          {cityBar.length > 0 ? (
            <ModernHorizontalBar data={cityBar} singleColor={COMPLAINT_CHART.primary} />
          ) : (
            <ChartEmpty />
          )}
        </AnalyticsChartCard>
        <AnalyticsChartCard title="Contact channel" accent="blue.400">
          {channelDonut.data.length > 0 ? (
            <ModernDonutChart data={channelDonut.data} colors={channelDonut.colors} />
          ) : (
            <ChartEmpty />
          )}
        </AnalyticsChartCard>
        <AnalyticsChartCard title="Purchase location" accent="orange.400">
          {purchaseBar.length > 0 ? (
            <ModernHorizontalBar data={purchaseBar} singleColor={COMPLAINT_CHART.juice} />
          ) : (
            <ChartEmpty />
          )}
        </AnalyticsChartCard>
      </SimpleGrid>

      <SectionTitle>Operations & batch tracking</SectionTitle>
      <SimpleGrid columns={{ base: 1, lg: 2 }} gap="24px" mb="24px">
        <AnalyticsChartCard title="Team performance" minH="auto">
          <AnalyticsTable
            columns={[
              { key: 'team', label: 'Team' },
              { key: 'total', label: 'Total' },
              { key: 'pending', label: 'Pending' },
              { key: 'investigating', label: 'Active' },
              { key: 'completed', label: 'Done' },
              {
                key: 'completionRate',
                label: 'Done %',
                render: (r) => `${r.completionRate}%`,
              },
            ]}
            rows={teams}
          />
        </AnalyticsChartCard>
        <AnalyticsChartCard
          title="Recurring batch alerts"
          subtitle="Batches with multiple complaints"
          minH="auto"
          accent="red.400"
        >
          <AnalyticsTable
            columns={[
              { key: 'batch', label: 'Batch #' },
              { key: 'count', label: 'Count' },
              { key: 'products', label: 'Products' },
            ]}
            rows={batches}
            emptyMessage="No batch numbers recorded"
          />
        </AnalyticsChartCard>
      </SimpleGrid>

      <AnalyticsChartCard title="Product performance detail" minH="auto" mb="24px">
        <AnalyticsTable
          columns={[
            { key: 'product', label: 'Product' },
            { key: 'category', label: 'Category' },
            { key: 'total', label: 'Total' },
            { key: 'pending', label: 'Pending' },
            { key: 'completed', label: 'Completed' },
            { key: 'voided', label: 'Voided' },
          ]}
          rows={products}
        />
      </AnalyticsChartCard>
    </Box>
  );
}
