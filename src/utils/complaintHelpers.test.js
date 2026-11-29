import { buildComplaintEditHistory, migrateComplaint } from './complaintHelpers';

describe('buildComplaintEditHistory', () => {
  it('creates a new audit entry when tracked complaint fields change', () => {
    const previous = {
      customerName: 'Alice',
      customerPhone: '0500000000',
      editHistory: [
        {
          changedAt: '2024-01-01T00:00:00.000Z',
          changedBy: 'Agent One',
          summary: 'Complaint registered',
          changedFields: ['customerCareAgent'],
        },
      ],
    };

    const nextHistory = buildComplaintEditHistory(previous, {
      customerName: 'Alice Smith',
      customerPhone: '0500000001',
    }, 'Agent Two');

    expect(nextHistory).toHaveLength(2);
    expect(nextHistory[1].changedBy).toBe('Agent Two');
    expect(nextHistory[1].changedFields).toEqual(['customerName', 'customerPhone']);
    expect(nextHistory[1].summary).toContain('customer name');
    expect(nextHistory[1].summary).toContain('customer phone');
  });

  it('does not add history when values are unchanged', () => {
    const previous = {
      customerName: 'Alice',
      editHistory: [
        {
          changedAt: '2024-01-01T00:00:00.000Z',
          changedBy: 'Agent One',
          summary: 'Complaint registered',
          changedFields: ['customerCareAgent'],
        },
      ],
    };

    const nextHistory = buildComplaintEditHistory(previous, {
      customerName: 'Alice',
    }, 'Agent Two');

    expect(nextHistory).toHaveLength(1);
  });
});

test('retains custom product details and displays legacy catalog entries', () => {
  expect(migrateComplaint({ productCategory: 'Tools', product: 'Cordless drill' }))
    .toMatchObject({ productCategory: 'Tools', product: 'Cordless drill' });
  expect(migrateComplaint({ productCategory: 'milk', product: 'esl_plain_milk_full_fat_1_lt' }))
    .toMatchObject({ productCategory: 'Milk', product: 'ESL PLAIN MILK FULL FAT 1 LT' });
});
