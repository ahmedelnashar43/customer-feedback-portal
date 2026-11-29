const product = (label) => ({
  value: label
    .toLowerCase()
    .trim()
    .replace(/\s+/g, '_')
    .replace(/[^a-z0-9_]/g, ''),
  label,
});

export const COMPLAINT_STATUSES = [
  { value: 'pending', label: 'Pending', color: 'orange', description: 'Awaiting investigation' },
  { value: 'under_investigation', label: 'Under Investigation', color: 'blue', description: 'Being reviewed' },
  { value: 'completed', label: 'Completed', color: 'green', description: 'Resolved and closed' },
  { value: 'voided', label: 'Voided', color: 'red', description: 'Invalid or duplicate' },
];

export const PRODUCT_CATEGORIES = [
  { value: 'milk', label: 'Milk', color: 'blue' },
  { value: 'juice', label: 'Juice', color: 'orange' },
  { value: 'fermented', label: 'Fermented Products', color: 'purple' },
];

export const PRODUCTS_BY_CATEGORY = {
  milk: [
    product('ESL PLAIN MILK FULL FAT 1 LT'),
    product('ESL PLAIN MILK LOW FAT 1 LT'),
    product('ESL PLAIN MILK FULL FAT 250 ML'),
    product('ESL PLAIN MILK LOW FAT 250 ML'),
    product('ESL FLAVD MILK CHOCOLATE 1LT'),
    product('ESL FLAVD MLK STRAWBERRY 1 LT'),
    product('ESL FLAVORD MILK BANANA 1 LT'),
    product('ESL FLAVD MLK CHOCLATE 250 ML'),
    product('ESL FLAVD MLK STRAWBERRY 250ML'),
    product('ESL FLAVD MILK BANANA 250 ML'),
    product('ESL plain milk with Extra foam 1L'),
    product('UHT Milk LF 1 Lt'),
    product('UHT Milk FC 1 Lt'),
    product('UHT Milk Chocolate 1 Lt'),
    product('UHT Milk Strawberry 1 Lt'),
    product('UHT Milk Banana 1 Lt'),
    product('UHT Qaymar FC 125 ML'),
    product('UHT MILK FC 115 ML'),
    product('UHT MILK CHOCOLATE 115 ML'),
    product('UHT MILK STRAWBERRY 115 ML'),
    product('UHT MILK BANANA 115 ML'),
    product('PROTEIN MILK CHOCOLATE 250 ML'),
    product('PROTEIN MILK STRAWBERRY 250 ML'),
    product('PROTEIN MILK VANILLA 250 ML'),
    product('PROTEIN MILK COFFEE 250 ML'),
    product('PROTEIN MILK PLAIN 250 ML'),
    product('PROTEIN ALPHONSO MANGO WITH MIXED FRUIT MILK 250 ML'),
    product('PROTEIN MILK WITH DATES 250 ML'),
  ],
  juice: [
    product('ESL ORANGE JUICE NECTAR 1 LT'),
    product('ESL POMEGRANATE JUICE 1 LT'),
    product('ESL PINEAPPLE JUICE 1 LT'),
    product('ESL MIXED BERRIES 1 LT'),
    product('ESL LEMON MINT 1 LT'),
    product('ESL MIXED FRUITS JUICE 1 LT'),
    product('ESL KIWI LIME JUICE 1 LT'),
    product('ESL ORANGE JUICE 250 ML'),
    product('ESL POMEGRANATE JUICE 250 ML'),
    product('ESL PINEAPPLE JUICE 250 ML'),
    product('ESL MIXED BERRIES 250 ML'),
    product('ESL LEMON MINT 250 ML'),
    product('ESL MIXED FRUITS JUICE 250 ML'),
    product('ESL KIWI LIME JUICE 250 ML'),
    product('UHT ORANGE JUICE 200 ML'),
    product('UHT PEACH JUICE 200 ML'),
    product('UHT POMEGRANATE JUICE 200 ML'),
  ],
  fermented: [
    product('ESL Drinking Greek yogurt Mango 250 ML'),
    product('ESL Drinking Greek yogurt STRAWBERRY 250ML'),
    product('ESL Drinking Greek yogurt Peach 250ML'),
    product('Shaneena 1 Lt'),
    product('Shaneena Cucumber with Mint 1 Lt'),
    product('Shaneena 250 ML'),
    product('Shaneena Cucumber with Mint 250 ML'),
  ],
};

export const DEFAULT_PRODUCT_BY_CATEGORY = {
  milk: PRODUCTS_BY_CATEGORY.milk[0].value,
  juice: PRODUCTS_BY_CATEGORY.juice[0].value,
  fermented: PRODUCTS_BY_CATEGORY.fermented[0].value,
};

export const PRIORITIES = [
  { value: 'low', label: 'Low', color: 'gray' },
  { value: 'medium', label: 'Medium', color: 'blue' },
  { value: 'high', label: 'High', color: 'orange' },
  { value: 'critical', label: 'Critical', color: 'red' },
];

export const CHANNELS = [
  { value: 'phone', label: 'Phone / WhatsApp' },
  { value: 'email', label: 'Email' },
  { value: 'in_person', label: 'In Person' },
  { value: 'social', label: 'Social Media' },
  { value: 'website', label: 'Website' },
  { value: 'retailer', label: 'Retailer / Store' },
];

export const ASSIGNEES = [
  'Unassigned',
  'Quality Assurance',
  'Production Team',
  'Customer Care',
  'Distribution',
  'Regional Supervisor',
];

export const ROOT_CAUSE_OPTIONS = [
  { value: '', label: '— Select after investigation —' },
  { value: 'manufacturing', label: 'Manufacturing / Production' },
  { value: 'packaging', label: 'Packaging Defect' },
  { value: 'storage', label: 'Storage / Cold Chain' },
  { value: 'distribution', label: 'Distribution / Delivery' },
  { value: 'handling_retail', label: 'Retail / Handling' },
  { value: 'customer_misuse', label: 'Customer Handling' },
  { value: 'labeling', label: 'Labeling / Information' },
  { value: 'foreign_material', label: 'Foreign Material' },
  { value: 'quality_deviation', label: 'Quality Deviation' },
  { value: 'no_defect_found', label: 'No Defect Found' },
  { value: 'other', label: 'Other' },
];

export const INVESTIGATION_OUTCOMES = [
  { value: '', label: '— Select outcome —' },
  { value: 'replacement', label: 'Product Replacement' },
  { value: 'refund', label: 'Refund / Compensation' },
  { value: 'apology_only', label: 'Apology / Explanation Only' },
  { value: 'batch_recall', label: 'Batch Recall Recommended' },
  { value: 'process_improvement', label: 'Process Improvement Required' },
  { value: 'escalated', label: 'Escalated to Management' },
  { value: 'no_action', label: 'No Action Required' },
  { value: 'voided_duplicate', label: 'Voided — Duplicate' },
  { value: 'voided_invalid', label: 'Voided — Invalid Complaint' },
];

export const EMPTY_FILTERS = {
  search: '',
  status: '',
  productCategory: '',
  product: '',
  priority: '',
  channel: '',
  assignedTo: '',
  dateFrom: '',
  dateTo: '',
};

export const createEmptyComplaintForm = () => ({
  customerName: '',
  customerPhone: '',
  customerEmail: '',
  customerCity: '',
  customerDistrict: '',
  customerCareAgent: '',
  productCategory: '',
  product: '',
  batchNumber: '',
  expiryDate: '',
  purchaseDate: '',
  purchaseLocation: '',
  quantityAffected: '',
  priority: 'medium',
  assignedTo: 'Unassigned',
  channel: 'phone',
  description: '',
  customerExpectation: '',
  attachments: [],
  receivedAt: new Date().toISOString().slice(0, 16),
});

export const getStatusMeta = (status) => {
  const mapped =
    { in_progress: 'under_investigation', resolved: 'completed', closed: 'completed' }[
      status
    ] || status;
  return (
    COMPLAINT_STATUSES.find((s) => s.value === mapped) || {
      label: status,
      color: 'gray',
    }
  );
};

export const getPriorityMeta = (priority) =>
  PRIORITIES.find((p) => p.value === priority) || { label: priority, color: 'gray' };

export const getCategoryMeta = (cat) =>
  PRODUCT_CATEGORIES.find((c) => c.value === cat?.toLowerCase() || c.label.toLowerCase() === cat?.toLowerCase()) || { label: cat, color: 'gray' };

export const getProductLabel = (category, productValue) => {
  const catalogKey = getCategoryMeta(category).value;
  const list = PRODUCTS_BY_CATEGORY[catalogKey] || [];
  return list.find((p) => p.value === productValue)?.label || productValue || '—';
};

export const getProductsForCategory = (category) => {
  // Support some common aliases used in the UI (cheese/yogurt -> fermented)
  const alias = {
    cheese: 'fermented',
    yogurt: 'fermented',
  };
  const key = alias[category] || category;
  return PRODUCTS_BY_CATEGORY[key] || [];
};

export const normalizeStatus = (status) => {
  const map = {
    in_progress: 'under_investigation',
    resolved: 'completed',
    closed: 'completed',
  };
  return map[status] || status;
};
