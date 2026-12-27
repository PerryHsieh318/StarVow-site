(() => {
const $ = s=>document.querySelector(s);
const all = s=>[...document.querySelectorAll(s)];
const discord = '<a href="https://discord.gg/t7H8dwNKzw" target="_blank" rel="noopener noreferrer" class="action outline"><svg aria-hidden="true" class="ico " viewBox="0 0 24 24"><use href="#i-discord"/></svg>加入 Discord</a>';
const playButton = '<a href="#download" class="action gold"><svg aria-hidden="true" class="ico " viewBox="0 0 24 24"><use href="#i-download"/></svg>遊戲下載</a>';
const classButton = '<a href="#classes" class="action gold">探索職業群</a>';
const news = [
  {id:'room-guide',topic:'公告',date:'2026-12-24',title:'造型間指南｜試穿與代碼使用方式',image:true,
    content:'<p>在造型間搭配髮型和服裝，或從熱門搭配挑一套來試穿。完成後複製造型代碼，進入遊戲後從拍賣選單找到「美容美髮」，再選「造型代碼」。</p><p>傷害字型與坐騎有各自的代碼入口。請先確認代碼種類，再到對應選單貼上。</p>',action:'<a class="action gold" href="#wardrobe">查看代碼使用說明</a>'},
  {id:'sponsor-test', topic:'公告', date:'2026-12-14', title:'贊助專區開放模擬測試',
    content:'<p>各金額的點數與道具可在贊助說明中查詢，明細尚待公布。請使用「帶入測試資料」，確認金額和角色後，就能查看模擬單號與 GM 通知預覽。</p><p>這次模擬不會建立正式訂單、扣款或發放禮包。請勿輸入真實帳號、密碼或付款資訊。</p>', action:'<a href="sponsor/" class="action gold">前往贊助專區</a>'},
  {id:'download', topic:'公告',date:'2026-11-21',title:'遊戲下載專區即將開放', heading:'遊戲下載',image:true,
    content:'<p>星維谷 v145 主程式仍在準備中。開放下載時，完整的遊戲檔案與安裝說明會在這裡和 Discord 社群同步公布。</p><h3>開放後如何安裝？</h3><ol><li>從星維谷下載完整的主程式壓縮檔。</li><li>完整解壓縮到獨立資料夾，避免混用其他版本。</li><li>開啟星維谷登入器，等候更新完成後，點選「開始遊戲」。</li></ol>',action:discord},
  {id:'event',topic:'活動',date:'2026-11-21',title:'開服活動內容準備中',image:true,
    content:'<p>第一場活動正在籌備。活動時間、參加條件與獎勵將在最新消息的「活動」頁籤公布。</p><p>想跟朋友一同出發，可以先到 Discord 找隊友、聊聊各自想練的職業。</p>',action:discord},
  {id:'community',topic:'社群',date:'2026-11-21',title:'星維谷 Discord 社群開放加入',image:true,
    content:'<p>歡迎來到星維谷！還記得以前都在哪張地圖練等嗎？來 Discord 和老朋友相認，或是找一群願意一起從頭開始的夥伴。</p><p>加入後請先閱讀社群規範。遊戲開放時間、下載資訊以及活動消息都會透過社群公布。</p>',action:discord},
  {id:'welcome',topic:'公告',date:'2026-11-21',title:'星維谷官網籌備公告',image:true,
    content:'<p>星維谷以 v145 為起點，保留和朋友一起練等、轉職、挑戰首領的節奏。現階段的經驗倍率為 2 倍、掉寶倍率為 1 倍、楓幣掉落為 2 倍。</p><p>準備期間，歡迎先逛逛遊戲特色與職業介紹。開放遊玩前，我們會在官網和 Discord 公布下載及登入方式。</p>',action:classButton}
];
const topics = {
 sengoku:{title:'曉之陣',topic:'星維谷擴充',image:true,content:'<p>劍豪靠拔刀與突進追上敵人，陰陽師則用結界與式神支援同伴。兩條路線都是星維谷在 v145 基礎上額外加入的職業。</p>'},
 village:{title:'經典世界',topic:'遊戲特色',image:true,content:'<p>先走一趟弓箭手村和魔法森林，再到維多利亞島的碼頭搭船。到了天空之城，想一路往下走到冰原雪域，還是換船去玩具城？</p><p>世界地圖為示意，開放區域以遊戲內為準。</p><h3>星維谷的升級節奏</h3><p>打怪經驗 2 倍，掉寶倍率 1 倍，楓幣掉落 2 倍。選擇能穩定清怪的地圖，和隊友分配不同樓層，試試看哪條路線最適合你的技能。</p>',action:classButton},
 campfire:{title:'組隊冒險',topic:'遊戲特色',image:true,content:'<p>老隊友還沒上線？到 Discord 貼一則徵隊訊息，寫上等級、職業、想去的地圖和預計上線時間，讓同樣作息的人找到你。</p><h3>集合前先說好</h3><p>約定頻道和集合地點，確認任務進度與分工。第一次參加的朋友可以先說一聲，讓隊長在換圖前多等你一下。</p>',action:discord},
 dragon:{title:'遠征挑戰',topic:'遊戲特色',image:true,content:'<p>踏進炎魔祭壇，先和隊友分好左右兩側的站位。有人負責清理手臂，有人盯著全隊的血量，再一起集中攻擊本體。</p><h3>出發前的準備</h3><p>先確認隊員的前置任務，再分配近戰和遠攻的站位。補足藥水、清出背包空間，也別忘了約好集合頻道。開放順序與參加條件以活動公告為準。</p>',action:'<a href="#news" class="action gold">查看最新消息</a>'},
 disclaimer:{title:'免責聲明',topic:'星維谷 StarVow',content:'<p>星維谷為非官方玩家社群伺服器，與 Nexon、Wizet 及其關係企業無隸屬、授權、贊助或合作關係。相關遊戲名稱與商標均屬原權利人所有。</p><p>如有內容或權利相關問題，請透過 Discord 聯繫管理團隊。請勿在公開頻道提供帳號密碼、驗證碼或付款資料。</p>',action:discord}
};
for(const item of news) topics[item.id]=item;
const format = d => '<time datetime="'+d+'">'+d.replaceAll('-','.')+'</time>';
function filter(button){
  all('.filters button').forEach(b=>b.setAttribute('aria-pressed',String(b===button)));
  const group = button.textContent;
  const results = news.filter(n=>group==='全部'||n.topic===group);
  $('#articles').innerHTML = results.map(n=>'<li><a href="#'+n.id+'"><b data-topic="'+n.topic+'">'+n.topic+'</b><span>'+n.title+'</span>'+format(n.date)+'</a></li>').join('');
}
all('.filters button').forEach(b=>b.addEventListener('click',()=>filter(b)));
filter($('.filters button'));
// Each composition is identified by an article ID. All assets are local.
const storyArt = {
 community: ['tide','penguins'],
 download: ['forest','gate','mushroom'],
 event: ['event'],
 'room-guide': ['lobby','lan'],
 welcome: ['team'],
 village: ['world.webp'],
 campfire: ['party.jpg'],
 dragon: ['altar.jpg'],
 sengoku: ['sengoku.webp']
};
function sceneFor(key) {
 const frame = document.createElement('div');
 frame.className='art-frame';
 frame.dataset.art=key;
 storyArt[key].forEach((file,i)=>{
   const image=new Image();
   const path = file.includes('.') ? 'assets/'+file : 'assets/wz/'+file+'.webp';
   image.src=window.starvowMedia?.[path] || path;
   image.className=['back','figure one','figure two','figure three'][i];
   image.alt=key==='community' && i===1 ? '三隻戴著毛帽的企鵝一起出海釣魚' : ({village:'楓之谷世界地圖',campfire:'菇菇屋前的新手冒險者',dragon:'火山祭壇前的八臂炎魔',sengoku:'左側為劍豪，右側為陰陽師與白狐'})[key] || '';
   frame.append(image);
 });
 return frame;
}
const featured = [
  ['community','在 Discord 找到你的冒險夥伴','社群消息'],
  ['download','星維谷 v145 下載資訊','遊戲公告'],
  ['event','開服活動籌備中','活動消息'],
  ['room-guide','試穿新造型，帶上你的造型代碼','造型間指南']
];
const spotlight = $('.slide-link');
const slides = $('.slides');
featured.forEach(([key,title,label],i)=>{
  const button=document.createElement('button');
  button.setAttribute('aria-label',title);
  button.setAttribute('aria-pressed',String(i===0));
  button.addEventListener('click',()=>{
    all('.slides button').forEach(b=>b.setAttribute('aria-pressed',String(b===button)));
    spotlight.href='#'+key;
    spotlight.querySelector('.art-frame').replaceWith(sceneFor(key));
    spotlight.querySelector('h3').textContent=title;
    spotlight.querySelector('span').textContent=label;
  });
  slides.append(button);
});
const prefersStill=matchMedia('(prefers-reduced-motion: reduce)');
// Internal articles and actions have shareable URLs. Back dismisses a sheet.
const dialog = $('#detail');
const body = $('.detail-body');
let opener;
function showSheet(){
 const key=location.hash.slice(1);
 if(!Object.hasOwn(topics,key)){
   if(dialog.open){dialog.close();opener?.focus({preventScroll:true});opener=null}
   return;
 }
 const n=topics[key];
 body.innerHTML=
    '<div class="detail-text"><div class="meta">'+n.topic+(n.date?format(n.date):'')+'</div><h2 id="detail-title">'+(n.heading||n.title)+'</h2>'+n.content+(n.action||'')+'</div>';
 if(n.image) body.prepend(sceneFor(key));
 if(!dialog.open)dialog.showModal();
 dialog.scrollTop=0;
 $('.close').focus({preventScroll:true});
}
function dismiss(){
 if(history.state?.sheet) history.back();
 else{history.replaceState(null,'',location.pathname+location.search);showSheet()}
}
document.addEventListener('click',e=>{
 const link=e.target.closest('a[href^="#"]');
 if(!link || e.ctrlKey || e.altKey || e.shiftKey || e.metaKey || e.button!==0)return;
 const key=link.hash.slice(1);
 if(!Object.hasOwn(topics,key)){
   if(dialog.open){
     e.preventDefault();history.replaceState(null,'',link.hash);showSheet();
     document.getElementById(key)?.scrollIntoView();
   }
   return;
 }
 e.preventDefault();
 if(!dialog.open){opener=link;history.pushState({sheet:true},'',link.hash)}
 else history.replaceState(history.state,'',link.hash);
 showSheet();
});
dialog.addEventListener('cancel',e=>{e.preventDefault();dismiss()});
dialog.addEventListener('click',e=>{if(e.target===dialog||e.target.closest('.close'))dismiss()});
window.addEventListener('hashchange',showSheet);
showSheet();
})();
