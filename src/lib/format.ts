/** ৳4,450 style. en-IN gives lakh grouping for large amounts (1,00,000), as used in Bangladesh. */
export const taka = (n: number): string => `৳${Math.round(n).toLocaleString('en-IN')}`;
