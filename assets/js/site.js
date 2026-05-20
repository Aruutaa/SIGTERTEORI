(function(){
  const $ = (sel, root=document) => root.querySelector(sel);
  const $$ = (sel, root=document) => Array.from(root.querySelectorAll(sel));

  // Active nav
  const current = location.pathname.split('/').pop() || 'index.html';
  $$('.nav-links a').forEach(a => {
    const href = a.getAttribute('href');
    if (href === current || (current === '' && href === 'index.html')) a.classList.add('active');
  });

  // Mobile menu
  const menuBtn = $('.mobile-menu');
  const navLinks = $('.nav-links');
  if(menuBtn && navLinks){
    menuBtn.addEventListener('click', () => navLinks.classList.toggle('open'));
  }

  // Cursor orb
  const orb = document.createElement('div');
  orb.className = 'cursor-orb';
  document.body.appendChild(orb);
  let tx = innerWidth/2, ty = innerHeight/2, x=tx, y=ty;
  window.addEventListener('mousemove', e => { tx=e.clientX; ty=e.clientY; });
  function follow(){ x += (tx-x)*0.16; y += (ty-y)*0.16; orb.style.left=x+'px'; orb.style.top=y+'px'; requestAnimationFrame(follow); }
  if(!matchMedia('(max-width: 820px)').matches) follow();
  $$('a,button,.location-item,.filter-chip,.card,.feature-card').forEach(el => {
    el.addEventListener('mouseenter',()=>orb.classList.add('grow'));
    el.addEventListener('mouseleave',()=>orb.classList.remove('grow'));
  });

  // Scroll reveal
  const reveal = $$('.reveal');
  if('IntersectionObserver' in window){
    const io = new IntersectionObserver((entries)=>{
      entries.forEach(entry => { if(entry.isIntersecting){ entry.target.classList.add('visible'); io.unobserve(entry.target); } });
    },{threshold:.12});
    reveal.forEach(el=>io.observe(el));
  } else reveal.forEach(el=>el.classList.add('visible'));

  // Hero canvas: colorful mental-health orbit field
  const canvas = $('#heroCanvas');
  if(canvas){
    const ctx = canvas.getContext('2d');
    const colors = ['#31d39f','#3da5ff','#9b7bff','#ff75b7','#ffb45c'];
    const nodes = [];
    let w,h,dpr;
    function resize(){
      dpr = Math.min(devicePixelRatio || 1, 2);
      w = canvas.offsetWidth; h = canvas.offsetHeight;
      canvas.width = w*dpr; canvas.height = h*dpr; ctx.setTransform(dpr,0,0,dpr,0,0);
      nodes.length = 0;
      const n = Math.min(92, Math.max(42, Math.floor(w*h/16000)));
      for(let i=0;i<n;i++){
        nodes.push({x:Math.random()*w,y:Math.random()*h,r:Math.random()*2.4+1.2,vx:(Math.random()-.5)*.45,vy:(Math.random()-.5)*.45,c:colors[i%colors.length]});
      }
    }
    resize(); addEventListener('resize', resize);
    function draw(){
      ctx.clearRect(0,0,w,h);
      for(const p of nodes){
        p.x+=p.vx; p.y+=p.vy;
        if(p.x<0||p.x>w) p.vx*=-1;
        if(p.y<0||p.y>h) p.vy*=-1;
      }
      for(let i=0;i<nodes.length;i++){
        for(let j=i+1;j<nodes.length;j++){
          const a=nodes[i], b=nodes[j];
          const dx=a.x-b.x, dy=a.y-b.y, dist=Math.sqrt(dx*dx+dy*dy);
          if(dist<145){ ctx.strokeStyle=`rgba(25,25,32,${(1-dist/145)*.13})`; ctx.lineWidth=1; ctx.beginPath(); ctx.moveTo(a.x,a.y); ctx.lineTo(b.x,b.y); ctx.stroke(); }
        }
      }
      nodes.forEach(p=>{ ctx.fillStyle=p.c; ctx.globalAlpha=.66; ctx.beginPath(); ctx.arc(p.x,p.y,p.r,0,Math.PI*2); ctx.fill(); ctx.globalAlpha=1; });
      requestAnimationFrame(draw);
    }
    draw();
  }

  // Simple counters
  $$('.count-up').forEach(el => {
    const target = Number(el.dataset.target || 0);
    const suffix = el.dataset.suffix || '';
    const duration = 1200;
    let start = null;
    function tick(ts){
      if(!start) start=ts;
      const p = Math.min((ts-start)/duration,1);
      const v = target * (1 - Math.pow(1-p,3));
      el.textContent = (target < 10 ? v.toFixed(1) : Math.round(v).toLocaleString('id-ID')) + suffix;
      if(p<1) requestAnimationFrame(tick);
    }
    requestAnimationFrame(tick);
  });

  // Self-check page
  const selfCheck = $('#selfCheckForm');
  if(selfCheck){
    const sliders = $$('input[type="range"]', selfCheck);
    const scoreEl = $('#checkScore');
    const labelEl = $('#checkLabel');
    const recEl = $('#checkRecommendation');
    function updateCheck(){
      let total = sliders.reduce((sum, s)=> sum + Number(s.value), 0);
      const avg = Math.round((total / (sliders.length * 10)) * 100);
      sliders.forEach(s => { const output = selfCheck.querySelector(`[data-output="${s.id}"]`); if(output) output.textContent = s.value; });
      scoreEl.textContent = avg;
      if(avg <= 33){ labelEl.textContent='Ringan'; recEl.textContent='Kondisi relatif stabil. Tetap lakukan jeda singkat, hidrasi, tidur cukup, dan gunakan peta untuk menemukan ruang hijau terdekat.'; }
      else if(avg <= 66){ labelEl.textContent='Sedang'; recEl.textContent='Ambil recovery break 15–30 menit, cari ruang yang lebih tenang, batasi paparan kebisingan, dan hubungi teman/support system bila perlu.'; }
      else { labelEl.textContent='Perlu dukungan'; recEl.textContent='Prioritaskan keamanan diri. Cari ruang aman terdekat, hubungi orang terpercaya, atau akses layanan profesional. Jika ada risiko membahayakan diri, segera cari bantuan darurat.'; }
    }
    sliders.forEach(s=>s.addEventListener('input', updateCheck)); updateCheck();
  }
})();
