import { Box } from '@chakra-ui/react';
import React from 'react';
import {
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import { axisStyle, chartMargins, gridStyle } from 'theme/analyticsTheme';
import ChartTooltip from './ChartTooltip';

export default function ModernHorizontalBar({
  data,
  dataKey = 'value',
  nameKey = 'label',
  colors,
  height,
  singleColor = '#87446C',
}) {
  if (!data?.length) return null;

  const barHeight = Math.max(280, data.length * 36);

  return (
    <Box h={`${height || barHeight}px`} w="100%">
      <ResponsiveContainer width="100%" height="100%">
        <BarChart
          data={data}
          layout="vertical"
          margin={{ ...chartMargins, left: 8, right: 24 }}
          barCategoryGap="18%"
        >
          <CartesianGrid {...gridStyle()} horizontal={false} />
          <XAxis type="number" tick={axisStyle()} axisLine={false} tickLine={false} allowDecimals={false} />
          <YAxis
            type="category"
            dataKey={nameKey}
            tick={axisStyle()}
            axisLine={false}
            tickLine={false}
            width={110}
          />
          <Tooltip content={<ChartTooltip />} cursor={{ fill: 'rgba(81, 36, 62, 0.06)' }} />
          <Bar dataKey={dataKey} radius={[0, 8, 8, 0]} animationDuration={800} maxBarSize={22}>
            {data.map((entry, i) => (
              <Cell
                key={entry[nameKey]}
                fill={colors ? colors[i % colors.length] : singleColor}
              />
            ))}
          </Bar>
        </BarChart>
      </ResponsiveContainer>
    </Box>
  );
}
