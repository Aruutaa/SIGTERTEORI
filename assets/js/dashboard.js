(function(){
  if(typeof Chart === 'undefined' || !document.getElementById('categoryChart')) return;
  const LOC = window.MHSZ_LOCATIONS || [];
  const CAT = window.MHSZ_CATEGORIES || {};
  const counts = Object.keys(CAT).map(k => LOC.filter(x=>x.category===k).length);
  const labels = Object.keys(CAT).map(k => CAT[k].label);
  const colors = Object.keys(CAT).map(k => CAT[k].color);
  const recovery = LOC.filter(x=>x.category !== 'stress_zone');
  const avg = Math.round(recovery.reduce((s,x)=>s+x.recoveryIndex,0)/recovery.length);
  const stressAvg = Math.round(LOC.reduce((s,x)=>s+x.stressScore,0)/LOC.length);
  const highStress = LOC.filter(x=>x.stressScore>=70).length;
  const validated = LOC.filter(x=>x.validation && x.validation.includes('slide')).length;

  const set = (id,val)=>{ const el=document.getElementById(id); if(el) el.textContent=val; };
  set('kpiTotal', LOC.length);
  set('kpiAvg', avg);
  set('kpiStress', highStress);
  set('kpiValidated', validated);

  Chart.defaults.font.family = 'Inter, system-ui, sans-serif';
  Chart.defaults.color = '#5f5b67';
  new Chart(document.getElementById('categoryChart'), {
    type:'doughnut',
    data:{ labels, datasets:[{ data:counts, backgroundColor:colors, borderWidth:0, hoverOffset:9 }] },
    options:{ responsive:true, maintainAspectRatio:false, plugins:{ legend:{ position:'bottom', labels:{ usePointStyle:true, boxWidth:8, font:{weight:700} } } }, cutout:'62%' }
  });

  const topRecovery = [...LOC].filter(x=>x.category!=='stress_zone').sort((a,b)=>b.recoveryIndex-a.recoveryIndex).slice(0,8);
  new Chart(document.getElementById('recoveryChart'), {
    type:'bar',
    data:{ labels:topRecovery.map(x=>x.name), datasets:[{ label:'Recovery Index', data:topRecovery.map(x=>x.recoveryIndex), backgroundColor:topRecovery.map(x => (CAT[x.category]||{}).color || '#111'), borderRadius:12 }] },
    options:{ indexAxis:'y', responsive:true, maintainAspectRatio:false, scales:{ x:{ max:100, grid:{ color:'rgba(0,0,0,.06)' } }, y:{ grid:{ display:false } } }, plugins:{ legend:{ display:false } } }
  });

  const stressItems = [...LOC].sort((a,b)=>b.stressScore-a.stressScore).slice(0,8);
  new Chart(document.getElementById('stressChart'), {
    type:'line',
    data:{ labels:stressItems.map(x=>x.name), datasets:[{ label:'Stress Score', data:stressItems.map(x=>x.stressScore), tension:.38, fill:true, borderColor:'#ff4d67', backgroundColor:'rgba(255,77,103,.14)', pointBackgroundColor:'#ff4d67', pointRadius:5 }] },
    options:{ responsive:true, maintainAspectRatio:false, scales:{ y:{ max:100, grid:{ color:'rgba(0,0,0,.06)' } }, x:{ ticks:{ maxRotation:60, minRotation:30 }, grid:{ display:false } } }, plugins:{ legend:{ display:false } } }
  });

  new Chart(document.getElementById('indexChart'), {
    type:'radar',
    data:{ labels:['Recovery','Stress rendah','Aksesibilitas','Privasi','Validasi Data'], datasets:[{
      label:'Kesiapan Sistem', data:[avg, 100-stressAvg, Math.round(LOC.reduce((s,x)=>s+x.accessibility,0)/LOC.length), 68, Math.round(validated/LOC.length*100)],
      borderColor:'#9b7bff', backgroundColor:'rgba(155,123,255,.16)', pointBackgroundColor:'#9b7bff'
    }] },
    options:{ responsive:true, maintainAspectRatio:false, scales:{ r:{ suggestedMin:0, suggestedMax:100, grid:{ color:'rgba(0,0,0,.07)' }, angleLines:{ color:'rgba(0,0,0,.07)' } } }, plugins:{ legend:{ display:false } } }
  });

  const table = document.getElementById('priorityRows');
  if(table){
    const priority = [...LOC].map(x=>({
      ...x,
      priorityScore: Math.round((x.stressScore*.42) + ((100-x.recoveryIndex)*.28) + ((100-x.accessibility)*.18) + (x.category==='stress_zone'?12:0))
    })).sort((a,b)=>b.priorityScore-a.priorityScore).slice(0,10);
    table.innerHTML = priority.map((x,i)=>{
      const c = CAT[x.category] || {label:x.category,color:'#111'};
      const action = x.category==='stress_zone' ? 'Tambahkan rute pemulihan dan safe corner' : x.validation.includes('placeholder') ? 'Validasi lapangan dan data operasional' : 'Pertahankan sebagai rekomendasi recovery';
      return `<tr><td><strong>${i+1}</strong></td><td>${x.name}<br><small class="muted">${x.kelurahan}, ${x.kecamatan}</small></td><td><span class="badge" style="background:${hexToRgba(c.color,.12)};color:${c.color}">${c.label}</span></td><td>${x.priorityScore}</td><td>${action}</td></tr>`;
    }).join('');
  }
  function hexToRgba(hex, alpha){ const m=hex.replace('#',''); return `rgba(${parseInt(m.slice(0,2),16)},${parseInt(m.slice(2,4),16)},${parseInt(m.slice(4,6),16)},${alpha})`; }
})();
