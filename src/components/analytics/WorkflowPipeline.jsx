import { Badge, Box, Flex, Progress, SimpleGrid, Text } from '@chakra-ui/react';
import React from 'react';
import { COMPLAINT_STATUSES } from 'utils/complaintConstants';
import { STATUS_COLORS } from 'theme/analyticsTheme';

export default function WorkflowPipeline({
  statusCounts,
  total,
  funnelBg,
  funnelBorder,
  statusCardBg,
  pipelineTrackBg,
}) {
  const funnelMax = Math.max(total, 1);

  return (
    <Box
      bg={funnelBg}
      borderRadius="24px"
      p="28px"
      mb="40px"
      borderWidth="1px"
      borderColor={funnelBorder}
      boxShadow="0 4px 24px rgba(81, 36, 62, 0.06)"
    >
      <SimpleGrid columns={{ base: 1, md: 2, lg: 4 }} gap="20px" mb="28px">
        {COMPLAINT_STATUSES.map((s, i) => {
          const count = statusCounts[s.value] || 0;
          const pct = total > 0 ? (count / total) * 100 : 0;
          return (
            <Box
              key={s.value}
              p="16px"
              borderRadius="16px"
              bg={statusCardBg}
              borderLeftWidth="4px"
              borderLeftColor={STATUS_COLORS[i]}
            >
              <Flex justify="space-between" align="center" mb="10px">
                <Text fontSize="sm" fontWeight="700">
                  {s.label}
                </Text>
                <Badge
                  borderRadius="full"
                  px="10px"
                  bg={`${STATUS_COLORS[i]}22`}
                  color={STATUS_COLORS[i]}
                >
                  {count}
                </Badge>
              </Flex>
              <Progress
                value={pct}
                size="sm"
                borderRadius="full"
                sx={{ '& > div': { background: STATUS_COLORS[i] } }}
              />
              <Text fontSize="xs" color="gray.500" mt="6px">
                {pct.toFixed(0)}% of all complaints
              </Text>
            </Box>
          );
        })}
      </SimpleGrid>
      {COMPLAINT_STATUSES.map((s, i) => {
        const count = statusCounts[s.value] || 0;
        const width = (count / funnelMax) * 100;
        return (
          <Flex key={s.value} align="center" mb="12px" gap="16px">
            <Text fontSize="sm" w="150px" fontWeight="600" color="gray.600">
              {s.label}
            </Text>
            <Box
              flex="1"
              bg={pipelineTrackBg}
              borderRadius="10px"
              h="32px"
              overflow="hidden"
            >
              <Box
                h="100%"
                w={`${Math.max(width, count > 0 ? 6 : 0)}%`}
                bg={STATUS_COLORS[i]}
                borderRadius="10px"
                transition="width 0.6s cubic-bezier(0.4, 0, 0.2, 1)"
              />
            </Box>
            <Text fontSize="md" fontWeight="800" w="36px" color={STATUS_COLORS[i]}>
              {count}
            </Text>
          </Flex>
        );
      })}
    </Box>
  );
}
