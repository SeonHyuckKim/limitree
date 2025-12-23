export const formatPrice = (price, currency) => {
  if (!currency) return price;

  // 원화는 소수점 제거
  if (currency.currencyName === "KRW") {
    return Math.round(price).toLocaleString();
  }

  return price.toFixed(2);
};