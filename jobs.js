// 每個選角頭像只改顯示視窗，保留圖片原始比例。座標使用原圖像素。
(() => {
  const images = {
    adventurers:['wz/adventurers.webp',354,247], cygnus:['wz/cygnus.webp',354,247],
    aran:['wz/aran.webp',234,247], evan:['wz/evan.webp',234,247], mercedes:['wz/mercedes.webp',156,247],
    resistance:['wz/resistance.webp',234,247], demon:['wz/demon.webp',156,247],
    blade:['wz/blade.webp',234,247], cannon:['wz/cannon.webp',156,247], dawn:['sengoku.webp',803,464]
  };
  const portraits = {
    sword:['adventurers',183,161,121], magic:['adventurers',161,77,90], bow:['adventurers',292,151,105],
    knife:['adventurers',296,67,115], gun:['adventurers',234,54,75], blade:['blade',126,117,125], cannon:['cannon',93,110,108],
    soul:['cygnus',310,75,86], blaze:['cygnus',235,63,71], wind:['cygnus',283,160,132],
    night:['cygnus',158,87,87], thunder:['cygnus',173,164,122],
    aran:['aran',151,101,100], evan:['evan',138,106,107], mercedes:['mercedes',86,105,108],
    battle:['resistance',115,101,104], wild:['resistance',57,89,60], mechanic:['resistance',194,188,74], demon:['demon',87,111,106],
    kanna:['dawn',658,161,280], hayato:['dawn',182,244,240]
  };
  // 名稱、職系、頭像、武器、定位、操作特色、練習方向
  const families = [
    {name:'冒險家', key:'explorer', routes:[
      ['英雄','劍士','sword','劍、斧','近戰爆發','一劍接一劍累積鬥氣，等首領露出破綻，再把傷害集中在短短幾秒內。','用衝刺貼近怪群，站穩後再連續出招。'],
      ['聖騎士','劍士','sword','劍、棍','屬性攻防','讓武器帶上不同屬性的力量。面對高傷害的敵人，能靠盾牌與防禦技能守在前線。','觀察怪物的屬性弱點，試著切換適合的屬性攻擊。'],
      ['黑騎士','劍士','sword','槍、矛','槍矛掃擊','用長兵器掃過前方的敵人，也能用神聖之火提高隊友的生命與魔力上限。','進入首領戰前先替全隊補好狀態，再拉開半個身位出槍。'],
      ['火毒魔導士','法師','magic','短杖、長杖','持續傷害','先在怪物必經的路線布下毒霧，再用火焰追擊。擅長同時照顧幾個生怪點。','用瞬間移動在平台間穿梭，讓怪物多停留在毒霧裡。'],
      ['冰雷魔導士','法師','magic','短杖、長杖','冰凍控場','用冰系魔法限制怪物移動，等怪群靠攏，再讓閃電沿著目標一路跳躍。','先找兩群怪物中間的落腳點，練習轉身接魔法。'],
      ['主教','法師','magic','短杖、長杖','治癒輔助','一面用聖屬性魔法進攻，一面留意隊友血量。危急時刻的治癒與復活能讓隊伍繼續戰鬥。','站在能照顧前後排的位置，換圖後記得確認隊伍狀態。'],
      ['箭神','弓箭手','bow','弓','連續射擊','與敵人保持距離，架弓射出密集箭雨。能在首領停下腳步時持續集中火力。','先觀察安全站位，預留後退空間，再拉長連射時間。'],
      ['神射手','弓箭手','bow','弩','穿透狙擊','用弩箭貫穿排成一線的怪物，抓準時機對遠方的強敵射出關鍵一箭。','優先挑選地勢平坦的練功區，讓更多怪物進入同一條射線。'],
      ['夜使者','盜賊','knife','拳套、飛鏢','遠距突襲','跳躍間連續投出飛鏢，搭配影分身追擊。喜歡一邊跑圖一邊瞄準，可以試試這條路線。','抓好起跳和投擲的時機，落地前就想好下一個站位。'],
      ['暗影神偷','盜賊','knife','短劍、盾牌','近身伏擊','以短劍靠近目標，抓住攻擊空隙打出連段。也能用煙幕替隊友爭取喘息時間。','熟悉首領出招前的動作，提早決定要貼身還是退開。'],
      ['影武者','盜賊','blade','短劍、雙刀','雙刀連段','雙手各持一刃，穿過怪群後迅速回身斬擊。不同的位移招式能串成流暢的連段。','先在長平台練習進退距離，再嘗試跨平台接技。'],
      ['拳霸','海盜','gun','指虎','近身重擊','靠拳腳和能量衝進前線，將怪物逼到一處後連續出拳。適合偏愛打擊感的冒險者。','留意能量狀態，在敵人聚集時把握強攻機會。'],
      ['槍神','海盜','gun','火槍','遠程火力','以火槍掌握中遠距離的戰場，配合船艦火力攻擊大型目標。','練習射擊後快速調整位置，避免被靠近的怪物包圍。'],
      ['重砲指揮官','海盜','cannon','加農砲','大範圍砲擊','扛起重砲，帶著猴子夥伴轟向整排怪物。出手較有重量，一發就能覆蓋很長的路線。','站在平台一端，先對準整排目標再發砲。']
    ]},
    {name:'皇家騎士團', key:'knights', routes:[
      ['聖魂劍士','騎士團','soul','劍','前線劍技','將光的力量凝聚在劍刃上，揮出能掃過怪群的劍氣。適合從簡單的近戰節奏開始。','利用劍氣的距離，讓自己站在怪群邊緣。'],
      ['烈焰巫師','騎士團','blaze','短杖、長杖','火焰魔法','以火焰覆蓋一段平台，搭配精靈與瞬間移動，在不同區域間輪流清怪。','先算好魔力消耗，替下一次移動保留足夠魔力。'],
      ['破風使者','騎士團','wind','弓','風之箭矢','借助風的力量拉開距離，從遠方射擊，讓怪物難以靠近。','選定能看清整層地形的位置，沿著平台來回射擊。'],
      ['暗夜行者','騎士團','night','拳套、飛鏢','靈活投擲','從陰影中躍出，連續擲出飛鏢，再趁怪物接近前換位。','把投擲和跳躍串在一起，維持適合的攻擊距離。'],
      ['閃雷悍將','騎士團','thunder','指虎','雷電拳技','近距離以拳技開路，再讓帶電的鯊魚衝向遠處的怪群。','先將怪物引到同一層，抓準時機打出長距離攻擊。']
    ]},
    {name:'英雄團', key:'heroes', routes:[
      ['狂狼勇士','英雄團','aran','矛','連擊累積','揮動巨大的長矛，靠連續命中累積連擊。適合喜歡自己掌握每一下出招節拍的玩家。','把移動排進攻擊節奏，縮短兩群怪物之間的空檔。'],
      ['龍魔導士','英雄團','evan','短杖、長杖','巨龍協攻','與龍夥伴米勒一起成長。隨著米勒進化，逐步掌握不同屬性與範圍的龍之魔法。','先看清米勒出招的方向與範圍，再切換適合地形的法術。'],
      ['精靈遊俠','英雄團','mercedes','雙弩槍','空中追擊','手持雙弩槍，從地面躍起後接續射擊，能在不同高度的平台間快速轉換目標。','先熟悉落地位置，再將空中射擊接進移動路線。']
    ]},
    {name:'末日反抗軍', key:'resistance', routes:[
      ['煉獄巫師','反抗軍','battle','長杖','近戰光環','手持長杖站到怪物面前，以連續打擊輸出，並用靈氣支援身邊的夥伴。','選擇能同時覆蓋隊友與目標的位置，再開始連擊。'],
      ['狂豹獵人','反抗軍','wild','弩','騎乘射擊','騎著美洲豹奔跑，沿途用弩箭追擊怪物。寬廣的練功地圖特別適合發揮機動力。','讓坐騎在平台兩端折返，練習轉向時維持攻擊。'],
      ['機甲戰神','反抗軍','mechanic','火槍、機甲','機械部署','駕駛機甲上陣，用機械裝置守住出怪點，再親自補上另外一側的火力。','找出最常漏怪的角落，把機械裝置留在那裡。'],
      ['惡魔殺手','反抗軍','demon','單手斧、單手棍','魔族力量','滑翔切入戰場，在普通攻擊與強力技能之間穿插，維持魔族力量的供應。','進入首領戰的輸出時機前，先把魔族力量補足。']
    ]},
    {name:'曉之陣', key:'dawn', routes:[
      ['陰陽師','曉之陣','kanna','扇','結界與召喚','展開結界、召喚式神，讓隊友有空間安心進攻。清理多層平台時，也能分頭照看不同的生怪點。','把結界放在隊友常停留的地方，移動前先留意剩餘靈力。'],
      ['劍豪','曉之陣','hayato','太刀','拔刀連斬','拔刀突進，穿過敵人再回身追斬。能以快速位移追上首領，在短暫空隙打出近身爆發。','熟悉架勢切換與劍氣消耗，出招前替自己留一條撤退路線。']
    ]}
  ];
  const root = document.querySelector('.job-book');
  const by = key => root.querySelector(key);
  const tabs = by('.family-tabs'), list=by('.job-options'), panel=by('#character');
  const last = families.map(()=>0);
  let group = 0;
  function portrait(key) {
    const [asset,x,y,size]=portraits[key], [src,w,h]=images[asset];
    const picture = new Image(w,h);
    const path = 'assets/'+src;
    picture.src = window.starvowMedia?.[path] || path;
    picture.alt = '';
    picture.style.cssText = 'width:'+w/size*100+'%;left:'+(50-x/size*100)+'%;top:'+(50-y/size*100)+'%;';
    const clip=document.createElement('span');
    clip.className='job-portrait';
    clip.append(picture);
    return clip;
  }
  function choose(i) {
    last[group]=i;
    const family=families[group];
    const [name,path,art,weapon,role,story,hint]=family.routes[i];
    list.querySelectorAll('button').forEach((b,n)=>b.setAttribute('aria-pressed',String(n===i)));
    by('.job-emblem').replaceChildren(portrait(art));
    by('.job-category').textContent=group===0 ? family.name+' ・ '+path : group===4 ? '曉之陣 ・ 星維谷擴充' : family.name;
    by('.job-name').textContent=name;
    by('.job-weapon').textContent=weapon;
    by('.job-role').textContent=role;
    by('.job-story').textContent=story;
    by('.job-hint').textContent=hint;
    by('.dawn-link').hidden=group!==4;
    by('.job-page').dataset.route=art;
  }
  function familyAt(index,focus=false) {
    group=index;
    const family=families[index], tab=tabs.children[index];
    [...tabs.children].forEach(b=>{b.tabIndex=b===tab?0:-1;b.setAttribute('aria-selected',String(b===tab))});
    panel.setAttribute('aria-labelledby',tab.id);
    root.dataset.family=family.key;
    list.replaceChildren();
    let row;
    family.routes.forEach(([name,path],i)=>{
      if(!i || family.routes[i-1][1]!==path){
        row=document.createElement('div');
        row.className='job-line';
        if(index===0){
          const type=document.createElement('strong');
          type.textContent=path;
          row.append(type);
        }
        list.append(row);
      }
      const btn=document.createElement('button');
      btn.type='button';
      btn.textContent=name;
      btn.addEventListener('click',()=>choose(i));
      row.append(btn);
    });
    choose(last[group]);
    if(focus) tab.focus({preventScroll:true});
  }
  families.forEach(({name,routes},i)=>{
    const t=document.createElement('button');
    t.type='button'; t.id='family-'+i;
    t.setAttribute('role','tab'); t.setAttribute('aria-controls','character');
    t.append(portrait(routes[[0,2,2,0,0][i]][2]),document.createTextNode(name));
    t.addEventListener('click',()=>familyAt(i));
    t.addEventListener('keydown',e=>{
      const n=families.length;
      const keys={Home:0,End:n-1,ArrowLeft:(i+n-1)%n,ArrowRight:(i+1)%n};
      if(Object.hasOwn(keys,e.key)){e.preventDefault();familyAt(keys[e.key],true)}
    });
    tabs.append(t);
  });
  familyAt(0);
})();
