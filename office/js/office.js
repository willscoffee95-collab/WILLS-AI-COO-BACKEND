/* Office virtual Wills: panel laporan, keputusan, tanya, musik, dan sambungan ke kantor 3D */
window.bukaOffice=()=>{
const $=s=>document.querySelector(s),esc=s=>String(s).replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';');
const D=window.WILLS_DATA,awal=D.awal;

/* Isi tiap ruangan ada di js/data.js. Bentuknya bisa dilihat di js/data.contoh.js */
const R=[...D.R],urut=D.urut,MAIN=D.main||['Pemain 1','Pemain 2'];
/* ruang santai: nggak ada laporannya */
R.splice(-1,0,{k:'ps',n:'Ruang PS',santai:1,f:[]});R.unshift({k:'rapat',n:'Ruang meeting',santai:1,f:[]});

/* Simpan pilihan di perangkat ini saja */
let P={};try{P=JSON.parse(localStorage.getItem('office-wills-putusan')||'{}')}catch(_){}
const simpan=()=>{try{localStorage.setItem('office-wills-putusan',JSON.stringify(P))}catch(_){}};
const sisa=()=>R.reduce((n,r)=>n+nunggu(r),0),ambil=k=>R.find(r=>r.k===k);
let kini='kepala',jauh=true;

const POSE={kepala:'lambai',uang:'jempol',gudang:'kepalan',jual:'tunjuk',tim:'salam',hr:'hati',sistem:'silang',pasar:'peace'};
const diam=matchMedia('(prefers-reduced-motion:reduce)');
let K3=null;const nunggu=r=>(r.p||[]).filter(p=>!P[p.id]).length,judul=r=>r.nm?r.nm+', '+r.n:r.n;
function lencana(){$('#ruangan').innerHTML=[R.at(-1),...R.slice(0,-1)].map(r=>{const n=r.owner?sisa():nunggu(r);return `<button data-r="${r.k}" aria-pressed="${r.k===kini&&(r.santai?!jauh:buka())}"><span>${r.n}${n?`<b>${n}</b>`:''}</span></button>`}).join('');K3?.segarkan()}
const atap=$('#atas'),luas=matchMedia('(min-width:1020px)'),buka=()=>luas.matches?!jauh:atap.classList.contains('buka');
let tPesan;const pesan=(t,ms=2600)=>{const e=$('#pesan');e.textContent=t;e.classList.remove('pergi');clearTimeout(tPesan);tPesan=setTimeout(()=>e.classList.add('pergi'),ms)};
const senang=(k,t)=>K3?.senang(k,t);

/* Musik: lagu asli yang diputar melingkar tanpa jeda */
const MU={ctx:null,sumber:null,gain:null,mulai:0,nyala:false,putaran:5839448/44100,bpm:116};
const vol=()=>{const v=$('#volume').value/100;return v*v*1.1};
async function musik(){const b=$('#musik');if(MU.nyala){MU.nyala=false;MU.gain.gain.setTargetAtTime(0,MU.ctx.currentTime,.15);setTimeout(()=>{if(!MU.nyala)MU.ctx.suspend()},700);pesan('Musik dimatiin')}
 else{try{if(!MU.ctx){const C=window.AudioContext||window.webkitAudioContext;try{MU.ctx=new C({sampleRate:32000})}catch(_){MU.ctx=new C()}MU.ctx.resume();b.disabled=true;pesan('Musiknya lagi dimuat…',9000);const d=await (await fetch('musik-jazz.mp3')).arrayBuffer(),a=await MU.ctx.decodeAudioData(d);MU.gain=MU.ctx.createGain();MU.gain.gain.value=0;MU.gain.connect(MU.ctx.destination);const s=MU.sumber=MU.ctx.createBufferSource();s.buffer=a;s.loop=true;s.loopStart=.8;s.loopEnd=.8+MU.putaran;s.connect(MU.gain);MU.mulai=MU.ctx.currentTime+.05;s.start(MU.mulai)}
  await MU.ctx.resume();MU.nyala=true;MU.gain.gain.setTargetAtTime(vol(),MU.ctx.currentTime,.3);pesan('Musik nyala')}catch(e){MU.ctx=null;b.disabled=false;pesan('Musiknya gagal dimuat. Coba lagi, ya.');return}}
 b.disabled=false;b.setAttribute('aria-pressed',MU.nyala);$('#suara').hidden=!MU.nyala}
$('#musik').addEventListener('click',musik);
$('#volume').addEventListener('input',()=>{try{localStorage.setItem('office-wills-volume',$('#volume').value)}catch(_){}if(MU.nyala)MU.gain.gain.setTargetAtTime(vol(),MU.ctx.currentTime,.05)});
try{const v=localStorage.getItem('office-wills-volume');if(v)$('#volume').value=v}catch(_){}
if(matchMedia('(hover:none)').matches)$('#volume').value=78;
document.addEventListener('visibilitychange',()=>{if(MU.ctx&&MU.nyala)document.hidden?MU.ctx.suspend():MU.ctx.resume()});

/* Kantor 3D */
async function bukaKantor(){const gagal=()=>{$('#muatTeks').textContent='Kantor 3D-nya nggak bisa tampil di perangkat ini. Pilih ruangannya lewat tombol di bawah, ya.'};
 try{if(!window.THREE||!window.Kantor)return gagal();K3=await Kantor($('#kantor'),$('#label'),{nunggu:k=>k==='kamu'?sisa():nunggu(ambil(k)),judul:k=>ambil(k).n,nama:k=>ambil(k)?.nm||'',kosong:k=>!!ambil(k)?.kosong,moka:k=>/^girl[12]$/.test(ambil(k)?.m)?ambil(k).m:'merah',owner:D.owner,main:MAIN,pilih:(k,orang)=>{if(RP.s&&orang)return klikOrang(orang);pilih(k,1);senang(k)},rapat:mulaiRapat,usulan:usulNya,musik:()=>MU.nyala,sekarang:()=>window._jam||new Date(),ketukan:()=>MU.nyala?(MU.ctx.currentTime-MU.mulai-.043)*MU.bpm/60:null});
  aturSela();new ResizeObserver(aturSela).observe(atap);luas.addEventListener('change',()=>{aturSela();lencana()});if(!jauh)K3.arahkan(kini);$('#muat').classList.add('lepas');window._k3=K3;
  pesan(matchMedia('(hover:none)').matches?'Geser buat keliling, cubit buat zoom, ketuk ruangannya buat baca laporan':'Klik ruangannya buat baca laporan, geser buat muter kantor',6500)}catch(e){console.error(e);K3=null;gagal()}}
/* bagian layar yang ketutup tombol dan laporan, supaya kantornya selalu pas di sisanya */
function aturSela(){if(!K3)return;const H=atap.clientHeight,W=atap.clientWidth,b=buka()&&!luas.matches,miring=!luas.matches&&matchMedia('(orientation:landscape) and (max-height:560px)').matches;const mt=RP.s&&kini==='rapat'&&!jauh&&!b;K3.sisa({atas:miring?8:mt?(luas.matches?150:W<520?212:170):54,bawah:b&&!miring?H*.54:luas.matches?$('#ruangan').offsetHeight+4:52,kanan:b&&miring?Math.min(400,W*.52):0})}
const laporan=y=>{atap.classList.toggle('buka',y);if(!y)atap.classList.remove('lebar');aturSela();lencana();kartu()};
const usulNya=k=>usulBaru(ambil(k)||{});
const lihatSemua=()=>{jauh=true;laporan(false);K3?.arahkan('')};
$('#semuaR').addEventListener('click',lihatSemua);$('#info').addEventListener('click',()=>document.querySelector('.hari').scrollIntoView({behavior:lembut(),block:'start'}));$('#besar').addEventListener('click',()=>K3?.zum(1.25));$('#kecil').addEventListener('click',()=>K3?.zum(.8));
const zona=()=>({420:'WIB',480:'WITA',540:'WIT'})[-new Date().getTimezoneOffset()]||'';
const jamTampil=()=>{const d=window._jam||new Date(),e=$('#jam'),t=String(d.getHours()).padStart(2,'0')+'.'+String(d.getMinutes()).padStart(2,'0');if(e.dataset.t!==t){e.dataset.t=t;e.innerHTML=t+(zona()?` <small>${zona()}</small>`:'')}};jamTampil();setInterval(jamTampil,1000);

const gedung=()=>lencana();
const lewat=window.OFFICE_APP?.lewat;
const usul=r=>r.u||[],usulan=()=>R.flatMap(r=>usul(r).map(p=>[r,p])),usulBaru=r=>usul(r).filter(p=>!P[p.id]).length;
const putus=(r,p,asal)=>{const v=P[p.id],id=esc(p.id),k='p|'+r.k+'|'+p.id,u=T[k],tt=`<button data-t="${esc(k)}" aria-expanded="${!!u?.buka}">${u?.buka?'Tutup tanya':u?.isi.length?'Lihat jawaban':v?'Tanya':'Tanya dulu'}</button>`;return `<div class="putus${v?' sudah':''}">${asal?`<small style="margin:0 0 3px">${esc(judul(r))}</small>`:''}<p>${esc(p.t)}</p><small>${esc(p.h||'')}</small>${p.e?`<small class="hasil">Harapannya: ${esc(p.e)}</small>`:''}<div>${lewat?`${v?`<strong>${v==='ya'?'Disetujui':'Ditunda'}</strong>`:''}<a class="ya" href="${esc(lewat(r.k))}" target="_blank" rel="noopener">${v?'Buka di Claude':'Jawab di Claude'}</a>`:v?`<strong>${v==='ya'?'Disetujui':'Ditunda'}</strong><button data-p="${id}" data-v="">Ubah</button>${tt}`:`<button class="ya" data-p="${id}" data-v="ya">Setuju</button>${tt}<button data-p="${id}" data-v="tunda">Tunda</button>`}</div>${u?.buka?kotak(k,r,['Kalau ditunda, risikonya apa?','Kalau aku setuju, langkahnya apa?','Datanya dari mana?']):''}</div>`};

/* Tanya dulu: tiap laporan dan tiap keputusan punya obrolannya sendiri. T[kunci]={buka,isi:[{q,j}],draf,sibuk} */
const T={};try{for(const [k,v] of Object.entries(JSON.parse(localStorage.getItem('office-wills-tanya')||'{}')))if(Array.isArray(v))T[k]={isi:v.filter(x=>x&&typeof x.q==='string'&&typeof x.j==='string'),draf:''}}catch(_){}
const topik=k=>T[k]||(T[k]={isi:[],draf:''});
const simpanT=()=>{try{localStorage.setItem('office-wills-tanya',JSON.stringify(Object.fromEntries(Object.entries(T).filter(([,v])=>v.isi.length&&!v.sibuk).slice(-40).map(([k,v])=>[k,v.isi.filter(x=>!x.gagal).slice(-6).map(({q,j})=>({q,j}))]))))}catch(_){}};
const kf=(r,x)=>'f|'+r.k+'|'+x[0]+'|'+(r.w||'');
function kotak(k,r,saran,label){const u=topik(k),id='i'+[...k].reduce((a,c)=>(a*31+c.charCodeAt(0))>>>0,7).toString(36),siapa=r.nm||r.n,sudah=u.isi.map(x=>x.q);saran=saran.filter(x=>!sudah.includes(x));
 return `<div class="tanya" data-k="${esc(k)}">${u.isi.length?`<ul class="obrolan">${u.isi.map((x,i)=>`<li><b>${esc(x.q)}</b><p${i===u.isi.length-1?` class="alir" aria-live="polite" aria-busy="${!!u.sibuk}"`:''}>${esc(x.j||(r.kosong?'Lagi dicek…':siapa+' lagi cek catatan…'))}</p></li>`).join('')}</ul>`:''}<label for="${id}">${label||(r.kosong?(u.isi.length?'Tanya lagi':'Tanya soal ini'):u.isi.length?'Tanya lagi ke '+siapa:'Tanya '+siapa)}</label><form><input id="${id}" autocomplete="off" maxlength="300" placeholder="Tulis pertanyaan" value="${esc(u.draf||'')}"><button ${u.sibuk?'disabled':''}>${u.sibuk?'Menjawab':'Tanya'}</button></form>${window.OFFICE_APP?.tautan?`<p class="langsung">Jawabannya nyusul di laporan berikutnya. <a href="${esc(OFFICE_APP.tautan)}" target="_blank" rel="noopener">Tanya langsung di Claude</a></p>`:''}${u.sibuk||!saran.length?'':`<div class="saran">${saran.map(x=>`<button data-s="${esc(x)}">${esc(x)}</button>`).join('')}</div>`}</div>`}
const semua=()=>{const a=R.flatMap(r=>(r.p||[]).map(p=>[r,p])),n=p=>{const i=urut.indexOf(p.id);return i<0?-1:i};return a.sort((x,y)=>n(x[1])-n(y[1]))};
const maks=Math.max(1,...R.flatMap(x=>(x.b||[]).map(y=>y[1])));document.querySelectorAll('[data-isi]').forEach(e=>{const v=D.isi?.[e.dataset.isi];if(v)e.textContent=v});
const bukaU=new Set();document.addEventListener('toggle',e=>{const k=e.target.dataset?.u;if(k)e.target.open?bukaU.add(k):bukaU.delete(k)},true);
const GAGANG='<div class="gagang"><button class="tarik" data-tarik aria-label="Perbesar atau perkecil laporan"></button><button data-tutup aria-label="Tutup"><svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18"/></svg></button></div>';

/* ---------- Meeting: semua duduk, terus bahas laporan satu-satu ----------
   RP.s: 0 kosong, 1 lagi pada jalan, 2 meeting jalan. RP.q: langkah berikutnya, RP.sisa: sisa waktunya (md) */
const RP={s:0,a:[],o:null,q:[],sisa:0,jeda:false,baris:[],akhir:0};
const OWNR=['owner1','owner2'],ruangO=k=>k==='owner1'?'kepala':k==='owner2'?'tim':k,namaO=k=>k==='owner1'?D.owner[0]:k==='owner2'?D.owner[1]:k==='ps1'?MAIN[0]:k==='ps2'?MAIN[1]:ambil(k).nm||ambil(k).n;
const kepalaO=o=>{const r=ambil(o.r);return OWNR.includes(o.k)?namaO(o.k)+', laporan '+r.n:o.r==='ps'?namaO(o.k):judul(r)};
const LAMA=t=>Math.max(4200,Math.min(12000,1700+t.length*60)),JAWABNYA={ya:'Disetujui',tunda:'Ditunda'};
function daftarBahas(){const a=[];for(const k of ['uang','gudang','jual','hr','sistem','pasar','owner1','owner2']){const r=ambil(ruangO(k));if(!r)continue;(r.p||[]).forEach(p=>a.push({k,r:r.k,p,j:'Keputusan',t:p.t,l:p.h?[['Detailnya gimana?',p.h]]:[]}));usul(r).forEach((p,n)=>a.push({k,r:r.k,p,n,j:'Usulan',t:p.t,l:[p.h&&['Alasannya apa?',p.h],p.e&&['Harapannya gimana?',p.e]].filter(Boolean)}));r.f.forEach((x,n)=>a.push({k,r:r.k,n,j:'Laporan',t:x[0],i:x[1],l:[],otomatis:k==='sistem'||k==='owner1'}))}
 /* urutannya: laporan singkat dari owner, keputusan yang paling mepet, usulan gantian, terus sistem */
 const nilai=o=>o.j==='Keputusan'?100+(urut.indexOf(o.p.id)+99)%99:o.j==='Usulan'?200+o.n:o.k==='owner1'?o.n:300+o.n;return a.sort((x,y)=>nilai(x)-nilai(y))}
function mulaiRapat(){RP.s=2;RP.a=daftarBahas();RP.o=null;RP.jeda=false;const n=RP.a.filter(o=>o.j==='Keputusan'&&!P[o.p.id]).length,u=RP.a.filter(o=>o.j==='Usulan'&&!P[o.p.id]).length,w=namaO('owner1');
 const buka1=()=>{RP.baris=[[w,"Assalamu'alaikum wr. wb."]];K3.rapat.omong('owner1',"Assalamu'alaikum wr. wb.");K3.rapat.tv({atas:'Meeting tim',teks:new Date().toLocaleDateString('id-ID',{weekday:'long',day:'numeric',month:'long',year:'numeric'})});kartu()},
  jawab=()=>{RP.baris.push(['Semua',"Wa'alaikumussalam wr. wb."]);K3.rapat.diam();K3.rapat.sahut([['owner2',"Wa'alaikumussalam",'omong'],['gudang',"Wa'alaikumussalam",'omong'],['hr',"Wa'alaikumussalam",'omong'],...['uang','jual','pasar','sistem','ps1','ps2'].map(k=>[k,'','omong'])]);kartu()},
  mulai=()=>{const t='Bismillah, kita mulai. '+(n+u?'Hari ini ada '+[n&&n+' keputusan',u&&u+' usulan'].filter(Boolean).join(' sama ')+' yang dibahas.':'Hari ini tinggal dengerin laporan.');RP.baris=[[w,t]];K3.rapat.omong('owner1','Kita mulai, ya');K3.rapat.tv({atas:'Meeting tim',teks:[n&&n+' keputusan',u&&u+' usulan'].filter(Boolean).join(', ')||'Laporan tim'});kartu()};
 RP.q=[{d:2300,f:buka1},{d:2500,f:jawab},{d:4800,f:mulai}];RP.sisa=0;if(kini==='rapat')segar()}
const isiTv=(o,t)=>K3.rapat.tv({atas:kepalaO(o),kanan:o.j,teks:t});
function bahas(o){RP.o=o;o.sudah=1;const nm=namaO(o.k),label=o.j==='Usulan'?'Usulan '+(o.n+1):o.j,awalT=o.i?o.t+': '+o.i:o.t;let giliran=OWNR.filter(k=>k!==o.k);RP.q=[];
 RP.baris=o.i?[['',o.i]]:[];K3.rapat.omong(o.k,label,2.4);isiTv(o,o.i&&o.i.length<70?awalT:o.t);RP.sisa=LAMA(awalT);
 o.l.forEach(([q,j],i)=>{const w=giliran[(i+(o.n||0))%giliran.length];RP.q.push({d:2100,f:()=>{RP.baris=[[namaO(w),q]];K3.rapat.omong(w,q);kartu()}},{d:LAMA(j),f:()=>{RP.baris=[[namaO(w),q],[nm,j]];K3.rapat.omong(o.k,label,1.2);isiTv(o,j.length<96?j:o.t);kartu()}})});
 RP.q.push({d:1700,f:()=>{const l=['uang','gudang','jual','hr','sistem','pasar','ps1','ps2'].filter(k=>k!==o.k),x=l[Math.random()*l.length|0],y=giliran[Math.random()*giliran.length|0];K3.rapat.diam();K3.rapat.sahut([[x,['Oke, dicatat','Siap','Noted'][Math.random()*3|0],'catat'],[y,o.p&&!P[o.p.id]?'Aku catat dulu':'Oke, lanjut']])}});
 kartu();if(kini==='rapat'&&(luas.matches||buka()))segar()}
function berikut(){const o=RP.a.find(x=>!x.sudah&&(x.p?!P[x.p.id]:x.otomatis));if(o)return bahas(o);
 RP.o=null;RP.q=[];RP.sisa=1e9;const w=namaO('owner1');RP.baris=[[w,'Itu semua bahasannya. Masih ada yang mau ditanya? Klik aja orangnya.']];K3.rapat.omong('owner1','Ada yang mau ditanya?');K3.rapat.tv({atas:'Meeting tim',teks:'Semua udah dibahas'});kartu();if(kini==='rapat')segar()}
/* klik orangnya: langsung bahas punya dia, klik lagi buat bahasan berikutnya */
function klikOrang(k){if(RP.s<2){pesan('Bentar, masih pada jalan ke ruang meeting');return}if(kini!=='rapat'||jauh)pilih('rapat');RP.jeda=false;
 let l=RP.a.filter(o=>o.k===k);if(/^ps/.test(k)){const [a,c]=K3.rapat.skor();l=[{k,r:'ps',j:'Santai',t:'Aku nyimak aja, ya',i:`Belum ada laporan dari ruang PS. Skor terakhir ${MAIN[0]} ${a}, ${MAIN[1]} ${c}.`,l:[]}]}if(!l.length)return;
 const i=RP.o&&RP.o.k===k?l.indexOf(RP.o)+1:Math.max(0,l.findIndex(o=>!o.sudah));bahas(l[i%l.length])}
/* berhenti dulu kalau laporannya lagi dibuka di HP, atau owner lagi nulis pertanyaan */
const tertahan=()=>RP.jeda||document.hidden||(!luas.matches&&buka())||!!document.activeElement?.closest?.('.tanya')||!!(RP.o?.p&&T['p|'+RP.o.r+'|'+RP.o.p.id]?.buka);
const majuRapat=d=>{if(RP.s<2||!K3||tertahan())return;if((RP.sisa-=d)>0)return;const q=RP.q.shift();if(q){RP.sisa=q.d;q.f()}else berikut()};setInterval(()=>majuRapat(250),250);
function kartu(){const e=$('#bahas'),y=RP.s>0&&kini==='rapat'&&!jauh&&(luas.matches||!buka());e.hidden=!y;if(!y)return;const o=RP.o,id=o?.p?.id;
 e.innerHTML=RP.s<2?'<p class="inti">Semua lagi jalan ke ruang meeting…</p>':`${o?`<p class="siapa"><b>${esc(kepalaO(o))}</b><span>${id&&P[id]?JAWABNYA[P[id]]:o.j}</span></p><p class="inti">${esc(o.t)}</p>`:'<p class="siapa"><b>Meeting tim</b></p>'}${RP.baris.map(([n,t])=>`<p class="ucapan">${n?`<b>${esc(n)}:</b> `:''}${esc(t)}</p>`).join('')}<div class="aksi"><button data-rapat="jeda" aria-pressed="${RP.jeda}">${RP.jeda?'Terusin':'Jeda'}</button><button data-rapat="lanjut">Berikutnya</button>${id&&!P[id]?'<button class="jawab" data-rapat="jawab">Jawab</button>':luas.matches?'':'<button data-rapat="jawab">Daftar bahasan</button>'}</div>`}
function panelRapat(){const o=RP.o,baris=j=>RP.a.map((x,i)=>[x,i]).filter(([x])=>x.j===j).map(([x,i])=>`<li><button data-bahas="${i}"${x===o?' aria-current="true"':''}><b>${esc(namaO(x.k))}</b><span>${esc(x.i?x.t+': '+x.i:x.t)}</span>${x.p&&P[x.p.id]?`<em>${JAWABNYA[P[x.p.id]]}</em>`:''}</button></li>`).join('');
 return GAGANG+(RP.s<2?`<div class="muka"><div><h2>Ruang meeting</h2><p class="tugas">${RP.s?'Semua lagi jalan ke sini. Meetingnya mulai begitu semua duduk.':'Masih kosong. Panggil semua, nanti laporannya dibahas satu-satu di sini.'}</p></div></div>${RP.s?'':'<button class="mulaiR" data-panggil>Mulai meeting</button>'}`:
 `<div class="muka"><div><h2>Meeting tim</h2><p class="tugas">Klik orangnya di kantor, atau pilih bahasannya di bawah.</p></div></div>${o?.p?putus(ambil(o.r),o.p,1):''}${['Keputusan','Usulan','Laporan'].map(j=>{const b=baris(j);return b?`<h3 class="subjudul">${j}</h3><ul class="agenda">${b}</ul>`:''}).join('')}`)}
function panel(){const r=ambil(kini);if(r.k==='rapat'){$('#panel').innerHTML=panelRapat();$('#panel').scrollTop=0;return}if(r.santai){$('#panel').innerHTML=`<div class="muka"><div><h2>${esc(r.n)}</h2><p class="tugas">${esc(MAIN[0])} sama ${esc(MAIN[1])} lagi tanding bola. Skornya ada di layar gede.</p></div><img src="moka/peace.webp" width="290" height="374" alt=""></div><p class="ket">Ini cuma buat seru-seruan, jadi nggak ada laporannya.</p>`;return}
 let h=GAGANG+`<div class="muka"><div><h2>${r.owner?(sisa()?sisa()+' keputusan nunggu':'Semua udah dijawab'):judul(r)}</h2><p class="tugas">${r.t}</p>${r.owner?'':`<p class="waktu">Data ${esc(r.w||awal)}</p>`}</div>${r.owner||r.kosong?'':`<img src="moka/${/^girl[12]$/.test(r.m)?r.m:POSE[r.k]}.webp" width="290" height="374" alt="">`}</div>`;
 if(r.owner){h+=semua().map(([a,p])=>putus(a,p,1)).join('');const g=R.filter(x=>usul(x).length);if(g.length)h+=`<h3 class="subjudul">Usulan tim</h3>`+g.map(x=>{const n=usulBaru(x);return `<details class="usul" data-u="${x.k}"${bukaU.has(x.k)?' open':''}><summary><b>${esc(judul(x))}</b><span>${n?n+' usulan':'Udah dijawab'}</span></summary>${usul(x).map(p=>putus(x,p)).join('')}</details>`}).join('');h+=lewat?'<p class="ket">Jawabnya di Claude dulu, ya. Di aplikasi ini baru bisa baca.</p>'+(OFFICE_APP.salin?'<button class="kodeHp" data-kode>Salin kode HP ini</button><p class="ket">Kirim kodenya ke Claude kalau laporannya mau diperbarui.</p>':''):'<p class="ket">Pilihanmu dicatat buat laporan pagi. Data Wills belum ada yang berubah, ya.</p>'}
 else{h+='<ul class="temuan">'+r.f.map(x=>{const k=kf(r,x),u=T[k];return `<li><div class="atas"><b>${esc(x[0])}</b>${lewat?'':`<button data-t="${esc(k)}" aria-expanded="${!!u?.buka}" aria-label="${u?.buka?'Tutup pertanyaan':'Tanya soal '+esc(x[0])}">${u?.buka?'Tutup':u?.isi.length?'Lihat jawaban':'Tanya'}</button>`}</div>${esc(x[1])}${u?.buka?kotak(k,r,['Kok bisa begini?','Terus harus gimana?','Datanya dari mana?']):''}</li>`}).join('')+'</ul>';
  if(r.b)h+='<ul class="batang">'+r.b.map(([n,a,b])=>`<li class="${a<b?'turun':''}"><span>${n}</span><i style="width:${a/maks*100}%"><u style="left:${b/a*100}%"></u></i><em>${(a/1000).toFixed(1).replace('.',',')} jt</em></li>`).join('')+'</ul><p class="ket">'+esc(D.isi?.batang||'')+'</p>';
  h+=(r.p||[]).map(p=>putus(r,p)).join('');
  if(usul(r).length)h+=`<h3 class="subjudul">Usulan ${esc(r.nm||r.n)}</h3>`+usul(r).map(p=>putus(r,p)).join('');
  h+=lewat?`<a class="keClaude" href="${esc(lewat(r.k))}" target="_blank" rel="noopener">${r.kosong?'Tanya soal ini':'Tanya '+esc(r.nm||r.n)} di Claude</a>`:kotak('r|'+r.k,r,r.s,T['r|'+r.k]?.isi.length?'':(r.kosong?'Tanya soal lain':`Tanya ${r.nm||r.n} soal lain`))+`
  <dl class="rinci"><div><dt>Datanya dari: </dt><dd>${r.d}.</dd></div><div><dt>Batasnya: </dt><dd>${r.x}</dd></div><div><dt>Orangnya: </dt><dd>${r.o}.</dd></div></dl>`}
 $('#panel').innerHTML=h;$('#panel').scrollTop=0}
const lembut=()=>diam.matches?'auto':'smooth';
function pilih(k){const lain=k!==kini||jauh;kini=k;jauh=false;if(lain)K3?.arahkan(k);panel();laporan(luas.matches||!(ambil(k).santai&&(k!=='rapat'||RP.s)));if(k==='ps'&&!luas.matches)pesan(MAIN[0]+' sama '+MAIN[1]+' lagi tanding. Skornya ada di layar gede');$('#ruangan [aria-pressed=true]')?.scrollIntoView({inline:'center',block:'nearest'})}

/* Tanya: memakai Claude milik yang membuka halaman */
const otak=window.claude&&claude.use?claude.use('sample').catch(()=>null):Promise.resolve(null);
const catatan=()=>R.filter(r=>!r.owner&&!r.santai).map(r=>'['+r.n+', dibaca '+(r.w||awal)+'] '+r.f.map(x=>x.join(': ')).join(' ')+(r.p||[]).map(p=>' Keputusan menunggu owner: '+p.t+' '+(p.h||'')+' Status: '+(P[p.id]==='ya'?'disetujui':P[p.id]?'ditunda':'belum dijawab')+'.').join('')+usul(r).map(p=>' Usulan bagian ini: '+p.t+' '+p.h+' '+p.e+' Status: '+(P[p.id]==='ya'?'disetujui':P[p.id]?'ditunda':'belum dijawab')+'.').join('')+(r.b?' Omzet per outlet dalam ribu rupiah, 23-29 Des lalu 16-22 Des: '+r.b.map(b=>b.join(' ')).join('; ')+'.':'')).join('\n');
const lihatAlir=k=>[...document.querySelectorAll('.tanya')].find(x=>x.dataset.k===k)?.querySelector('.alir');
function soal(k){const [jenis,rk,x]=k.split('|'),r=ambil(rk);if(jenis==='p'){const p=[...(r.p||[]),...usul(r)].find(y=>y.id===x);return p?`Pertanyaan ini soal ${p.e?'USULAN dari kamu buat pemilik':'KEPUTUSAN yang menunggu pemilik'}: "${p.t}" (${p.h||''}${p.e?' Hasil yang diharapkan: '+p.e:''}). Bantu dia menimbang: sebut manfaat, risiko, atau langkahnya sesuai yang ditanya. Jangan mendesak, pilihan tetap di tangan dia.`:''}
 if(jenis==='f'){const f=r.f.find(y=>y[0]===x);return f?`Pertanyaan ini soal LAPORAN: "${f.join(': ')}".`:''}return ''}
async function tanya(k,q){const r=ambil(k.split('|')[1]),u=topik(k);q=q.trim();if(!q||!r||u.sibuk)return;const lalu=u.isi.filter(x=>!x.gagal).slice(-4),x={q,j:''};u.isi.push(x);u.draf='';u.sibuk=true;segar();lihatAlir(k)?.closest('li').scrollIntoView({behavior:lembut(),block:'nearest'});K3?.kata(r.k,'Bentar, aku cek');
 let beres='Udah aku jawab';const tulis=t=>{x.j=t;const e=lihatAlir(k);if(e)e.textContent=t};
 try{if(window.OFFICE_APP){tulis(await OFFICE_APP.tanya(k,q));beres='Udah aku catat';return}const s=await otak;if(!s){x.gagal=1;tulis('Tanya-jawabnya baru jalan kalau halaman ini dibuka lewat akun Claude kamu.');beres='';return}
  const isi=`Kamu ${r.nm?`karyawan AI bernama ${r.nm} di bagian ${r.n}`:`"${r.n}", karyawan AI`} di office virtual Wills Coffee (${D.isi?.usaha||'kedai kopi'}). Tugasmu: ${r.t} Batasmu: ${r.x}\nYang bertanya adalah pemiliknya. Jawab pakai bahasa Indonesia sehari-hari kayak ngobrol sama atasan yang udah akrab: santai, nggak kaku, tetap sopan, sapa "kamu", boleh pakai udah, nggak, aja, biar. Langsung ke inti, paling banyak 110 kata, teks biasa tanpa markdown. Angka hanya dari CATATAN atau hitungan darinya. Kalau tidak ada di CATATAN, katakan belum tahu dan sebutkan data apa yang perlu dibuka. Jangan menyatakan sudah mengerjakan sesuatu, karena di versi ini kamu hanya membaca. Untuk hukum akad, arahkan ke ustadz.\n\nCATATAN:\n${catatan()}\n\nSUMBER DATA BAGIANMU: ${r.d}.\n${soal(k)}${lalu.length?'\n\nOBROLAN SEBELUMNYA:\n'+lalu.map(y=>'Pemilik: '+y.q+'\nKamu: '+y.j).join('\n'):''}\n\nPERTANYAAN: ${q}`;
  const a=await s(isi,{cache:false,onText:({text})=>tulis(text)});tulis(a.text)}
 catch(e){x.gagal=1;beres='';tulis(window.OFFICE_APP?'Pertanyaannya belum terkirim. Cek internetnya, terus coba lagi, ya.':e&&e.code==='rate_limited'?'Jatah Claude kamu lagi penuh. Coba lagi beberapa menit lagi, ya.':e&&e.code==='not_granted'?'Izin pakai Claude-nya belum dikasih, jadi pertanyaannya belum terkirim.':'Jawabannya gagal diambil. Coba tanya sekali lagi, ya.')}
 finally{u.sibuk=false;simpanT();K3?.kata(r.k,beres);segar()}}

document.addEventListener('click',e=>{const b=e.target.closest('button,[data-r]');if(!b)return;
 if(b.dataset.k&&b.dataset.r&&RP.s)klikOrang(b.dataset.k);
 else if(b.dataset.r){pilih(b.dataset.r,1);senang(b.dataset.r)}
 else if(b.id==='panggil'||b.dataset.panggil!==undefined){if(!K3)return;RP.s=0;RP.o=null;RP.q=[];RP.baris=[];kini='rapat';const mau=$('#panggil').getAttribute('aria-pressed')!=='true';jauh=!mau;if(mau)RP.s=1;const y=K3.panggil();$('#panggil').setAttribute('aria-pressed',y);pesan(y?'Semua dipanggil ke ruang meeting':'Meeting selesai, semua balik ke ruangannya');panel();laporan(false)}
 else if(b.dataset.rapat){const a=b.dataset.rapat;if(a==='jeda'){RP.jeda=!RP.jeda;kartu()}else if(a==='lanjut'){RP.jeda=false;if(RP.o)RP.q=[];RP.sisa=0;majuRapat(1)}else{panel();laporan(true)}$('#bahas [data-rapat="'+a+'"]')?.focus({preventScroll:true})}
 else if(b.dataset.bahas!==undefined){const o=RP.a[+b.dataset.bahas];if(!o)return;RP.jeda=false;if(!luas.matches)laporan(false);bahas(o)}
 else if(b.dataset.naik!==undefined)atap.scrollIntoView({behavior:lembut(),block:'start'});
 else if(b.dataset.tutup!==undefined)laporan(false);
 else if(b.dataset.p!==undefined){const id=b.dataset.p,v=b.dataset.v;if(v)P[id]=v;else delete P[id];simpan();catat(id,v);segar();if(v==='ya'){const pr=R.find(x=>[...(x.p||[]),...usul(x)].some(y=>y.id===id));if(pr)senang(pr.k,'Siap!')}[...document.querySelectorAll('[data-p]')].find(x=>x.dataset.p===id)?.focus({preventScroll:true})}
 else if(b.dataset.t!==undefined){const k=b.dataset.t,u=topik(k);u.buka=!u.buka;segar();const c=[...document.querySelectorAll('[data-t]')].find(x=>x.dataset.t===k);c?.focus({preventScroll:true});if(u.buka){const w=[...document.querySelectorAll('.tanya')].find(x=>x.dataset.k===k);w?.scrollIntoView({behavior:lembut(),block:'nearest'});if(matchMedia('(hover:hover)').matches)w?.querySelector('input').focus({preventScroll:true})}}
 else if(b.dataset.kode!==undefined)OFFICE_APP.salin().then(y=>{if(y)b.textContent='Udah disalin';else{const c=document.createElement('code');c.className='kodeTampil';c.textContent=OFFICE_APP.kode;b.replaceWith(c)}});
 else if(b.dataset.s)tanya(b.closest('.tanya').dataset.k,b.dataset.s)});
/* pegangan laporan di HP: ketuk atau tarik */
let tarik=null;document.addEventListener('pointerdown',e=>{if(e.target.closest?.('[data-tarik]'))tarik={y:e.clientY}});
document.addEventListener('pointerup',e=>{if(!tarik)return;const d=e.clientY-tarik.y;tarik=null;const l=atap.classList.contains('lebar');if(d>40)l?atap.classList.remove('lebar'):laporan(false);else if(d<-20)atap.classList.add('lebar');else atap.classList.toggle('lebar')});
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&!luas.matches&&buka())laporan(false)});
document.addEventListener('submit',e=>{const w=e.target.closest('.tanya');if(!w)return;e.preventDefault();tanya(w.dataset.k,w.querySelector('input').value)});
document.addEventListener('input',e=>{const w=e.target.closest?.('.tanya');if(w)topik(w.dataset.k).draf=e.target.value});

/* Gambar ulang tanpa menghapus yang sedang diketik */
function segar(){gedung();kartu();const y=$('#panel').scrollTop,a=document.activeElement,f=a?.matches?.('.tanya input')?[a.id,a.selectionStart,a.selectionEnd]:null;panel();$('#panel').scrollTop=y;const e=f&&document.getElementById(f[0]);if(e){e.focus({preventScroll:true});e.setSelectionRange(f[1],f[2])}}

/* Laporan pagi dan catatan putusan dari penyimpanan halaman */
let toko=null;const teks=v=>typeof v==='string'?v:'';
async function catat(id,v){if(!toko)return;const app=window.OFFICE_APP;try{const d=toko.doc('putusan/'+id);if(v)await d.set({v,waktu:new Date().toISOString()});else await d.delete()}catch(_){if(app){delete P[id];simpan();segar();pesan('Pilihannya belum kesimpan. Cek internetnya, terus coba lagi, ya.',4200)}}}
(async()=>{const db=window.claude&&claude.use?await claude.use('db').catch(()=>null):null;if(!db)return;toko=db;
 db.collection('putusan').onSnapshot(s=>{let u=0;s.docChanges().forEach(c=>{if(c.type==='removed'&&P[c.doc.id]){delete P[c.doc.id];u=1}});s.docs.forEach(d=>{const v=d.data()?.v;if((v==='ya'||v==='tunda')&&P[d.id]!==v){P[d.id]=v;u=1}});if(u){simpan();segar()}},()=>{});
 db.collection('laporan').onSnapshot(s=>{let u=0;s.docs.forEach(d=>{const r=ambil(d.id),x=d.data();if(!r||r.owner||(!(Array.isArray(x?.f)&&x.f.length)&&!Array.isArray(x?.u)))return;if(Array.isArray(x.f)&&x.f.length)r.f=x.f.slice(0,6).map(y=>[teks(y?.a),teks(y?.t)]);if(Array.isArray(x.p)||Array.isArray(x.f))r.p=(Array.isArray(x.p)?x.p:[]).filter(y=>/^[\w-]{1,40}$/.test(y?.id)&&teks(y.t)).map(y=>({id:y.id,t:y.t,h:teks(y.h)}));if(Array.isArray(x.u))r.u=x.u.filter(y=>/^[\w-]{1,40}$/.test(y?.id)&&teks(y.t)).slice(0,5).map(y=>({id:y.id,t:y.t,h:teks(y.h),e:teks(y.e)}));r.w=teks(x.waktu)||r.w;u=1});if(u)segar()},()=>{});
})();

const mulai=d=>{if(d&&ambil(d.k))kini=d.k;if(d&&d.draf)for(const [k,v] of Object.entries(d.draf)){topik(k).draf=v;T[k].buka=true}lencana();panel();bukaKantor();const tuju=location.hash.slice(1);if(ambil(tuju))pilih(tuju)};
window.addEventListener('hashchange',()=>{const t=location.hash.slice(1);if(ambil(t))pilih(t)});
window.OFFICE_APP?.siap?.({T,topik,segar,pesan});
window.claude?.hot?.snapshot?.(()=>({k:kini,draf:Object.fromEntries(Object.entries(T).filter(([,u])=>u.draf).map(([k,u])=>[k,u.draf]))}));
window.claude?.hot?.ready?window.claude.hot.ready(mulai):mulai(window.claude?.hot?.data);
};
