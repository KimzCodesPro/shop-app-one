export const formatPrice = (amount: number) => `$${amount.toFixed(2)}`;

export const calculateDiscountPercentage = (
  price: number,
  discountPrice: number,
) => {
  return discountPrice
    ? `-${Math.round(((price - discountPrice) / price) * 100)}%`
    : "";
};
