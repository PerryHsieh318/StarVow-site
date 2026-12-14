// Default preview never submits. Only the explicit test link can hand off to the staged Worker.
export const stage = new URLSearchParams(location.search).get('stage') === '1' &&
  ['https://starvow.online'].includes(location.origin);
export function simulatePayment({ amount, account, character }) {
  return { amount, account, character, ref:'DEMO-' + crypto.randomUUID().slice(0,8).toUpperCase() };
}
export function startStage({amount,account,character}) {
  if (!stage || !/^test[0-9]{4}$/.test(account) || !/^星星[0-9]{4}$/.test(character)) throw Error('測試資料格式不符');
  const form = document.createElement('form');
  form.action = 'https://svlab.cc/starvow-test/start';
  form.method = 'post';
  for (const [name,value] of Object.entries({amount,account,character})) {
    const input = document.createElement('input');
    input.type = 'hidden'; input.name = name; input.value = String(value);
    form.append(input);
  }
  document.body.append(form);
  form.submit();
  window.addEventListener('pagehide', () => form.remove(), { once:true });
}
