import {
  Box,
  Table,
  Tbody,
  Td,
  Text,
  Th,
  Thead,
  Tr,
  useColorModeValue,
} from '@chakra-ui/react';
import React from 'react';

export default function AnalyticsTable({ columns, rows, emptyMessage = 'No data' }) {
  const theadBg = useColorModeValue('brand.50', 'navy.700');
  const textColor = useColorModeValue('navy.700', 'white');

  return (
    <Box overflowX="auto">
      <Table size="sm" variant="simple">
        <Thead bg={theadBg}>
          <Tr>
            {columns.map((col) => (
              <Th key={col.key} fontSize="xs">
                {col.label}
              </Th>
            ))}
          </Tr>
        </Thead>
        <Tbody>
          {rows.length === 0 ? (
            <Tr>
              <Td colSpan={columns.length} py="32px" textAlign="center" color="gray.500">
                {emptyMessage}
              </Td>
            </Tr>
          ) : (
            rows.map((row, i) => (
              <Tr key={row.id || i}>
                {columns.map((col) => (
                  <Td key={col.key} fontSize="sm" color={textColor}>
                    {col.render ? col.render(row) : row[col.key]}
                  </Td>
                ))}
              </Tr>
            ))
          )}
        </Tbody>
      </Table>
    </Box>
  );
}
