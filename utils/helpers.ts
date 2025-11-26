export const formatCurrency = (amount: number) => {
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumSignificantDigits: 3
  }).format(amount);
};

// Deprecated: Logic moved to ImageWithFallback component for better handling
export const getImagePath = (filename: string | undefined): string => {
  if (!filename) return "https://placehold.co/600x400?text=No+Image";
  return `images/${filename}`;
};