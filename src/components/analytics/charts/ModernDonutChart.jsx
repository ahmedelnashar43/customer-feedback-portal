import { Box, Flex, Text, useColorModeValue } from '@chakra-ui/react';
import React from 'react';
import { Cell, Pie, PieChart, ResponsiveContainer, Tooltip } from 'recharts';
import ChartTooltip from './ChartTooltip';
import ChartLegend from './ChartLegend';

export default function ModernDonutChart({
  data,
  colors,
  height = 300,
  innerRadius = 72,
  outerRadius = 108,
  showLegend = true,
}) {
  const safeData = Array.isArray(data) ? data : [];
  const safeColors = Array.isArray(colors) && colors.length ? colors : ['#87446C'];
  const total = safeData.reduce((s, d) => s + (Number(d?.value) || 0), 0);
  const centerColor = useColorModeValue('navy.700', 'white');
  const subColor = useColorModeValue('gray.500', 'gray.400');

  if (!safeData.length || total === 0) return null;

  return (
    <Box>
      <Box position="relative" h={`${height}px`} w="100%">
        <ResponsiveContainer width="100%" height="100%">
          <PieChart>
            <Pie
              data={safeData}
              cx="50%"
              cy="50%"
              innerRadius={innerRadius}
              outerRadius={outerRadius}
              paddingAngle={4}
              dataKey="value"
              stroke="#fff"
              strokeWidth={2}
              animationDuration={900}
            >
              {safeData.map((entry, i) => (
                <Cell key={entry.name || i} fill={safeColors[i % safeColors.length]} />
              ))}
            </Pie>
            <Tooltip content={<ChartTooltip />} />
          </PieChart>
        </ResponsiveContainer>
        <Flex
          position="absolute"
          top="50%"
          left="50%"
          transform="translate(-50%, -50%)"
          direction="column"
          align="center"
          pointerEvents="none"
        >
          <Text fontSize="3xl" fontWeight="800" color={centerColor} lineHeight="1">
            {total}
          </Text>
          <Text fontSize="xs" color={subColor} fontWeight="600" mt="4px">
            TOTAL
          </Text>
        </Flex>
      </Box>
      {showLegend && (
        <ChartLegend
          items={safeData.map((d, i) => ({
            label: d.name,
            value: d.value,
            color: safeColors[i % safeColors.length],
          }))}
        />
      )}
    </Box>
  );
}
