(() => {
  const bar = document.querySelector('.mast');
  const trigger = bar.querySelector('.menu-toggle');
  const nav = document.getElementById('main-nav');
  const submenu = (open = false) => {
    bar.classList.toggle('open', open);
    trigger.setAttribute('aria-expanded', String(open));
  };
  trigger.addEventListener('click',() => submenu(!bar.classList.contains('open')));
  document.addEventListener('click', e => {if(!bar.contains(e.target) || e.target.closest('a')) submenu()});
  document.addEventListener('keydown', e => {
    if(e.key === 'Escape' && bar.classList.contains('open')) {submenu();trigger.focus()}
  });
  bar.addEventListener('focusout',e=>{if (e.relatedTarget && !bar.contains(e.relatedTarget)) submenu()});
  matchMedia('(min-width:971px)').addEventListener('change',() => submenu());
  const links = [...nav.querySelectorAll('a[href^="#"],a[data-section]')];
  const sections = links.map(a=> document.getElementById(a.dataset.section || a.hash.slice(1)));
  let last=links.findIndex(a=>a.hasAttribute('aria-current')), tick=false;
  function checkScroll(){
    bar.classList.toggle('stuck', scrollY>12);
    let current = sections.findLastIndex(s => s.getBoundingClientRect().top < innerHeight*.33);
    if (Math.ceil(scrollY+innerHeight)>=document.documentElement.scrollHeight-2) current = sections.length-1;
    if (last!==current) {
      links[last]?.removeAttribute('aria-current');
      links[current]?.setAttribute('aria-current','location');
      last=current;
    }
    tick=false;
  }
  function throttle(){if(!tick){requestAnimationFrame(checkScroll); tick=true}}
  window.addEventListener('scroll', throttle, {passive:true});
  window.addEventListener('resize',throttle);
  checkScroll();

  const music = bar.querySelector('audio');
  const toggle = bar.querySelector('.audio-toggle');
  const toast = document.querySelector('.feedback');
  let timeout;
  music.volume = .48;
  function updateSound(){
    toggle.setAttribute('aria-pressed',String(!music.paused));
    toggle.title = music.paused ? '播放背景音樂' : '暫停背景音樂';
  }
  toggle.addEventListener('click', async()=>{
    if(!music.paused) return music.pause();
    try {await music.play()}
    catch {
      toast.textContent='無法播放背景音樂，請稍後再試。'; toast.hidden=false;
      clearTimeout(timeout);
      timeout = setTimeout(()=>toast.hidden=true,3000);
    }
  });
  music.addEventListener('playing',updateSound);
  music.addEventListener('pause',updateSound);
  window.addEventListener('pagehide',()=>music.pause());
})();
