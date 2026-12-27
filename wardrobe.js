// Explanations only. The partner's room owns every outfit and code.
(() => {
 const help = {
   looks: ['在「試衣間」挑選服裝，搭配完成後按「複製代碼」。','拍賣 → 美容美髮 → 造型代碼', 'room', '開啟造型間'],
   damage: ['打開造型間的「傷害字型」，比較普通與爆擊傷害的樣式，再複製喜歡的字型代碼。','拍賣 → 傷害字型 → 輸入代碼', 'dmg', '查看傷害字型'],
   ride: ['切換到造型間的「坐騎」，查看騎乘外觀，再複製想要的坐騎代碼。','拍賣 → 坐騎系統 → 輸入代碼', 'mount', '查看坐騎']
 };
 const buttons=document.querySelectorAll('.room-choices button');
 for (const button of buttons) button.addEventListener('click',()=>{
   for (const b of buttons) b.setAttribute('aria-pressed',String(b===button));
   const [step, path, route, label]=help[button.dataset.mode];
   document.querySelector('#open-mode').textContent = label;
   document.querySelector('.fitting .action').href = 'https://starvow.pages.dev/#/' + route;
   const stage=document.querySelector('.fitting-art');
   stage.dataset.mode=button.dataset.mode;
   stage.querySelector('.skin').hidden=route!=='dmg';
   stage.querySelector('.riding').hidden=route!=='mount';
   stage.querySelector('.portrait').hidden=route!=='room';
   stage.querySelector('.cash-label span').textContent=route==='dmg'?'傷害字型':route==='mount'?'坐騎示意':'試衣間';
   document.querySelector('#room-step').textContent=step;
   document.querySelector('#room-path').textContent=path;
 });
})();
