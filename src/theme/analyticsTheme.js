/** Complaint analytics chart design tokens */
export const COMPLAINT_CHART = {
  primary: '#87446C',
  primaryLight: '#C17BA5',
  primaryDark: '#713454',
  milk: '#3B82F6',
  juice: '#F59E0B',
  fermented: '#8B5CF6',
  pending: '#F59E0B',
  investigating: '#3B82F6',
  completed: '#10B981',
  voided: '#EF4444',
  critical: '#DC2626',
  grid: '#EBE0D1',
  gridDark: '#2D3748',
  tooltipBg: '#FFFFFF',
  tooltipBorder: '#E2E8F0',
};

export const CATEGORY_COLORS = [COMPLAINT_CHART.milk, COMPLAINT_CHART.juice, COMPLAINT_CHART.fermented];

export const STATUS_COLORS = [
  COMPLAINT_CHART.pending,
  COMPLAINT_CHART.investigating,
  COMPLAINT_CHART.completed,
  COMPLAINT_CHART.voided,
];

export const CHART_GRADIENTS = {
  green: ['#C17BA5', '#713454'],
  blue: ['#60A5FA', '#2563EB'],
  area: ['#87446C33', '#87446C00'],
};

export const chartMargins = { top: 12, right: 16, left: 0, bottom: 8 };

export const axisStyle = (isDark = false) => ({
  fontSize: 11,
  fontFamily: "'Segoe UI', system-ui, sans-serif",
  fill: isDark ? '#A0AEC0' : '#64748B',
});

export const gridStyle = (isDark = false) => ({
  stroke: isDark ? COMPLAINT_CHART.gridDark : COMPLAINT_CHART.grid,
  strokeDasharray: '4 4',
  vertical: false,
});
