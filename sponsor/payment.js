// 測試版只在記憶體內回傳本次核對的三個值。正式送單與付款結果回呼尚未啟用。
export function simulatePayment({ amount, account, character }) {
  return { amount, account, character };
}
