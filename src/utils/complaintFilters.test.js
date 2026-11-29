import { filterComplaints } from './complaintFilters';

describe('filterComplaints', () => {
  it('hides deleted complaints by default', () => {
    const complaints = [
      { id: '1', customerName: 'Alice', status: 'pending', isDeleted: false },
      { id: '2', customerName: 'Bob', status: 'pending', isDeleted: true },
    ];

    const result = filterComplaints(complaints, {});

    expect(result).toHaveLength(1);
    expect(result[0].id).toBe('1');
  });

  it('includes deleted complaints when explicitly requested', () => {
    const complaints = [
      { id: '1', customerName: 'Alice', status: 'pending', isDeleted: false },
      { id: '2', customerName: 'Bob', status: 'pending', isDeleted: true },
    ];

    const result = filterComplaints(complaints, { includeDeleted: true });

    expect(result).toHaveLength(2);
    expect(result.map((c) => c.id)).toEqual(['1', '2']);
  });

  it('returns only deleted complaints when the deleted status filter is used', () => {
    const complaints = [
      { id: '1', customerName: 'Alice', status: 'pending', isDeleted: false },
      { id: '2', customerName: 'Bob', status: 'voided', isDeleted: true },
      { id: '3', customerName: 'Carol', status: 'completed', isDeleted: false },
    ];

    const result = filterComplaints(complaints, { status: 'deleted', includeDeleted: true });

    expect(result).toHaveLength(1);
    expect(result[0].id).toBe('2');
  });
});
