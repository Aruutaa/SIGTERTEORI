(function(){
  const table = document.getElementById('dataRows');
  if(!table) return;
  const LOC = window.MHSZ_LOCATIONS || [];
  const CAT = window.MHSZ_CATEGORIES || {};
  const search = document.getElementById('dataSearch');
  const category = document.getElementById('dataCategory');
  const validation = document.getElementById('dataValidation');

  function render(){
    const q = (search.value || '').toLowerCase();
    const cat = category.value;
    const val = validation.value;
    const rows = LOC.filter(x => {
      const text = [x.name,x.type,x.kelurahan,x.kecamatan,x.tags.join(' '),x.validation].join(' ').toLowerCase();
      return (!q || text.includes(q)) && (!cat || x.category===cat) && (!val || x.validation.includes(val));
    });
    table.innerHTML = rows.map(x=>{
      const c = CAT[x.category] || {label:x.category,color:'#111'};
      return `<tr>
        <td><strong>${x.name}</strong><br><small class="muted">${x.id}</small></td>
        <td><span class="badge" style="background:${hexToRgba(c.color,.12)};color:${c.color}">${c.label}</span></td>
        <td>${x.lat.toFixed(6)}, ${x.lng.toFixed(6)}</td>
        <td>${x.kelurahan}</td>
        <td>${x.recoveryIndex}</td>
        <td>${x.stressScore}</td>
        <td>${x.accessibility}</td>
        <td>${x.validation}</td>
      </tr>`;
    }).join('');
    document.getElementById('dataCount').textContent = rows.length;
  }
  [search,category,validation].forEach(el => el && el.addEventListener('input', render));
  render();

  document.getElementById('downloadCSV')?.addEventListener('click',()=>{ location.href='data/locations.csv'; });
  document.getElementById('downloadGeoJSON')?.addEventListener('click',()=>{ location.href='data/locations.geojson'; });
  function hexToRgba(hex, alpha){ const m=hex.replace('#',''); return `rgba(${parseInt(m.slice(0,2),16)},${parseInt(m.slice(2,4),16)},${parseInt(m.slice(4,6),16)},${alpha})`; }
})();
