import {
  CHANNELS,
  COMPLAINT_STATUSES,
  INVESTIGATION_OUTCOMES,
  PRIORITIES,
  getCategoryMeta,
  ROOT_CAUSE_OPTIONS,
  getProductLabel,
} from './complaintConstants';

export function groupByField(complaints, field, fallback = 'Unknown') {
  const counts = Object.create(null);
  complaints.forEach((c) => {
    const key = c[field] || fallback;
    counts[key] = (counts[key] || 0) + 1;
  });
  return counts;
}

export function countsToChart(counts, labelMap = {}) {
  const entries = Object.entries(counts)
    .filter(([k]) => k && k !== '')
    .sort((a, b) => b[1] - a[1]);
  return {
    labels: entries.map(([k]) => labelMap[k] || formatLabel(k)),
    values: entries.map(([, v]) => v),
    keys: entries.map(([k]) => k),
  };
}

function formatLabel(key) {
  return key.replace(/_/g, ' ').replace(/\b\w/g, (c) => c.toUpperCase());
}

export function getOptionLabel(options, value) {
  return options.find((o) => o.value === value)?.label || formatLabel(value);
}

export function complaintsByPeriod(complaints, period = 'month', limit = 12) {
  const buckets = {};
  complaints.forEach((c) => {
    const d = new Date(c.receivedAt);
    let key;
    if (period === 'day') {
      key = d.toISOString().slice(0, 10);
    } else if (period === 'week') {
      const start = new Date(d);
      start.setDate(d.getDate() - d.getDay());
      key = start.toISOString().slice(0, 10);
    } else {
      key = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}`;
    }
    buckets[key] = (buckets[key] || 0) + 1;
  });
  return Object.entries(buckets)
    .sort(([a], [b]) => a.localeCompare(b))
    .slice(-limit);
}

export function statusTrendByMonth(complaints, months = 6) {
  const periodData = complaintsByPeriod(complaints, 'month', months);
  const monthKeys = periodData.map(([m]) => m);
  const series = COMPLAINT_STATUSES.map((s) => ({
    name: s.label,
    data: monthKeys.map((month) => {
      return complaints.filter((c) => {
        const d = new Date(c.receivedAt);
        const key = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}`;
        return key === month && c.status === s.value;
      }).length;
    }),
  }));
  return { categories: monthKeys, series };
}

export function groupByProduct(complaints) {
  const counts = Object.create(null);
  complaints.forEach((c) => {
    const label = getProductLabel(c.productCategory, c.product);
    counts[label] = (counts[label] || 0) + 1;
  });
  return counts;
}

export function computeKPIs(complaints) {
  const total = complaints.length;
  const pending = complaints.filter((c) => c.status === 'pending').length;
  const investigating = complaints.filter(
    (c) => c.status === 'under_investigation',
  ).length;
  const completed = complaints.filter((c) => c.status === 'completed').length;
  const voided = complaints.filter((c) => c.status === 'voided').length;
  const open = pending + investigating;
  const critical = complaints.filter((c) => c.priority === 'critical').length;
  const high = complaints.filter((c) => c.priority === 'high').length;
  const withBatch = complaints.filter((c) => c.batchNumber?.trim()).length;
  const investigated = complaints.filter((c) => c.rootCause?.trim()).length;
  const unassigned = complaints.filter(
    (c) => !c.assignedTo || c.assignedTo === 'Unassigned',
  ).length;

  const completedCases = complaints.filter((c) => c.status === 'completed');
  const resolutionDays = completedCases.map((c) => {
    const end = new Date(c.investigatedAt || c.updatedAt);
    return Math.max(
      (end - new Date(c.receivedAt)) / (1000 * 60 * 60 * 24),
      0,
    );
  });
  const avgResolution =
    resolutionDays.length > 0
      ? (resolutionDays.reduce((a, b) => a + b, 0) / resolutionDays.length).toFixed(1)
      : '—';

  const investigatedCases = complaints.filter((c) => c.investigatedAt);
  const investigationDays = investigatedCases.map((c) =>
    Math.max(
      (new Date(c.investigatedAt) - new Date(c.receivedAt)) /
        (1000 * 60 * 60 * 24),
      0,
    ),
  );
  const avgInvestigation =
    investigationDays.length > 0
      ? (
          investigationDays.reduce((a, b) => a + b, 0) /
          investigationDays.length
        ).toFixed(1)
      : '—';

  const closedTotal = completed + voided;
  const completionRate =
    total > 0 ? ((completed / total) * 100).toFixed(1) : '0';
  const voidRate = total > 0 ? ((voided / total) * 100).toFixed(1) : '0';
  const investigationRate =
    total > 0 ? ((investigated / total) * 100).toFixed(1) : '0';

  const categoryCounts = groupByField(complaints, 'productCategory', 'other');
  const topCategory =
    Object.entries(categoryCounts).sort((a, b) => b[1] - a[1])[0]?.[0] || '—';
  const topCategoryLabel =
    getCategoryMeta(topCategory).label;

  const now = new Date();
  const thisMonth = complaints.filter((c) => {
    const d = new Date(c.receivedAt);
    return (
      d.getMonth() === now.getMonth() && d.getFullYear() === now.getFullYear()
    );
  }).length;

  return {
    total,
    pending,
    investigating,
    completed,
    voided,
    open,
    critical,
    high,
    withBatch,
    investigated,
    unassigned,
    avgResolution,
    avgInvestigation,
    completionRate,
    voidRate,
    investigationRate,
    topCategoryLabel,
    thisMonth,
    batchRate: total > 0 ? ((withBatch / total) * 100).toFixed(0) : '0',
  };
}

export function categoryStatusMatrix(complaints) {
  return [...new Set(complaints.map((c) => c.productCategory || 'Other'))].map((category) => {
    const subset = complaints.filter((c) => (c.productCategory || 'Other') === category);
    return {
      category,
      total: subset.length,
      pending: subset.filter((c) => c.status === 'pending').length,
      investigating: subset.filter((c) => c.status === 'under_investigation')
        .length,
      completed: subset.filter((c) => c.status === 'completed').length,
      voided: subset.filter((c) => c.status === 'voided').length,
    };
  });
}

export function teamPerformance(complaints) {
  const teams = [...new Set(complaints.map((c) => c.assignedTo || 'Unassigned'))];
  return teams.map((team) => {
    const subset = complaints.filter(
      (c) => (c.assignedTo || 'Unassigned') === team,
    );
    const completed = subset.filter((c) => c.status === 'completed').length;
    return {
      team,
      total: subset.length,
      pending: subset.filter((c) => c.status === 'pending').length,
      investigating: subset.filter((c) => c.status === 'under_investigation')
        .length,
      completed,
      voided: subset.filter((c) => c.status === 'voided').length,
      completionRate:
        subset.length > 0
          ? ((completed / subset.length) * 100).toFixed(0)
          : '0',
    };
  }).sort((a, b) => b.total - a.total);
}

export function topBatches(complaints, limit = 10) {
  const batches = {};
  complaints.forEach((c) => {
    const b = c.batchNumber?.trim();
    if (!b) return;
    if (!batches[b]) {
      batches[b] = {
        batch: b,
        count: 0,
        products: new Set(),
        statuses: {},
      };
    }
    batches[b].count += 1;
    batches[b].products.add(
      getProductLabel(c.productCategory, c.product),
    );
    batches[b].statuses[c.status] = (batches[b].statuses[c.status] || 0) + 1;
  });
  return Object.values(batches)
    .map((b) => ({
      ...b,
      products: [...b.products].join(', '),
    }))
    .sort((a, b) => b.count - a.count)
    .slice(0, limit);
}

export function productPerformance(complaints) {
  const products = Object.create(null);
  complaints.forEach((c) => {
    const label = getProductLabel(c.productCategory, c.product);
    const key = JSON.stringify([c.productCategory, label]);
    if (!products[key]) {
      products[key] = {
        product: label,
        category: getCategoryMeta(c.productCategory).label || '—',
        total: 0,
        pending: 0,
        completed: 0,
        voided: 0,
      };
    }
    products[key].total += 1;
    if (c.status === 'pending') products[key].pending += 1;
    if (c.status === 'completed') products[key].completed += 1;
    if (c.status === 'voided') products[key].voided += 1;
  });
  return Object.values(products).sort((a, b) => b.total - a.total);
}

export function cityPerformance(complaints) {
  return countsToChart(
    groupByField(complaints, 'customerCity', 'Not specified'),
  );
}

export function rootCauseChart(complaints) {
  const investigated = complaints.filter((c) => c.rootCause?.trim());
  const counts = groupByField(investigated, 'rootCause');
  const labelMap = Object.fromEntries(
    ROOT_CAUSE_OPTIONS.filter((o) => o.value).map((o) => [o.value, o.label]),
  );
  return countsToChart(counts, labelMap);
}

export function outcomeChart(complaints) {
  const withOutcome = complaints.filter((c) => c.investigationOutcome?.trim());
  const counts = groupByField(withOutcome, 'investigationOutcome');
  const labelMap = Object.fromEntries(
    INVESTIGATION_OUTCOMES.filter((o) => o.value).map((o) => [
      o.value,
      o.label,
    ]),
  );
  return countsToChart(counts, labelMap);
}

export function priorityChart(complaints) {
  const counts = groupByField(complaints, 'priority');
  const labelMap = Object.fromEntries(
    PRIORITIES.map((p) => [p.value, p.label]),
  );
  return countsToChart(counts, labelMap);
}

export function channelChart(complaints) {
  const counts = groupByField(complaints, 'channel');
  const labelMap = Object.fromEntries(
    CHANNELS.map((c) => [c.value, c.label]),
  );
  return countsToChart(counts, labelMap);
}

export function exportComplaintsCsv(complaints) {
  const headers = [
    'ID',
    'Status',
    'Customer',
    'Phone',
    'City',
    'Category',
    'Product',
    'Batch',
    'Priority',
    'Channel',
    'Assigned To',
    'Root Cause',
    'Outcome',
    'Received',
    'Investigated',
  ];
  const rows = complaints.map((c) => [
    c.id,
    c.status,
    c.customerName,
    c.customerPhone,
    c.customerCity,
    c.productCategory,
    getProductLabel(c.productCategory, c.product),
    c.batchNumber,
    c.priority,
    c.channel,
    c.assignedTo,
    c.rootCause,
    c.investigationOutcome,
    c.receivedAt,
    c.investigatedAt,
  ]);
  const csv = [headers, ...rows]
    .map((row) =>
      row.map((cell) => `"${String(cell ?? '').replace(/"/g, '""')}"`).join(','),
    )
    .join('\n');
  const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = `customer-complaints-${new Date().toISOString().slice(0, 10)}.csv`;
  a.click();
  URL.revokeObjectURL(url);
}
