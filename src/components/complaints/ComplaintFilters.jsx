import {
  Box,
  Button,
  Flex,
  FormControl,
  FormLabel,
  Input,
  Select,
  SimpleGrid,
  useColorModeValue,
} from '@chakra-ui/react';
import Card from 'components/card/Card';
import React from 'react';
import {
  ASSIGNEES,
  CHANNELS,
  COMPLAINT_STATUSES,
  EMPTY_FILTERS,
  PRIORITIES,
} from 'utils/complaintConstants';

export default function ComplaintFilters({
  filters,
  onChange,
  onReset,
  showStatus = true,
  compact = false,
}) {
  const textColor = useColorModeValue('secondaryGray.900', 'white');

  const set = (key, value) => {
    const next = { ...filters, [key]: value };
    onChange(next);
  };


  return (
    <Card p={compact ? '16px' : '20px'} mb="20px" borderRadius="16px">
      <Flex justify="space-between" align="center" mb="16px" flexWrap="wrap" gap="8px">
        <Box fontWeight="700" fontSize="md" color={textColor}>
          Filters
        </Box>
        <Button size="sm" variant="outline" onClick={() => onReset(EMPTY_FILTERS)}>
          Clear all
        </Button>
      </Flex>
      <SimpleGrid columns={{ base: 1, md: 2, lg: 3, xl: 4 }} gap="16px">
        <FormControl>
          <FormLabel fontSize="sm" color={textColor}>
            Search
          </FormLabel>
          <Input
            placeholder="Name, phone, batch, ID..."
            value={filters.search}
            onChange={(e) => set('search', e.target.value)}
            size="sm"
          />
        </FormControl>
        {showStatus && (
          <FormControl>
            <FormLabel fontSize="sm" color={textColor}>
              Status
            </FormLabel>
            <Select
              size="sm"
              value={filters.status}
              onChange={(e) => set('status', e.target.value)}
            >
              <option value="">All statuses</option>
              {COMPLAINT_STATUSES.map((s) => (
                <option key={s.value} value={s.value}>
                  {s.label}
                </option>
              ))}
            </Select>
          </FormControl>
        )}
        <FormControl>
          <FormLabel fontSize="sm" color={textColor}>
            Category
          </FormLabel>
          <Input size="sm" placeholder="Any category" value={filters.productCategory} onChange={(e) => set('productCategory', e.target.value)} />
        </FormControl>
        <FormControl>
          <FormLabel fontSize="sm" color={textColor}>Product</FormLabel>
          <Input size="sm" placeholder="Any product" value={filters.product} onChange={(e) => set('product', e.target.value)} />
        </FormControl>
        <FormControl>
          <FormLabel fontSize="sm" color={textColor}>
            Priority
          </FormLabel>
          <Select
            size="sm"
            value={filters.priority}
            onChange={(e) => set('priority', e.target.value)}
          >
            <option value="">All priorities</option>
            {PRIORITIES.map((p) => (
              <option key={p.value} value={p.value}>
                {p.label}
              </option>
            ))}
          </Select>
        </FormControl>
        <FormControl>
          <FormLabel fontSize="sm" color={textColor}>
            Channel
          </FormLabel>
          <Select
            size="sm"
            value={filters.channel}
            onChange={(e) => set('channel', e.target.value)}
          >
            <option value="">All channels</option>
            {CHANNELS.map((c) => (
              <option key={c.value} value={c.value}>
                {c.label}
              </option>
            ))}
          </Select>
        </FormControl>
        <FormControl>
          <FormLabel fontSize="sm" color={textColor}>
            Assigned to
          </FormLabel>
          <Select
            size="sm"
            value={filters.assignedTo}
            onChange={(e) => set('assignedTo', e.target.value)}
          >
            <option value="">All teams</option>
            {ASSIGNEES.map((a) => (
              <option key={a} value={a}>
                {a}
              </option>
            ))}
          </Select>
        </FormControl>
        <FormControl>
          <FormLabel fontSize="sm" color={textColor}>
            From date
          </FormLabel>
          <Input
            type="date"
            size="sm"
            value={filters.dateFrom}
            onChange={(e) => set('dateFrom', e.target.value)}
          />
        </FormControl>
        <FormControl>
          <FormLabel fontSize="sm" color={textColor}>
            To date
          </FormLabel>
          <Input
            type="date"
            size="sm"
            value={filters.dateTo}
            onChange={(e) => set('dateTo', e.target.value)}
          />
        </FormControl>
      </SimpleGrid>
    </Card>
  );
}
