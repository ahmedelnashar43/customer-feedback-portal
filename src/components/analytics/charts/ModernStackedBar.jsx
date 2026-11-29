import { Box } from '@chakra-ui/react';
import React from 'react';
import {
  Bar,
  BarChart,
  CartesianGrid,
  Legend,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import { axisStyle, chartMargins, gridStyle, STATUS_COLORS } from 'theme/analyticsTheme';
import ChartTooltip from './ChartTooltip';

export default function ModernStackedBar({
  data,
  series,
  xKey = 'month',
  height = 320,
}) {
  if (!data?.length) return null;

  return (
    <Box h={`${height}px`} w="100%">
      <ResponsiveContainer width="100%" height="100%">
        <BarChart data={data} margin={chartMargins}>
          <CartesianGrid {...gridStyle()} />
          <XAxis dataKey={xKey} tick={axisStyle()} axisLine={false} tickLine={false} dy={8} />
          <YAxis tick={axisStyle()} axisLine={false} tickLine={false} allowDecimals={false} width={36} />
          <Tooltip content={<ChartTooltip />} />
          <Legend
            wrapperStyle={{ fontSize: '12px', paddingTop: '12px' }}
            iconType="circle"
            iconSize={8}
          />
          {series.map((s, i) => (
            <Bar
              key={s.key}
              dataKey={s.key}
              name={s.name}
              stackId="a"
              fill={s.color || STATUS_COLORS[i]}
              radius={i === series.length - 1 ? [6, 6, 0, 0] : [0, 0, 0, 0]}
              animationDuration={800}
            />
          ))}
        </BarChart>
      </ResponsiveContainer>
    </Box>
  );
}
