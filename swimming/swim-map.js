/* Swim map: reads Andrej's published Google Sheet (CSV), falls back to a saved copy. No API keys. */
(function(){
  var SHEET='https://docs.google.com/spreadsheets/d/e/2PACX-1vQB7vY6xEFq5mjiSUXvjWCnsZCzokSm1TwtCSZTpafc3SRoC-ZBwn0OU2lca6k1enO410um8uyFci9D/pub?output=csv';
  var BASE=(document.currentScript&&document.currentScript.src||'').replace(/swim-map\.js.*$/,'');
  var FALLBACK=BASE+'data.json';
  var el=document.getElementById('swim-map'); if(!el||!window.L) return;
  var map=L.map(el,{worldCopyJump:true,minZoom:2,zoomControl:true}).setView([30,10],2);
  L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png',{maxZoom:18,attribution:'&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'}).addTo(map);
  var wrap=el.parentNode, status=document.createElement('div'); status.className='swim-status'; status.textContent='Loading swims\u2026'; wrap.appendChild(status);
  var WAVE='<svg viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="2" stroke-linecap="round"><path d="M2 9c2.5-2.5 4.5-2.5 7 0s4.5 2.5 7 0 4.5-2.5 6 0"/><path d="M2 15c2.5-2.5 4.5-2.5 7 0s4.5 2.5 7 0 4.5-2.5 6 0"/></svg>';
  var cluster=L.markerClusterGroup({showCoverageOnHover:false,maxClusterRadius:38}); map.addLayer(cluster); window.swimMap=map; window.swimCluster=cluster;
  var all=[], q='';
  function esc(s){return String(s==null?'':s).replace(/[&<>"']/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]})}
  function photo(u){
    u=(u||'').trim(); if(!u) return null;
    if(/^https:\/\/[a-z0-9-]+\.googleusercontent\.com\//i.test(u)||/^https:\/\/photos\.fife\.usercontent\.google\.com\//i.test(u)){
      var small=u.replace(/=[^=\/]*$/,'=w640'); return {img:small,orig:u};
    }
    return {link:u};
  }
  function popup(r){
    var g=photo(r.gphoto), h='';
    var local=r.photo?BASE+'photos/'+r.photo:null;
    var img=local||(g&&g.img)||null;
    var orig=local?((g&&g.img)||''):(g?(g.orig||''):'');
    if(img) h+='<img class="sp-photo" src="'+esc(img)+'" alt="'+esc(r.name)+'" loading="lazy" referrerpolicy="no-referrer"'+(orig?' data-orig="'+esc(orig)+'"':'')+' onerror="if(this.dataset.orig&&this.src!==this.dataset.orig){this.src=this.dataset.orig}else{var d=document.createElement(\'div\');d.className=\'sp-nophoto\';d.textContent=\'Photo not available\';this.replaceWith(d)}">';
    h+='<div class="sp-body"><h3>'+esc(r.name)+'</h3><p class="sp-date">'+esc(r.date)+'</p>';
    if(!local&&g&&g.link) h+='<br><a class="sp-link" target="_blank" rel="noopener" href="'+esc(g.link)+'">See the photo &rarr;</a>';
    return h+'</div>';
  }
  function parse(rows){
    return rows.map(function(x){
      var lat=parseFloat(x.Latitude),lng=parseFloat(x.Longitude);
      if(isNaN(lat)||isNaN(lng)) return null;
      return {name:(x.Location||'').replace(/,\s*$/,''),date:x.Date||'',lat:lat,lng:lng,photo:(x['Photo']||'').trim(),gphoto:x['Google Photo link']||''};
    }).filter(Boolean);
  }
  function draw(fit){
    cluster.clearLayers(); var pts=[], n=0;
    all.forEach(function(r){
      if(q&&r.name.toLowerCase().indexOf(q)<0) return;
      var m=L.marker([r.lat,r.lng],{icon:L.divIcon({className:'',html:'<div class="pin"><i>'+WAVE+'</i></div>',iconSize:[34,34],iconAnchor:[17,17],popupAnchor:[0,-16]}),title:r.name,keyboard:true});
      m.bindPopup(popup(r),{autoPanPadding:L.point(10,70)}); cluster.addLayer(m); pts.push([r.lat,r.lng]); n++;
    });
    if(fit&&pts.length) map.fitBounds(L.latLngBounds(pts).pad(0.15),{maxZoom:6});
    return pts;
  }
  function stats(){
    var s=document.getElementById('swim-stats'); if(!s||!all.length) return;
    var N=all.reduce(function(a,b){return b.lat>a.lat?b:a}), S=all.reduce(function(a,b){return b.lat<a.lat?b:a});
    function lat(v){return Math.abs(Math.round(v))+'\u00b0'+(v>=0?'N':'S')}
    s.innerHTML='<div><b>'+all.length+'</b><span>places swum</span></div><div><b>'+lat(N.lat)+'</b><span>furthest north, '+esc(N.name.split(',')[0])+'</span></div><div><b>'+lat(S.lat)+'</b><span>furthest south, '+esc(S.name.split(',')[0])+'</span></div>';
  }
  function controls(){
    var c=document.createElement('div'); c.className='swim-ctl';
    c.innerHTML='<input type="search" placeholder="Find a place" aria-label="Find a place">';
    wrap.appendChild(c); L.DomEvent.disableClickPropagation(c);
    var inp=c.querySelector('input');
    inp.addEventListener('input',function(){q=inp.value.trim().toLowerCase();var p=draw(false);if(q&&p.length)map.fitBounds(L.latLngBounds(p).pad(0.4),{maxZoom:9})});
  }
  function done(rows){ all=parse(rows); status.remove(); controls(); draw(true); stats(); if(window.parent!==window){} }
  function fallback(){ fetch(FALLBACK).then(function(r){return r.json()}).then(function(j){done(j)}).catch(function(){status.textContent='The map data could not be loaded. Please try again later.'}); }
  Papa.parse(SHEET,{download:true,header:true,skipEmptyLines:true,complete:function(res){ if(res.data&&res.data.length>5) done(res.data); else fallback(); },error:fallback});
})();
