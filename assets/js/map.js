(function(){
  if(!document.getElementById('map') || typeof L === 'undefined') return;
  const LOC = window.MHSZ_LOCATIONS || [];
  const CAT = window.MHSZ_CATEGORIES || {};
  const $ = (sel, root=document) => root.querySelector(sel);
  const $$ = (sel, root=document) => Array.from(root.querySelectorAll(sel));

  const map = L.map('map', { zoomControl:false, minZoom: 11 }).setView([-7.7705, 110.3975], 13);
  L.control.zoom({ position:'bottomright' }).addTo(map);
  const baseLight = L.tileLayer('https://{s}.basemaps.cartocdn.com/light_all/{z}/{x}/{y}{r}.png', {
    attribution: '&copy; OpenStreetMap &copy; CARTO', maxZoom: 20
  }).addTo(map);
  const baseDark = L.tileLayer('https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png', {
    attribution: '&copy; OpenStreetMap &copy; CARTO', maxZoom: 20
  });
  const osm = L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
    attribution: '&copy; OpenStreetMap contributors', maxZoom: 19
  });
  L.control.layers({ 'Light city':baseLight, 'Dark city':baseDark, 'OSM standard':osm }, {}, { position:'bottomleft' }).addTo(map);

  const markers = new Map();
  const circles = new Map();
  let userLatLng = null;
  let lineToNearest = null;
  const state = { categories: new Set(Object.keys(CAT)), query:'', minRecovery:0, showStress:true };

  function iconFor(item){
    const c = CAT[item.category] || { color:'#111', icon:'•' };
    return L.divIcon({
      html:`<div class="custom-marker" style="background:${c.color}">${c.icon}</div>`,
      className:'', iconSize:[32,32], iconAnchor:[16,16], popupAnchor:[0,-18]
    });
  }

  function popupHTML(item){
    const c = CAT[item.category] || { label:item.category };
    return `<strong>${item.name}</strong><br><span style="color:#666">${c.label}</span><br><small>Recovery ${item.recoveryIndex}/100 • Stress ${item.stressScore}/100</small>`;
  }

  function addLayers(){
    LOC.forEach(item => {
      const marker = L.marker([item.lat,item.lng], { icon: iconFor(item) })
        .bindPopup(popupHTML(item))
        .on('click', () => showDetail(item.id));
      markers.set(item.id, marker);
      const color = (CAT[item.category] || {}).color || '#111';
      const radius = item.category === 'stress_zone' ? 470 : item.category === 'rth' ? 260 : 190;
      const circle = L.circle([item.lat,item.lng], {
        radius, color, weight: 1.5, fillColor: color,
        fillOpacity: item.category === 'stress_zone' ? .18 : .10, opacity: .54
      });
      circles.set(item.id, circle);
    });
    render();
  }

  function matchItem(item){
    const q = state.query.toLowerCase().trim();
    const text = [item.name,item.category,item.type,item.kelurahan,item.tags.join(' '),item.description].join(' ').toLowerCase();
    return state.categories.has(item.category) && item.recoveryIndex >= state.minRecovery && (!q || text.includes(q));
  }

  function render(){
    let visible = [];
    LOC.forEach(item => {
      const ok = matchItem(item);
      const m = markers.get(item.id), c = circles.get(item.id);
      if(ok){
        if(!map.hasLayer(m)) m.addTo(map);
        if(!map.hasLayer(c)) c.addTo(map);
        visible.push(item);
      } else {
        if(map.hasLayer(m)) map.removeLayer(m);
        if(map.hasLayer(c)) map.removeLayer(c);
      }
    });
    renderList(visible);
    updateStats(visible);
    return visible;
  }

  function renderList(items){
    const list = $('#locationList');
    if(!list) return;
    list.innerHTML = items
      .sort((a,b)=> b.recoveryIndex - a.recoveryIndex)
      .map(item => {
        const c = CAT[item.category] || {label:item.category,color:'#111',icon:'•'};
        return `<article class="location-item" data-id="${item.id}">
          <h3>${c.icon} ${item.name}</h3>
          <p>${item.type} • ${item.kelurahan}, ${item.kecamatan}</p>
          <div class="location-meta">
            <span class="badge" style="background:${hexToRgba(c.color,.12)};color:${c.color}">${c.label}</span>
            <span class="badge">RI ${item.recoveryIndex}</span>
            <span class="badge">Stress ${item.stressScore}</span>
          </div>
        </article>`;
      }).join('') || '<p class="muted">Tidak ada lokasi sesuai filter.</p>';
    $$('.location-item', list).forEach(el => el.addEventListener('click', () => showDetail(el.dataset.id)));
  }

  function updateStats(items){
    const total = items.length;
    const recovery = items.filter(x=>x.category !== 'stress_zone').length;
    const stress = items.filter(x=>x.category === 'stress_zone').length;
    $('#statTotal') && ($('#statTotal').textContent = total);
    $('#statRecovery') && ($('#statRecovery').textContent = recovery);
    $('#statStress') && ($('#statStress').textContent = stress);
  }

  function showDetail(id){
    const item = LOC.find(x=>x.id===id); if(!item) return;
    const c = CAT[item.category] || {label:item.category,color:'#111',icon:'•'};
    const panel = $('#detailPanel'); if(!panel) return;
    const mapsUrl = `https://www.google.com/maps/dir/?api=1&destination=${item.lat},${item.lng}`;
    panel.innerHTML = `<button class="detail-close" aria-label="Close">×</button>
      <span class="badge" style="background:${hexToRgba(c.color,.12)};color:${c.color}">${c.icon} ${c.label}</span>
      <h2>${item.name}</h2>
      <p class="muted" style="margin-top:0">${item.type} • ${item.kelurahan}, ${item.kecamatan}</p>
      <p style="line-height:1.65">${item.description}</p>
      <div style="display:grid;gap:12px;margin:18px 0">
        <div><strong>Recovery Index</strong><div class="progress" style="--w:${item.recoveryIndex}%"><i></i></div></div>
        <div><strong>Stress Score</strong><div class="progress red" style="--w:${item.stressScore}%"><i></i></div></div>
        <div><strong>Accessibility</strong><div class="progress" style="--w:${item.accessibility}%"><i></i></div></div>
      </div>
      <div class="location-meta">
        <span class="badge">Jam: ${item.opening}</span>
        <span class="badge">Biaya: ${item.cost}</span>
        <span class="badge">Privasi: ${item.privacyLevel}</span>
        <span class="badge">Keramaian: ${item.crowdLevel}</span>
      </div>
      <p class="warning" style="margin:16px 0 0"><strong>Rekomendasi:</strong> ${item.recommendation}</p>
      <div style="display:flex;gap:10px;flex-wrap:wrap;margin-top:16px">
        <a class="btn small dark" target="_blank" rel="noopener" href="${mapsUrl}">Buka Rute</a>
        <button class="btn small" id="drawRouteBtn">Garis dari posisi saya</button>
      </div>`;
    panel.classList.add('show');
    $('.detail-close', panel).addEventListener('click', ()=>panel.classList.remove('show'));
    $('#drawRouteBtn', panel)?.addEventListener('click', ()=>drawLineTo(item));
    map.flyTo([item.lat,item.lng], 15, { duration:.8 });
    markers.get(item.id)?.openPopup();
  }

  function hexToRgba(hex, alpha){
    const m = hex.replace('#','');
    const r = parseInt(m.substring(0,2),16), g=parseInt(m.substring(2,4),16), b=parseInt(m.substring(4,6),16);
    return `rgba(${r},${g},${b},${alpha})`;
  }

  function haversine(a,b){
    const R=6371; const dLat=(b.lat-a.lat)*Math.PI/180; const dLon=(b.lng-a.lng)*Math.PI/180;
    const lat1=a.lat*Math.PI/180, lat2=b.lat*Math.PI/180;
    const h=Math.sin(dLat/2)**2 + Math.cos(lat1)*Math.cos(lat2)*Math.sin(dLon/2)**2;
    return 2*R*Math.asin(Math.sqrt(h));
  }

  function findNearest(){
    if(!userLatLng){ alert('Aktifkan lokasi dulu melalui tombol “Lokasi saya”.'); return; }
    const candidates = LOC.filter(x => ['rth','safe_space','counseling','health','community'].includes(x.category));
    const nearest = candidates.map(x=>({...x, dist:haversine({lat:userLatLng.lat,lng:userLatLng.lng}, {lat:x.lat,lng:x.lng})}))
      .sort((a,b)=>a.dist-b.dist)[0];
    if(nearest){ showDetail(nearest.id); drawLineTo(nearest); }
  }

  function drawLineTo(item){
    if(!userLatLng){ alert('Aktifkan lokasi dulu melalui tombol “Lokasi saya”.'); return; }
    if(lineToNearest) map.removeLayer(lineToNearest);
    lineToNearest = L.polyline([[userLatLng.lat,userLatLng.lng],[item.lat,item.lng]], { color:'#2658ff', weight:4, dashArray:'8 10' }).addTo(map);
    map.fitBounds(lineToNearest.getBounds(), { padding:[60,60] });
  }

  function locateUser(){
    if(!navigator.geolocation){ alert('Browser tidak mendukung geolocation.'); return; }
    navigator.geolocation.getCurrentPosition(pos => {
      userLatLng = { lat:pos.coords.latitude, lng:pos.coords.longitude };
      L.marker([userLatLng.lat,userLatLng.lng], { icon:L.divIcon({html:'<div class="user-marker"></div>',className:'',iconSize:[18,18],iconAnchor:[9,9]}) }).addTo(map).bindPopup('Posisi saya').openPopup();
      map.flyTo([userLatLng.lat,userLatLng.lng], 15);
    }, () => alert('Akses lokasi ditolak atau tidak tersedia.'));
  }

  function exportGeoJSON(){
    const visible = render();
    const geo = { type:'FeatureCollection', features: visible.map(x=>({ type:'Feature', geometry:{type:'Point', coordinates:[x.lng,x.lat]}, properties:{...x, lat:undefined, lng:undefined} })) };
    const blob = new Blob([JSON.stringify(geo,null,2)], {type:'application/geo+json'});
    const url = URL.createObjectURL(blob); const a=document.createElement('a');
    a.href=url; a.download='mental-health-safe-zone-filtered.geojson'; a.click(); URL.revokeObjectURL(url);
  }

  // Bind UI
  $$('.filter-chip').forEach(chip => {
    chip.addEventListener('click', () => {
      const cat = chip.dataset.category;
      if(state.categories.has(cat)){ state.categories.delete(cat); chip.classList.remove('active'); }
      else { state.categories.add(cat); chip.classList.add('active'); }
      render();
    });
  });
  $('#mapSearch')?.addEventListener('input', e => { state.query = e.target.value; render(); });
  $('#minRecovery')?.addEventListener('input', e => { state.minRecovery = Number(e.target.value); $('#minRecoveryValue').textContent = e.target.value; render(); });
  $('#resetMap')?.addEventListener('click', () => { state.categories = new Set(Object.keys(CAT)); state.query=''; state.minRecovery=0; $('#mapSearch').value=''; $('#minRecovery').value=0; $('#minRecoveryValue').textContent='0'; $$('.filter-chip').forEach(c=>c.classList.add('active')); render(); map.flyTo([-7.7705,110.3975],13); });
  $('#locateMe')?.addEventListener('click', locateUser);
  $('#nearestBtn')?.addEventListener('click', findNearest);
  $('#exportGeoJSON')?.addEventListener('click', exportGeoJSON);

  addLayers();
  const group = L.featureGroup(Array.from(markers.values()));
  map.fitBounds(group.getBounds(), { padding:[36,36] });
})();
