import {
  getCategoryMeta,
  getProductLabel,
  normalizeStatus,
} from './complaintConstants';

const LEGACY_PRODUCT_MAP = {
  fresh_milk: 'esl_plain_milk_full_fat_1_lt',
  long_life_milk: 'uht_milk_fc_1_lt',
  flavored_milk: 'esl_flavd_milk_chocolate_1lt',
  milk_other: 'esl_plain_milk_full_fat_1_lt',
  orange_juice: 'esl_orange_juice_nectar_1_lt',
  apple_juice: 'esl_mixed_fruits_juice_1_lt',
  mixed_juice: 'esl_mixed_fruits_juice_1_lt',
  juice_other: 'esl_orange_juice_nectar_1_lt',
  laban: 'shaneena_1_lt',
  ayran: 'shaneena_1_lt',
  yogurt: 'esl_drinking_greek_yogurt_mango_250_ml',
  labneh: 'shaneena_1_lt',
  cheese: 'shaneena_1_lt',
  fermented_other: 'shaneena_1_lt',
};

const EDIT_HISTORY_LABELS = {
  customerName: 'customer name',
  customerPhone: 'customer phone',
  customerEmail: 'customer email',
  customerCity: 'customer city',
  customerDistrict: 'customer district',
  customerCareAgent: 'customer care agent',
  productCategory: 'product category',
  product: 'product',
  batchNumber: 'batch number',
  expiryDate: 'expiry date',
  purchaseDate: 'purchase date',
  purchaseLocation: 'purchase location',
  quantityAffected: 'quantity affected',
  priority: 'priority',
  assignedTo: 'assigned to',
  channel: 'channel',
  description: 'complaint description',
  customerExpectation: 'customer expectation',
  receivedAt: 'received date',
  rootCause: 'root cause',
  investigationOutcome: 'investigation outcome',
  investigationNotes: 'investigation findings',
  correctiveAction: 'corrective action',
  investigatedBy: 'investigator',
  investigatedAt: 'investigation timestamp',
  status: 'status',
};

export function buildComplaintEditHistory(previousComplaint = {}, nextValues = {}, changedBy = 'System', changedAt = new Date().toISOString()) {
  const history = Array.isArray(previousComplaint?.editHistory) ? [...previousComplaint.editHistory] : [];
  const changedFields = Object.keys(nextValues)
    .filter((key) => key !== 'editHistory' && key !== 'updatedAt')
    .filter((key) => {
      const prevValue = previousComplaint?.[key];
      const nextValue = nextValues[key];
      const normalize = (value) => (value ?? '').toString().trim();
      return normalize(prevValue) !== normalize(nextValue);
    });

  if (!changedFields.length) return history;

  const labels = changedFields.map((field) => EDIT_HISTORY_LABELS[field] || field.replace(/_/g, ' '));
  const summary = `Updated ${labels.join(', ')}.`;

  history.push({
    changedAt,
    changedBy: changedBy || 'System',
    summary,
    changedFields,
  });

  return history;
}

export function migrateComplaint(raw) {
  const legacyType = raw.complaintType || raw.product;
  let productCategory = raw.productCategory?.trim() || '';
  const product = raw.product?.trim() || (Object.prototype.hasOwnProperty.call(LEGACY_PRODUCT_MAP, legacyType) ? LEGACY_PRODUCT_MAP[legacyType] : legacyType) || '';

  if (!raw.productCategory && legacyType) {
    if (['juice', 'orange_juice', 'apple_juice', 'mixed_juice', 'juice_other'].includes(legacyType)) {
      productCategory = 'juice';
    } else if (
      ['laban', 'ayran', 'yogurt', 'labneh', 'cheese', 'fermented_other'].includes(legacyType)
    ) {
      productCategory = 'fermented';
    } else if (legacyType.includes('juice')) {
      productCategory = 'juice';
    } else if (['laban', 'yogurt', 'cheese_cream'].includes(legacyType)) {
      productCategory = 'fermented';
    }
  }

  productCategory = getCategoryMeta(productCategory).label;

  return {
    ...raw,
    customerName: raw.customerName || '',
    customerPhone: raw.customerPhone || '',
    customerEmail: raw.customerEmail || '',
    customerCity: raw.customerCity || '',
    customerDistrict: raw.customerDistrict || '',
    customerCareAgent: raw.customerCareAgent || '',
    productCategory,
    product: product ? getProductLabel(productCategory, product) : '',
    batchNumber: raw.batchNumber || '',
    expiryDate: raw.expiryDate || '',
    purchaseDate: raw.purchaseDate || '',
    purchaseLocation: raw.purchaseLocation || '',
    quantityAffected: raw.quantityAffected || '',
    priority: raw.priority || 'medium',
    assignedTo: raw.assignedTo || 'Unassigned',
    channel: raw.channel || 'phone',
    description: raw.description || '',
    customerExpectation: raw.customerExpectation || '',
    attachments: Array.isArray(raw.attachments) ? raw.attachments : [],
    investigationAttachments: Array.isArray(raw.investigationAttachments)
      ? raw.investigationAttachments
      : [],
    editHistory: Array.isArray(raw.editHistory) ? raw.editHistory : [],
    rootCause: raw.rootCause || '',
    investigationOutcome: raw.investigationOutcome || '',
    investigationNotes: raw.investigationNotes || '',
    correctiveAction: raw.correctiveAction || '',
    investigatedBy: raw.investigatedBy || '',
    investigatedAt: raw.investigatedAt || '',
    updatedAt: raw.updatedAt || raw.receivedAt || new Date().toISOString(),
    status: normalizeStatus(raw.status || 'pending'),
    isDeleted: Boolean(raw.isDeleted),
    complaintType: undefined,
  };
}

