import { plans, details } from './plans.js';
import { simulatePayment, startStage, stage } from './payment.js';

const $ = id => document.getElementById(id);
const form = $('checkout');
const amount = $('amount');
const account = $('account');
const character = $('character');
const fields = [amount, account, character];
const price = value => 'NT$' + value.toLocaleString('en-US');
const selectedPlan = () => plans.find(plan => String(plan.amount) === amount.value);
const info = form.querySelector('.plan-info');
let confirmed = null;
if (stage) {
  $('flow-label').textContent = '歐買尬測試站・僅限下列範例格式';
  $('pay').textContent = '前往測試站';
  account.placeholder = 'test 加 4 位數字';
  character.placeholder = '星星加 4 位數字';
  $('reminder').lastChild.textContent = '測試資料將交給 svlab.cc，通行碼驗證後寫入測試資料庫。';
}
$('sample').addEventListener('click', () => {
  account.value='test0001'; character.value='星星0001';
  error(account); error(character);
  if (!selectedPlan()) amount.focus();
});

for (const plan of plans) amount.add(new Option(price(plan.amount), String(plan.amount)));

function showPlan() {
  const plan = selectedPlan();
  info.hidden = !plan;
  $('plan-price').textContent = plan ? price(plan.amount) : '';
  $('plan-detail').textContent = plan ? details(plan) : '';
}
function error(field, message = '') {
  $(field.id + '-error').textContent = message;
  if (message) field.setAttribute('aria-invalid', 'true');
  else field.removeAttribute('aria-invalid');
}
amount.addEventListener('change', () => {
  showPlan();
  if (selectedPlan()) error(amount);
});
for (const field of [account, character]) {
  field.addEventListener('input', () => { if (field.value.trim()) error(field); });
}

function showSummary(data, completed) {
  form.hidden = true;
  $('review').hidden = false;
  $('step-title').textContent = completed ? '模擬付款測試完成' : '確認訂單資料';
  $('step-message').textContent = completed
    ? '以下是本次帶入的資料。未建立訂單，也未扣款。'
    : '請再次核對贊助金額、遊戲帳號與角色 ID。';
  $('receipt').hidden = !completed;
  $('receipt-text').textContent = completed ? '【測試】' + price(data.amount) + '・請勿發獎\n' + data.account + ' ／ ' + data.character + '\n模擬單號 ' + data.ref : '';
  if (stage) $('step-message').textContent='確認後會將下列測試資料送往 svlab.cc，請在該站輸入測試通行碼。';
  $('review-amount').textContent = price(data.amount);
  $('review-account').textContent = data.account;
  $('review-character').textContent = data.character;
  $('confirm-actions').hidden = completed;
  $('again').hidden = !completed;
  $('step-title').focus();
}
function edit(focus = true) {
  confirmed = null;
  $('receipt-text').textContent = '';
  for (const row of document.querySelectorAll('.review-list dd')) row.textContent = '';
  $('review').hidden = true;
  form.hidden = false;
  if (focus) amount.focus();
}
function reset(focus = false) {
  form.reset();
  $('pay').disabled = false;
  fields.forEach(field => { field.value = ''; error(field); });
  showPlan();
  edit(focus);
}

form.addEventListener('submit', event => {
  event.preventDefault();
  if (form.hidden) return;
  const plan = selectedPlan();
  error(amount, plan ? '' : '請選擇贊助方案。');
  error(account, account.value.trim() ? '' : '請填寫遊戲帳號，不能只輸入空白。');
  error(character, character.value.trim() ? '' : '請填寫角色 ID，不能只輸入空白。');
  if (stage && account.value.trim() && !/^test[0-9]{4}$/.test(account.value.trim())) error(account,'請填 test 加 4 位數字，例如 test0001。');
  if (stage && character.value.trim() && !/^星星[0-9]{4}$/.test(character.value.trim())) error(character,'請填星星加 4 位數字，例如星星0001。');
  const first = fields.find(field => field.hasAttribute('aria-invalid'));
  if (first) return first.focus();
  confirmed = Object.freeze({ amount: plan.amount, account: account.value.trim(), character: character.value.trim() });
  showSummary(confirmed, false);
});
$('edit').addEventListener('click', () => edit());
$('pay').addEventListener('click', () => {
  if (!confirmed) return;
  if (stage) {
    $('pay').disabled = true;
    try { startStage(confirmed); }
    catch { $('step-message').textContent = '無法開啟測試站，請返回修改後重試。'; }
    finally { setTimeout(() => { $('pay').disabled = false; }, 2500); }
    return;
  }
  const result = simulatePayment(confirmed);
  confirmed = null;
  $('receipt-text').textContent = '';
  form.reset();
  showSummary(result, true);
});
$('again').addEventListener('click', () => reset(true));
// Do not keep input or summary values on history navigation, even from the back-forward cache.
window.addEventListener('pagehide', () => reset());
window.addEventListener('pageshow', event => { if (event.persisted) reset(); });
reset();
form.querySelector('[type="submit"]').disabled = false;

// Standalone menu
const menu=document.querySelector(".menu");
function closeMenu(focus=false) {
  if(!menu.open) return;
  menu.open=false;
  if(focus) menu.querySelector("summary").focus();
}
document.addEventListener("keydown",event=>{if(event.key==="Escape") closeMenu(true)});
document.addEventListener("click",event=>{if(!menu.contains(event.target)) closeMenu()});
matchMedia("(min-width:761px)").addEventListener("change",()=>closeMenu());

