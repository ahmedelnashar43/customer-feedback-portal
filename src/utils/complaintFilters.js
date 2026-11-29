export function filterComplaints(complaints, filters) {
  return complaints.filter((c) => {
    const includeDeleted = Boolean(filters.includeDeleted);
    if (!includeDeleted && c.isDeleted) return false;

    if (filters.status === 'deleted') {
      if (!c.isDeleted) return false;
    } else if (filters.status && c.status !== filters.status) {
      return false;
    }

    if (filters.search) {
      const q = filters.search.toLowerCase();
      const haystack = [
        c.customerName,
        c.customerPhone,
        c.customerEmail,
        c.customerCity,
        c.customerDistrict,
        c.description,
        c.batchNumber,
        c.purchaseLocation,
        c.id,
        c.product,
        c.productCategory,
      ]
        .filter(Boolean)
        .join(' ')
        .toLowerCase();
      if (!haystack.includes(q)) return false;
    }

    if (filters.productCategory && !String(c.productCategory || '').toLowerCase().includes(filters.productCategory.trim().toLowerCase()))
      return false;
    if (filters.product && !String(c.product || '').toLowerCase().includes(filters.product.trim().toLowerCase())) return false;
    if (filters.priority && c.priority !== filters.priority) return false;
    if (filters.channel && c.channel !== filters.channel) return false;
    if (filters.assignedTo && c.assignedTo !== filters.assignedTo) return false;

    if (filters.dateFrom) {
      const from = new Date(filters.dateFrom);
      from.setHours(0, 0, 0, 0);
      if (new Date(c.receivedAt) < from) return false;
    }

    if (filters.dateTo) {
      const to = new Date(filters.dateTo);
      to.setHours(23, 59, 59, 999);
      if (new Date(c.receivedAt) > to) return false;
    }

    return true;
  });
}

export function groupByStatus(complaints) {
  const counts = Object.create(null);
  complaints.forEach((c) => {
    counts[c.status] = (counts[c.status] || 0) + 1;
  });
  return counts;
}

export function groupByCategory(complaints) {
  const counts = Object.create(null);
  complaints.forEach((c) => {
    const key = c.productCategory || 'other';
    counts[key] = (counts[key] || 0) + 1;
  });
  return counts;
}

export function groupByAssignee(complaints) {
  const counts = Object.create(null);
  complaints.forEach((c) => {
    const key = c.assignedTo || 'Unassigned';
    counts[key] = (counts[key] || 0) + 1;
  });
  return counts;
}

export function complaintsByMonth(complaints) {
  const months = {};
  complaints.forEach((c) => {
    const d = new Date(c.receivedAt);
    const key = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}`;
    months[key] = (months[key] || 0) + 1;
  });
  return Object.entries(months)
    .sort(([a], [b]) => a.localeCompare(b))
    .slice(-6);
}
