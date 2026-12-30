/* Wills Office Virtual: masuk pakai sandi, ambil laporan dari Google Sheets lewat server kecil, lalu buka kantornya */
(()=>{
const $=s=>document.querySelector(s),ALAMAT=String(window.OFFICE_ALAMAT||''),KT='wills-office-token',KD='wills-office-data';
const baca=k=>{try{return localStorage.getItem(k)}catch(_){return null}},tulis=(k,v)=>{try{v==null?localStorage.removeItem(k):localStorage.setItem(k,v)}catch(_){}};
let token=baca(KT),data=null,buka=false,kantor=null;const dengar={putusan:[],laporan:[]};
async function minta(f,...a){const c=new AbortController(),j=setTimeout(()=>c.abort(),30000);try{const r=await fetch(ALAMAT,{method:'POST',body:JSON.stringify({f,a}),headers:{'Content-Type':'text/plain;charset=utf-8'},redirect:'follow',signal:c.signal,cache:'no-store',credentials:'omit'}),h=await r.json();if(!h||h.wills!==1)throw Error('jawaban aneh');if(h.e)throw Object.assign(Error(h.e),{kode:h.k});return h.v}finally{clearTimeout(j)}}
const kunciP='office-wills-putusan';
function pakai(d){data=d;tulis(KD,JSON.stringify(d));tulis(kunciP,JSON.stringify(d.putusan||{}));OFFICE_APP.tautan=d.tautan||''}
/* kabari kantor yang sudah terbuka kalau isi Sheet berubah */
const potret=(isi,lama)=>({docs:Object.entries(isi).map(([id,v])=>({id,data:()=>v})),docChanges:()=>Object.keys(lama).filter(id=>!(id in isi)).map(id=>({type:'removed',doc:{id}}))});
const bentukP=d=>Object.fromEntries(Object.entries(d.putusan||{}).map(([id,v])=>[id,{v}]));
const bentukL=d=>Object.fromEntries(d.data.R.filter(r=>!r.owner).map(r=>[r.k,{waktu:r.w,f:r.f.map(([a,t])=>({a,t})),p:r.p,u:r.u||[]}]));
let segarkan=async()=>{if(!token||!buka||document.hidden)return;let b;try{b=await minta('ambil',token)}catch(e){if(e.kode==='MASUK')keluar(true);return}if(JSON.stringify(b)===JSON.stringify(data))return;const l=data;pakai(b);dengar.laporan.forEach(f=>f(potret(bentukL(b),{})));dengar.putusan.forEach(f=>f(potret(bentukP(b),bentukP(l))));jawaban()};
/* jawaban pertanyaan yang sudah ditulis di Sheet */
function jawaban(){if(!kantor||!data)return;let u=0;for(const t of data.tanya||[]){const o=kantor.topik(t.topik);const x=o.isi.find(y=>y.id===t.id||(y.q===t.q&&!y.id));const j=t.j||'Udah aku catat. Jawabannya nyusul, ya.';if(!x){o.isi.push({id:t.id,q:t.q,j});u=1}else if(x.j!==j){x.id=t.id;x.j=j;u=1}}if(u)kantor.segar()}
window.OFFICE_APP={tautan:'',siap:k=>{kantor=k;for(const t of Object.values(k.T))t.isi=[];jawaban()},
 tanya:async(k,q)=>{await minta('tanya',token,k,q);setTimeout(()=>segarkan(),1500);return 'Udah aku catat. Jawabannya nyusul, ya.'}};
window.claude={use:async n=>{if(n!=='db'||!ALAMAT)throw Error('tidak ada');return{collection:c=>({onSnapshot:f=>{dengar[c].push(f);if(c==='putusan')f(potret(bentukP(data),{}));return()=>{}}}),doc:p=>{const id=p.split('/')[1];return{set:o=>kirim(id,o.v),delete:()=>kirim(id,'')}}}}};
async function kirim(id,v){try{await minta('putus',token,id,v);if(v)data.putusan[id]=v;else delete data.putusan[id];tulis(KD,JSON.stringify(data))}catch(e){if(e.kode==='MASUK')keluar(true);throw e}}
function mulai(){if(buka)return;buka=true;window.WILLS_DATA=data.data;$('#gerbang').hidden=true;$('#isiOffice').hidden=false;bukaOffice();setInterval(()=>segarkan(),300000);document.addEventListener('visibilitychange',()=>segarkan())}
function keluar(habis){const t=token;tulis(KT,null);tulis(KD,null);tulis(kunciP,null);tulis('office-wills-tanya',null);if(!habis&&t)minta('keluar',t).catch(()=>{}).finally(()=>location.reload());else location.reload()}
window.addEventListener('click',e=>{if(e.target.closest?.('#keluar'))keluar()});
const kabar=(t,salah)=>{const e=$('#kabar');e.textContent=t;e.classList.toggle('salah',!!salah)};
$('#masuk').addEventListener('submit',async e=>{e.preventDefault();const s=$('#sandi').value,b=$('#masuk button');if(!s){kabar('Isi sandinya dulu, ya.',1);$('#sandi').focus();return}
 b.disabled=true;kabar('Bentar, lagi dicek…');try{const h=await minta('masuk',s);token=h.token;tulis(KT,token);kabar('Masuk. Laporannya lagi diambil…');pakai(await minta('ambil',token));$('#sandi').value='';mulai()}
 catch(x){kabar(x.kode?x.message:'Nggak bisa nyambung. Cek internetnya, terus coba lagi, ya.',1);b.disabled=false;if(x.kode==='SALAH')$('#sandi').select()}});
/* pasang ke layar utama */
let ajak=null;const terpasang=matchMedia('(display-mode:standalone)').matches||navigator.standalone===true,ios=/iPhone|iPad|iPod/.test(navigator.userAgent)||(navigator.platform==='MacIntel'&&navigator.maxTouchPoints>1);
window.addEventListener('beforeinstallprompt',e=>{e.preventDefault();ajak=e;$('#pasang').hidden=false});
$('#pasang').addEventListener('click',async()=>{if(!ajak)return;ajak.prompt();await ajak.userChoice;ajak=null;$('#pasang').hidden=true});
if(!terpasang&&ios&&ALAMAT)$('#caraIos').hidden=false;
/* kalau ada versi baru waktu aplikasinya masih kebuka: muat ulang sendiri, langsung kalau baru dilihat lagi, atau nanti waktu ditinggal */
if('serviceWorker'in navigator){const ada=!!navigator.serviceWorker.controller,aku=document.querySelector('script[src*="/v-"]')?.getAttribute('src');let sudah=false,lihat=Date.now();const ulang=()=>{if(!sudah){sudah=true;location.reload()}};
 document.addEventListener('visibilitychange',()=>{if(!document.hidden)lihat=Date.now()});
 navigator.serviceWorker.addEventListener('controllerchange',async()=>{if(!ada||!aku)return;try{const t=await (await fetch('./',{cache:'no-store'})).text();if(!t.includes('/v-')||t.includes(aku))return}catch(_){return}
  if(Date.now()-lihat<20000||document.hidden)ulang();else document.addEventListener('visibilitychange',()=>{if(document.hidden)ulang()})});
 navigator.serviceWorker.register('sw.js').then(r=>document.addEventListener('visibilitychange',()=>{if(!document.hidden)r.update().catch(()=>{})})).catch(()=>{})}
/* tanpa server: pakai kunci HP */
async function modeKunci(){$('#masuk').hidden=true;
 if(!window.isSecureContext||!window.indexedDB||!crypto.subtle){kabar('Browser ini nggak bisa dipakai. Coba buka di Chrome atau Safari biasa, ya.',1);return}
 if(ios&&!terpasang&&!baca('wills-office-lanjut')){$('#caraIos').hidden=false;$('#lanjut').hidden=false;$('#lanjut').onclick=()=>{tulis('wills-office-lanjut','1');location.reload()};kabar('Di iPhone, pasang dulu ke layar utama, terus buka dari ikonnya.');return}
 let o;try{o=await KunciHP.ambil()}catch(_){kabar('Kunci HP-nya gagal dibuat. Jangan pakai mode penyamaran, ya.',1);return}
 const muat=async()=>{const r=await fetch('data/'+o.berkas+'.json',{cache:'no-store'});if(r.status===404)return null;if(!r.ok)throw Error('server');return KunciHP.isi(o,await r.json())};
 const siap=d=>{d.putusan=d.putusan||{};d.tanya=[];data=d;tulis(kunciP,JSON.stringify(d.putusan));const t=d.tautan||'';OFFICE_APP.lewat=k=>t+(k?'#'+k:'');OFFICE_APP.kode=o.kode;OFFICE_APP.salin=async()=>{try{await navigator.clipboard.writeText(o.kode);return true}catch(_){return false}};mulai();$('#keluar').hidden=true;segarkan=async()=>{if(document.hidden)return;try{const b=await muat();if(b&&JSON.stringify(b.data)!==JSON.stringify(data.data))location.reload()}catch(_){}}};
 const tunggu=async awal=>{try{const d=await muat();if(d){siap(d);return true}}catch(e){if(awal){kabar(navigator.onLine===false?'Internetnya lagi mati. Buka lagi nanti, ya.':'Laporannya belum bisa dibuka. Coba lagi sebentar, ya.',1)}}return false};
 kabar('Bentar, laporannya lagi diambil…');if(await tunggu(1))return;
 $('#kotakKode').hidden=false;$('#kode').textContent=o.kode;if(!$('#kabar').classList.contains('salah'))kabar('');
 $('#salin').onclick=async()=>{try{await navigator.clipboard.writeText(o.kode);$('#salin').textContent='Udah disalin'}catch(_){const r=document.createRange();r.selectNodeContents($('#kode'));getSelection().removeAllRanges();getSelection().addRange(r);kabar('Tekan lama kodenya, terus pilih Salin.')}};
 const j=setInterval(async()=>{if(!document.hidden&&await tunggu(0))clearInterval(j)},15000);document.addEventListener('visibilitychange',()=>{if(!document.hidden&&!buka)tunggu(0)})}
/* buka lagi tanpa sandi kalau masih masuk; kalau internet mati, pakai data terakhir */
(async()=>{if(!ALAMAT){modeKunci();return}
 if(!token)return;$('#masuk').hidden=true;kabar('Bentar, laporannya lagi diambil…');
 try{pakai(await minta('ambil',token));mulai()}catch(x){if(x.kode==='MASUK'){token=null;tulis(KT,null);tulis(KD,null);$('#masuk').hidden=false;kabar('Udah lama nggak dibuka. Masuk lagi, ya.');return}
  const l=baca(KD);if(l){try{pakai(JSON.parse(l));mulai();return}catch(_){}}$('#masuk').hidden=false;kabar('Nggak bisa nyambung. Cek internetnya, terus coba lagi, ya.',1)}})();
})();
