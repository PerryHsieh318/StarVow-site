// 唯一的方案設定。公布後，points 填入點數，gifts 填入贈品文字陣列。
export const plans = [
  { amount: 1000,  points: null, gifts: null },
  { amount: 3000,  points: null, gifts: null },
  { amount: 5000,  points: null, gifts: null },
  { amount: 10000, points: null, gifts: null },
  { amount: 15000, points: null, gifts: null },
  { amount: 20000, points: null, gifts: null },
  { amount: 25000, points: null, gifts: null },
  { amount: 30000, points: null, gifts: null },
];

export function details(plan) {
  if (plan.points == null || plan.gifts == null) return '點數與贈品明細待公布';
  return [plan.points.toLocaleString('zh-TW') + ' 點', ...plan.gifts].join('、');
}
