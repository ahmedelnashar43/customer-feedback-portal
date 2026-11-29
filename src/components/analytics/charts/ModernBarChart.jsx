import { Box } from '@chakra-ui/react';
import React from 'react';
import {
  Bar,
  BarChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import { axisStyle, chartMargins, gridStyle, COMPLAINT_CHART } from 'theme/analyticsTheme';
import ChartTooltip from './ChartTooltip';

export default function ModernBarChart({
  data,
  dataKey = 'value',
  xKey = 'label',
  color = COMPLAINT_CHART.primary,
  height = 280,
  radius = [8, 8, 0, 0],
}) {
  if (!data?.length) return null;

  return (
    <Box h={`${height}px`} w="100%">
      <ResponsiveContainer width="100%" height="100%">
        <BarChart data={data} margin={chartMargins} barCategoryGap="20%">
          <CartesianGrid {...gridStyle()} />
          <XAxis
            dataKey={xKey}
            tick={axisStyle()}
            axisLine={false}
            tickLine={false}
            dy={8}
          />
          <YAxis
            tick={axisStyle()}
            axisLine={false}
            tickLine={false}
            allowDecimals={false}
            width={36}
          />
          <Tooltip content={<ChartTooltip />} cursor={{ fill: 'rgba(81, 36, 62, 0.06)' }} />
          <Bar
            dataKey={dataKey}
            fill={color}
            radius={radius}
            animationDuration={800}
            maxBarSize={48}
          />
        </BarChart>
      </ResponsiveContainer>
    </Box>
  );
}
