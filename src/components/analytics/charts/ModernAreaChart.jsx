import { Box } from '@chakra-ui/react';
import React from 'react';
import {
  Area,
  AreaChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import { axisStyle, chartMargins, gridStyle, COMPLAINT_CHART } from 'theme/analyticsTheme';
import ChartTooltip from './ChartTooltip';

export default function ModernAreaChart({
  data,
  dataKey = 'value',
  xKey = 'label',
  color = COMPLAINT_CHART.primary,
  height = 280,
  gradientId = 'areaGrad',
}) {
  if (!data?.length) return null;

  return (
    <Box h={`${height}px`} w="100%">
      <ResponsiveContainer width="100%" height="100%">
        <AreaChart data={data} margin={chartMargins}>
          <defs>
            <linearGradient id={gradientId} x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor={color} stopOpacity={0.35} />
              <stop offset="100%" stopColor={color} stopOpacity={0} />
            </linearGradient>
          </defs>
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
          <Tooltip content={<ChartTooltip />} />
          <Area
            type="monotone"
            dataKey={dataKey}
            stroke={color}
            strokeWidth={3}
            fill={`url(#${gradientId})`}
            animationDuration={900}
            dot={{ r: 4, fill: color, strokeWidth: 2, stroke: '#fff' }}
            activeDot={{ r: 6, strokeWidth: 2, stroke: '#fff' }}
          />
        </AreaChart>
      </ResponsiveContainer>
    </Box>
  );
}
