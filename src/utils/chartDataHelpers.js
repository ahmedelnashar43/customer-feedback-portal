/** Convert analytics utils output to Recharts-friendly arrays */
export function toChartData(labels, values) {
  return labels.map((label, i) => ({
    label,
    name: label,
    value: values[i] ?? 0,
  }));
}

export function countsToRecharts(counts, labelMap = {}) {
  const entries = Object.entries(counts)
    .filter(([k]) => k && k !== '')
    .sort((a, b) => b[1] - a[1]);
  return entries.map(([key, value]) => ({
    label: labelMap[key] || key.replace(/_/g, ' '),
    name: labelMap[key] || key.replace(/_/g, ' '),
    value,
  }));
}

export function periodToRecharts(periodEntries) {
  return periodEntries.map(([label, value]) => ({
    label,
    name: label,
    value,
  }));
}

export function statusTrendToRecharts(trend, statusDefs) {
  return trend.categories.map((month, i) => {
    const row = { month, name: month };
    statusDefs.forEach((s) => {
      const series = trend.series.find((x) => x.name === s.label);
      row[s.value] = series?.data[i] ?? 0;
    });
    return row;
  });
}
