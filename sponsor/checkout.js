import { plans, details } from './plans.js';
import { simulatePayment } from './payment.js';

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
  $('review-amount').textContent = price(data.amount);
  $('review-account').textContent = data.account;
  $('review-character').textContent = data.character;
  $('confirm-actions').hidden = completed;
  $('again').hidden = !completed;
  $('step-title').focus();
}
function edit(focus = true) {
  confirmed = null;
  for (const row of document.querySelectorAll('.review-list dd')) row.textContent = '';
  $('review').hidden = true;
  form.hidden = false;
  if (focus) amount.focus();
}
function reset(focus = false) {
  form.reset();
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
  const first = fields.find(field => field.hasAttribute('aria-invalid'));
  if (first) return first.focus();
  confirmed = Object.freeze({ amount: plan.amount, account: account.value.trim(), character: character.value.trim() });
  showSummary(confirmed, false);
});
$('edit').addEventListener('click', () => edit());
$('pay').addEventListener('click', () => {
  if (!confirmed) return;
  const result = simulatePayment(confirmed);
  confirmed = null;
  form.reset();
  showSummary(result, true);
});
$('again').addEventListener('click', () => reset(true));
// Do not keep input or summary values on history navigation, even from the back-forward cache.
window.addEventListener('pagehide', () => reset());
window.addEventListener('pageshow', event => { if (event.persisted) reset(); });
reset();
form.querySelector('[type="submit"]').disabled = false;

// Standalone menu for the sponsor test page.
const menu=document.querySelector(".menu");
function closeMenu(focus=false) {
  if(!menu.open) return;
  menu.open=false;
  if(focus) menu.querySelector("summary").focus();
}
document.addEventListener("keydown",event=>{if(event.key==="Escape") closeMenu(true)});
document.addEventListener("click",event=>{if(!menu.contains(event.target)) closeMenu()});
matchMedia("(min-width:761px)").addEventListener("change",()=>closeMenu());

