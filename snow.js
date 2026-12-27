/* Layered wind-driven snowfall. The scene stays readable without JS or animation. */
(() => {
  const canvas = document.querySelector('.snowfall');
  const button = document.querySelector('.snow-toggle');
  if (!canvas || !button) return;
  const ctx = canvas.getContext('2d');
  if (!ctx) return;
  const system = matchMedia('(prefers-reduced-motion: reduce)');
  const key = 'starvow.snow.v1';
  const rnd = Math.random, pi = Math.PI;
  let active = !system.matches, visible = true, frame = 0, last = 0, time = 0;
  let width, height, particles = [];
  try {
    const saved = localStorage.getItem(key);
    if (saved !== null && !system.matches) active = saved === 'on';
  } catch { /* A review file can run without storage. */ }

  // Rasterize small ice crystals and defocused near flakes once, off the main canvas.
  function sprite(kind) {
    const c = document.createElement('canvas');
    c.width = c.height = 64;
    const pen = c.getContext('2d');
    pen.translate(32, 32);
    const halo = pen.createRadialGradient(0, 0, 0, 0, 0, 32);
    halo.addColorStop(0, kind === 2 ? '#e4fcff8c' : '#fff');
    halo.addColorStop(kind === 0 ? .43 : .25, kind === 0 ? '#ffffffed' : '#d4f6ff71');
    halo.addColorStop(1, '#b8ebff00');
    pen.fillStyle = halo;
    pen.fillRect(-32, -32, 64, 64);
    if (kind === 2) {
      pen.lineCap = 'round';
      pen.lineWidth = 3.2;
      pen.strokeStyle = '#f3fcff';
      pen.beginPath();
      for (let i = 0; i < 6; i++) {
        pen.moveTo(0, 0); pen.lineTo(0, 27);
        pen.moveTo(-7, 22); pen.lineTo(0, 16); pen.lineTo(7, 22);
        pen.moveTo(-5, 10); pen.lineTo(0, 7); pen.lineTo(5, 10);
        pen.rotate(pi/3);
      }
      pen.stroke();
    }
    return c;
  }
  const sprites = [0,1,2].map(sprite);
  function flake(initial, layer) {
    const depth = layer === 2 ? .94 + rnd()*.25 : layer === 1 ? .51 + rnd()*.39 : .15 + rnd()*.34;
    const kind = layer === 2 ? (rnd() < .51 ? 2 : 1) : 0;
    const span = width < 760 ? .86 : 1;
    return {
      x:rnd()*(width+64)-32, y:initial ? rnd()*(height+44)-22 : -22,
      depth, kind, speed:(15 + 58*depth)*(rnd()*.45+.8)*span,
      diameter:(kind === 2 ? 16 + rnd()*11 : kind === 1 ? 10 + rnd()*17 : 2.15 + 7.6*depth)*span,
      alpha:kind === 1 ? .48 + .35*rnd() : .54 + .45*rnd(),
      phase:rnd()*2*pi, spin:(rnd()-.5)*1.7, sway:1 + rnd()*.8
    };
  }
  function resize() {
    const ratio = Math.min(1.5, devicePixelRatio || 1);
    width = canvas.clientWidth; height = canvas.clientHeight;
    canvas.width = Math.round(width * ratio); canvas.height = Math.round(height * ratio);
    ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
    const count = Math.min(430, Math.max(55, Math.floor(width*height/3000)));
    particles = Array.from({length:count}, (_,i) => flake(true, i < count*.55 ? 0 : i < count*.92 ? 1 : 2));
    draw(0);
  }
  function draw(dt) {
    ctx.clearRect(0,0,width,height);
    const wind = 9 + 10*Math.sin(time*.62) + 4*Math.sin(time*1.5);
    for (const f of particles) {
      const wave = time*f.sway + f.phase;
      f.y += f.speed*dt;
      f.x += f.depth*(wind + 19*Math.sin(wave))*dt;
      if (f.y > height + 24) { f.y = -22; f.x = rnd()*(width+64)-32; }
      if (f.x > width + 32) f.x -= width+64;
      if (f.x < -32) f.x += width+64;
      const r = f.diameter/2;
      // Thin out the flurry over the wordmark and the hero's face.
      const x = f.x/width, y = f.y/height;
      let shade = 1;
      if (width > 760) {
        if (x > .09 && x < .44 && y > .2 && y < .84) shade = .42;
        if (x > .68 && x < .87 && y < .43) shade = .42;
      } else if (y > .49 || (x > .47 && x < .84 && y < .26)) shade = .48;
      ctx.globalAlpha = f.alpha * shade * (.9 + .1*Math.cos(wave));
      if (f.kind === 2) {
        ctx.save();
        ctx.translate(f.x,f.y);
        ctx.rotate(f.phase + f.spin*time);
        ctx.drawImage(sprites[2], -r,-r,2*r,2*r);
        ctx.restore();
      } else ctx.drawImage(sprites[f.kind],f.x-r,f.y-r,2*r,2*r);
    }
  }
  function animate(now) {
    if (!last || now-last >= 1000/40 - 1) {
      const dt = last ? Math.min(.065,(now-last)/1000) : 0;
      time += dt; last = now;
      draw(dt);
    }
    frame = requestAnimationFrame(animate);
  }
  function sync() {
    button.setAttribute('aria-pressed',String(active));
    button.title = active ? '暫停飄雪' : '開啟飄雪';
    cancelAnimationFrame(frame);
    last = 0;
    if (active && !document.hidden && visible) frame = requestAnimationFrame(animate);
  }
  button.hidden = false;
  button.addEventListener('click', () => {
    active = !active;
    try { localStorage.setItem(key, active ? 'on' : 'off'); } catch {}
    sync();
  });
  system.addEventListener('change', e => {
    active = !e.matches;
    try { if (localStorage.getItem(key) === 'off') active = false; } catch {}
    sync();
  });
  document.addEventListener('visibilitychange',sync);
  if ('IntersectionObserver' in window) {
    new IntersectionObserver(([entry]) => {visible = entry.isIntersecting;sync()}).observe(canvas);
  }
  resize();
  if ('ResizeObserver' in window) new ResizeObserver(resize).observe(canvas);
  else window.addEventListener('resize',resize);
  sync();
})();
