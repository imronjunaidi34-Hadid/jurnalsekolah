/* Ikon menu elegan + pilihan warna aplikasi */
(function(){
"use strict";
var KUNCI="esmo-warna";
/* id: [nama, utama, lembut, latar, latar2, garis, utamaGelap, lembutGelap, latarGelap, kartuGelap, kartu2Gelap, garisGelap] */
var W={
 zamrud:["Zamrud","#0e6b58","#d6efe7","#eaf2ef","#f3f8f6","#d5e3de","#3cc2a1","#1b4a3e","#0c1a17","#12261f","#173028","#25423a"],
 safir:["Safir","#1f4e99","#dbe7fa","#eef2f8","#f4f7fc","#d6dfec","#7fabf0","#213a63","#0c121d","#131c2c","#1a263a","#2a3850"],
 anggur:["Anggur","#6a3d9a","#eadcf6","#f3eff7","#f8f5fb","#e0d8e9","#bc93e8","#402a5c","#140f1a","#1e1727","#281f34","#3a2e49"],
 marun:["Marun","#8c2f43","#f6dbe1","#f7eff0","#fbf5f6","#eadadd","#ee8a9e","#5a2531","#1a0e11","#271619","#331d22","#492b31"],
 tembaga:["Tembaga","#8a5316","#f5e4cc","#f5f1ea","#faf7f2","#e6ddce","#e8ae65","#553919","#17120b","#221b11","#2d2418","#433624"],
 grafit:["Grafit","#34495e","#dde4eb","#eff1f4","#f6f7f9","#dbe0e6","#a3bbd3","#2e4053","#101316","#191e23","#21282f","#323b45"]
};
function vars(c,o){return "--primary:"+c[o[0]]+";--primary-soft:"+c[o[1]]+";--bg:"+c[o[2]]+";--surface-2:"+c[o[3]]+";--line:"+c[o[4]]+";";}
var css="";
Object.keys(W).forEach(function(id){
  var c=W[id],s='html:root[data-warna="'+id+'"]';
  var gelap=vars(c,[6,7,8,10,11])+"--surface:"+c[9]+";--primary-ink:#0b1014;";
  css+=s+"{"+vars(c,[1,2,3,4,5])+"}"+
    "@media(prefers-color-scheme:dark){"+s+':not([data-theme="light"]){'+gelap+"}}"+
    s+'[data-theme="dark"]{'+gelap+"}"+
    s+" .live{--lv-bg:"+c[8]+";--lv-bg2:"+c[10]+";--lv-line:"+c[11]+";--lv-acc:"+c[6]+"}";
});
css+="#menu a svg{width:34px;height:34px;padding:7px;box-sizing:border-box;border-radius:11px;color:#fff;stroke-width:1.9;"+
 "background:linear-gradient(145deg,var(--a),var(--b));box-shadow:inset 0 1px 0 rgba(255,255,255,.35),0 3px 8px -2px var(--b);transition:transform .2s}"+
 "#menu a:hover svg{transform:scale(1.08)}#menu a[aria-current=page] svg{color:#fff;box-shadow:0 0 0 2px var(--surface),0 0 0 4px var(--b)}"+
 "@media(max-width:860px){#menu a svg{width:38px;height:38px;padding:8px}}"+
 ".warna{display:grid;grid-template-columns:repeat(auto-fill,minmax(96px,1fr));gap:10px}"+
 ".warna button{display:flex;flex-direction:column;align-items:center;gap:8px;padding:12px 6px;border-radius:14px;border:2px solid var(--line);background:var(--surface);color:var(--ink);font-weight:500;cursor:pointer}"+
 ".warna button i{width:40px;height:40px;border-radius:50%;box-shadow:inset 0 2px 0 rgba(255,255,255,.3)}"+
 ".warna button[aria-pressed=true]{border-color:var(--primary);background:var(--primary-soft)}";
/* menu samping tersembunyi di HP, muncul saat tombol ditekan */
css+="#tmBtn,#tmTirai{display:none}"+
"@media(max-width:860px){"+
"html body{font-size:15px}"+
"html body .burger,html body #scrim{display:none}"+
"html body #tmBtn{display:grid;place-items:center;flex:none;width:40px;height:40px;margin-right:6px;border:0;border-radius:12px;background:var(--primary);color:var(--primary-ink);font-size:21px;cursor:pointer}"+
"html body.locked #tmBtn{display:none}"+
"html body .side{position:fixed;top:0;bottom:0;left:0;width:min(260px,80vw);margin:0;z-index:60;display:flex;flex-direction:column;overflow-y:auto;background:var(--surface);border-radius:0 16px 16px 0;box-shadow:var(--el3);padding:calc(env(safe-area-inset-top,0px) + 12px) 10px calc(env(safe-area-inset-bottom,0px) + 10px);transform:translateX(-105%);visibility:hidden;transition:transform .25s,visibility 0s .25s}"+
"html body.tm-buka .side{transform:none;visibility:visible;transition:transform .25s}"+
"html body.tm-buka{overflow:hidden}"+
"html body.tm-buka #tmTirai{display:block;position:fixed;inset:0;z-index:59;background:rgba(0,0,0,.45)}"+
"html body #menu{flex-direction:column;gap:2px;padding:0;overflow:visible;flex:none}"+
"html body #menu a{flex:none;width:100%;min-height:42px;padding:6px 10px;gap:12px;font-size:14px;border-radius:12px;background:transparent}"+
"html body #menu a[aria-current=page]{background:var(--primary-soft)}"+
"html body #menu a svg{width:30px;height:30px;padding:6px;border-radius:9px}"+
"html body .btn{min-height:38px;padding:6px 14px;font-size:13.5px}"+
"html body .btn.sm{min-height:32px;padding:4px 10px;font-size:12.5px}"+
"html body .tabs button{min-height:34px;padding:5px 12px;font-size:13.5px}"+
"}";
var st=document.createElement("style");st.textContent=css;document.head.appendChild(st);

/* [warna muda, warna tua, gambar ikon] */
var IKON={
 beranda:["#2fbf9b","#0e6b58",'<path d="M3 11 12 3l9 8M5 10v10h5v-6h4v6h5V10"/>'],
 presensi:["#4f9cf0","#1f4e99",'<circle cx="9" cy="8" r="4"/><path d="M2 21c0-4 3-6 7-6s7 2 7 6M16 11l2 2 4-4"/>'],
 absen:["#38bdd1","#0b7285",'<circle cx="9" cy="8" r="3.5"/><path d="M2.5 20c0-3.5 3-5.5 6.5-5.5s6.5 2 6.5 5.5M16 5a3 3 0 0 1 0 6M18 15c2.5.5 3.5 2.5 3.5 5"/>'],
 nilai:["#9b7bea","#5b3aa8",'<path d="M5 3h9v18H5zM9 8h2M19 5l2 2v11l-2 3-2-3V7z"/>'],
 ujian:["#f08a5d","#b4491f",'<rect x="5" y="4" width="14" height="17" rx="2"/><path d="M9 3h6v4H9zM9 12h6M9 16h4"/>'],
 soal:["#e9b23f","#96640c",'<ellipse cx="12" cy="6" rx="8" ry="3"/><path d="M4 6v12c0 1.700 3.600 3 8 3s8-1.300 8-3V6M4 12c0 1.700 3.600 3 8 3s8-1.300 8-3"/>'],
 karya:["#ec6fa9","#a8336c",'<path d="M12 3a9 9 0 1 0 0 18c2 0 2-1.500 1.500-2.500S14 16 16 16h2c2 0 3-1.500 3-4 0-5-4-9-9-9zM7.500 11h.01M10 7.500h.01M15 7.500h.01"/>'],
 jadwal:["#ef6f6c","#a92f2c",'<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M3 10h18M8 3v4M16 3v4M8 15h3"/>'],
 sarpras:["#a9876a","#6b4a2f",'<path d="M21 8 12 3 3 8v8l9 5 9-5zM3 8l9 5 9-5M12 13v8"/>'],
 izin:["#5fc47a","#22763c",'<path d="M21 3 3 11l7 3 3 7zM10 14l5-5"/>'],
 izinsemua:["#6c8cf5","#2f47a8",'<path d="M3 13l3-8h12l3 8v6H3zM3 13h5l1.500 3h5l1.500-3h5"/>'],
 admin:["#7f97ad","#3d5368",'<path d="M3 6h6l2 3h10v11H3zM8 15h8"/>'],
 tugas:["#c77ddb","#7c3593",'<rect x="3" y="7" width="18" height="13" rx="2"/><path d="M9 7V4h6v3M3 13h18"/>'],
 ekstra:["#f5a524","#a85d00",'<path d="M8 4h8v6a4 4 0 0 1-8 0zM8 6H4c0 3 1.500 5 4 5M16 6h4c0 3-1.500 5-4 5M12 14v4M8 21h8"/>'],
 materi:["#45b8ac","#1b6f68",'<path d="M4 4h6a2 2 0 0 1 2 2 2 2 0 0 1 2-2h6v15h-6l-2 2-2-2H4zM12 6v15"/>'],
 rapor:["#d9a441","#7d5410",'<circle cx="12" cy="9" r="6"/><path d="m8.500 14-1.500 7 5-3 5 3-1.500-7M10 9l1.500 1.500L14.500 8"/>'],
 guru:["#5d6fd3","#2b3579",'<path d="M12 3 4 6v6c0 5 3.500 7.500 8 9 4.500-1.500 8-4 8-9V6zM9 12l2 2 4-4"/>']
};
var menu=document.getElementById("menu"),view=document.getElementById("view");
function ikon(){
  [].forEach.call(menu.querySelectorAll("a"),function(a){
    var h=a.getAttribute("href")||"",k=h.charAt(0)==="#"?h.slice(1):"rapor",d=IKON[k],s=a.querySelector("svg");
    if(!d||!s)return;
    s.style.setProperty("--a",d[0]);s.style.setProperty("--b",d[1]);s.innerHTML=d[2];
  });
}
function baca(){try{return localStorage.getItem(KUNCI);}catch(e){return null;}}
var pilih=W[baca()]?baca():"zamrud";
function pakai(id){
  pilih=id;document.documentElement.setAttribute("data-warna",id);
  var m=document.querySelector('meta[name="theme-color"]');if(m)m.content=W[id][1];
  try{localStorage.setItem(KUNCI,id);}catch(e){}
}
function panel(){
  var h=view.querySelector(".head"),j=h&&h.querySelector("h1");
  if(!j||j.textContent!=="Pengaturan"||view.querySelector("#warnaBox"))return;
  var box=document.createElement("section");box.className="card";box.id="warnaBox";
  box.innerHTML='<h2>Warna aplikasi</h2><p class="sub">Berlaku di perangkat ini.</p><div class="warna">'+Object.keys(W).map(function(id){
    return '<button type="button" data-w="'+id+'" aria-pressed="'+(id===pilih)+'"><i style="background:linear-gradient(145deg,'+W[id][6]+','+W[id][1]+')"></i>'+W[id][0]+'</button>';
  }).join("")+'</div>';
  box.addEventListener("click",function(e){
    var b=e.target.closest("[data-w]");if(!b)return;
    pakai(b.getAttribute("data-w"));
    [].forEach.call(box.querySelectorAll("[data-w]"),function(x){x.setAttribute("aria-pressed",String(x===b));});
  });
  h.after(box);
}
var tbl=document.createElement("button"),tirai=document.createElement("div");
tbl.id="tmBtn";tbl.type="button";tbl.textContent="\u2630";tbl.setAttribute("aria-label","Buka menu");tirai.id="tmTirai";
var atas=document.querySelector(".topbar")||document.querySelector(".app");
atas.insertBefore(tbl,atas.firstChild);document.body.appendChild(tirai);
function laci(b){document.body.classList.toggle("tm-buka",b);}
tbl.onclick=function(){laci(true);};tirai.onclick=function(){laci(false);};
menu.addEventListener("click",function(){laci(false);},true);
window.addEventListener("hashchange",function(){laci(false);});
pakai(pilih);
new MutationObserver(ikon).observe(menu,{childList:true});
new MutationObserver(panel).observe(view,{childList:true});
ikon();panel();
})();
