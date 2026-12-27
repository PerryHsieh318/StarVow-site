import { plans, details } from './plans.js';

// Keep all pricing in plans.js. Selecting a row only changes the form.
{
  const list = document.getElementById('reward-list');
  const amountControl = document.getElementById('amount');
  const checkoutForm = document.getElementById('checkout');
  const summaryAmount = document.getElementById('review-amount');
  const back = document.querySelector('.back-to-form');
  const status = document.getElementById('reward-status');
  const number = n => n.toLocaleString('zh-TW');
  const rows = plans.map(plan => {
    const row = list.insertRow();
    const header = document.createElement('th');
    header.scope = 'row';
    const button = document.createElement('button');
    button.type = 'button';
    button.textContent = number(plan.amount);
    button.setAttribute('aria-label', '選擇 NT$' + number(plan.amount));
    button.addEventListener('click', () => {
      if (checkoutForm.hidden) return;
      amountControl.value = String(plan.amount);
      amountControl.dispatchEvent(new Event('change', { bubbles: true }));
      amountControl.focus({preventScroll:true});
      if (matchMedia('(max-width: 900px)').matches) checkoutForm.scrollIntoView({block:'start'});
    });
    header.append(button);
    row.append(header);
    row.insertCell().textContent = plan.points == null ? '待公布' : number(plan.points);
    row.insertCell().textContent = plan.gifts == null ? '待公布' : plan.gifts.join('、') || '無';
    return {row, button, plan};
  });

  function syncRewards() {
    const reviewing = checkoutForm.hidden;
    const active = reviewing ? summaryAmount.textContent.replace(/\D/g,'') : amountControl.value;
    for (const {row, button, plan} of rows) {
      const picked = String(plan.amount) === active;
      button.disabled = reviewing;
      button.setAttribute('aria-pressed', String(picked));
      row.classList.toggle('picked', picked);
      if (reviewing && picked) document.getElementById('reward-review').textContent = details(plan);
    }
    status.textContent = reviewing ? '本次選擇的金額已標示在表中。' : '點選金額即可帶入表單，不會送出訂單。';
    back.href = reviewing ? '#review' : '#checkout';
    back.textContent = reviewing ? '回到核對資料 ↑' : '回到贊助表單 ↑';
  }
  amountControl.addEventListener('change', syncRewards);
  const watch = new MutationObserver(syncRewards);
  watch.observe(checkoutForm, {attributes:true, attributeFilter:['hidden']});
  watch.observe(summaryAmount, {childList:true});
  syncRewards();
}
