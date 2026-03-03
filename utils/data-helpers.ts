// utils/data-helpers.ts

export interface OrderData {
  name:       string;
  country:    string;
  city:       string;
  creditCard: string;
  month:      string;
  year:       string;
}

/**
 * Returns default valid order data for checkout form.
 */
export function buildOrderData(overrides: Partial<OrderData> = {}): OrderData {
  return {
    name:       'Test User',
    country:    'Argentina',
    city:       'Buenos Aires',
    creditCard: '4111111111111111',
    month:      '12',
    year:       '2026',
    ...overrides,
  };
}

/**
 * Generates a unique username with timestamp to avoid conflicts.
 */
export function generateUsername(prefix = 'user'): string {
  return `${prefix}_${Date.now()}`;
}
