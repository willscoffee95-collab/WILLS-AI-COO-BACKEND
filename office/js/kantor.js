/* Kantor 3D Wills: bangunan, perabot, kamera, dan kegiatan para Moka Boy. Butuh THREE dan Moka. */
window.Kantor=(kanvas,lapisan,api)=>{
const T=THREE,{gabung,b,box,cyl,bola,kapsul,bulatKotak,cincin}=Moka,PI=Math.PI,HP=matchMedia('(max-width:700px)').matches||/Android|iPhone|iPad/i.test(navigator.userAgent),tenang=matchMedia('(prefers-reduced-motion:reduce)');
const M='#c8080f',MT='#8a060b',H='#1d1d1f',PT='#f6f2ee',KY='#ffcf5a',KAYU='#b98a5c',KAYU2='#8a5f3a',ABU='#8b8d90';
let perlu=1;const SK=1.12,GS=7.3,OWN=api.owner||['Owner 1','Owner 2'],PSN=api.main||['Pemain 1','Pemain 2'];

/* ---------- Penggambar ---------- */
const r=new T.WebGLRenderer({canvas:kanvas,antialias:true,powerPreference:'high-performance'});
r.outputEncoding=T.sRGBEncoding;r.toneMapping=T.LinearToneMapping;r.toneMappingExposure=.86;r.shadowMap.enabled=true;r.shadowMap.type=T.PCFSoftShadowMap;
let dpr=Math.min(devicePixelRatio||1,HP?1.75:2);
const S=new T.Scene(),kam=new T.PerspectiveCamera(27,1.4,.5,260);const sekarang=()=>api.sekarang?.()||new Date();
(()=>{const e=new T.Scene();e.add(new T.Mesh(new T.BoxGeometry(24,12,24),new T.MeshBasicMaterial({color:'#4c4541',side:T.BackSide})));
 const p=(x,y,z,w,h,ry,rx,k,wr='#fff')=>{const m=new T.Mesh(new T.PlaneGeometry(w,h),new T.MeshBasicMaterial({color:new T.Color(wr).multiplyScalar(k),side:T.DoubleSide}));m.position.set(x,y,z);m.rotation.set(rx,ry,0);e.add(m)};
 p(-4,5.9,2,5,9,0,PI/2,5,'#fff1dd');p(5,5.9,0,3,9,0,PI/2,3.5,'#fff1dd');p(-11.8,2.5,3,9,5,PI/2,0,3.2,'#e8f1ff');p(11.8,1.5,2,4,6,PI/2,0,2.2);p(0,2,11.8,12,3,0,0,1.8,'#ffe9d2');p(0,-5.9,0,22,22,0,PI/2,.35,'#c99c70');
 const g=new T.PMREMGenerator(r);S.environment=g.fromScene(e,.02).texture})();
const langit=new T.HemisphereLight('#fff6ea','#a9805c',.34),surya=new T.DirectionalLight('#ffefd8',1.12);
surya.position.set(-9,17,16.7);surya.target.position.set(0,0,3.4);surya.castShadow=true;surya.shadow.mapSize.setScalar(HP?1536:2560);Object.assign(surya.shadow.camera,{left:-13.6,right:13.6,top:13.8,bottom:-13.8,near:2,far:48});surya.shadow.bias=-.0006;surya.shadow.normalBias=.025;surya.shadow.radius=3;S.add(langit,surya,surya.target);

/* ---------- Tekstur dari kanvas ---------- */
const gambar=(w,h,f,ulang)=>{const c=document.createElement('canvas');c.width=w;c.height=h;f(c.getContext('2d'),w,h);const t=new T.CanvasTexture(c);t.encoding=T.sRGBEncoding;t.anisotropy=8;if(ulang){t.wrapS=t.wrapT=T.RepeatWrapping}return t};
let benih=7;const acak=()=>(benih=(benih*16807)%2147483647)/2147483647;
const HRF='"Barlow Semi Condensed","Arial Narrow",Arial,sans-serif';
const papanKayu=(a)=>gambar(1024,1024,(g,w,h)=>{const n=10,t=h/n;for(let i=0;i<n;i++){let x=-acak()*420;while(x<w){const l=300+acak()*330,k=a[Math.floor(acak()*a.length)];g.fillStyle=k;g.fillRect(x,i*t,l,t);for(let j=0;j<16;j++){g.strokeStyle=`rgba(70,36,12,${.03+acak()*.07})`;g.lineWidth=.8+acak()*1.8;const y=i*t+acak()*t;g.beginPath();g.moveTo(x,y);g.bezierCurveTo(x+l*.3,y+acak()*10-5,x+l*.6,y+acak()*10-5,x+l,y);g.stroke()}g.fillStyle='rgba(50,25,8,.5)';g.fillRect(x+l-1.5,i*t,2.5,t);x+=l}g.fillStyle='rgba(50,25,8,.45)';g.fillRect(0,i*t,w,2.2)}},1);
const ubin=gambar(512,512,(g,w)=>{const n=2,s=w/n;for(let i=0;i<n;i++)for(let j=0;j<n;j++){g.fillStyle=(i+j)%2?'#d3ccc4':'#e0d9d0';g.fillRect(i*s,j*s,s,s)}for(let i=0;i<900;i++){g.fillStyle=['rgba(150,120,100,.22)','rgba(90,80,75,.18)','rgba(200,60,50,.14)','rgba(255,255,255,.5)'][i%4];g.beginPath();g.ellipse(acak()*w,acak()*w,1+acak()*3.4,1+acak()*2.2,acak()*3,0,7);g.fill()}g.strokeStyle='rgba(120,100,90,.35)';g.lineWidth=2.5;for(let i=0;i<=n;i++){g.beginPath();g.moveTo(i*s,0);g.lineTo(i*s,w);g.moveTo(0,i*s);g.lineTo(w,i*s);g.stroke()}},1);
const karpet=(d,t)=>gambar(512,512,(g,w)=>{g.fillStyle=d;g.fillRect(0,0,w,w);for(let i=0;i<9000;i++){g.fillStyle=acak()>.5?'rgba(255,255,255,.055)':'rgba(0,0,0,.075)';g.fillRect(acak()*w,acak()*w,2,3)}if(t)t(g,w)});
const bayangT=gambar(128,128,(g,w)=>{const a=g.createRadialGradient(64,64,6,64,64,63);a.addColorStop(0,'rgba(28,12,4,.62)');a.addColorStop(.55,'rgba(28,12,4,.3)');a.addColorStop(1,'rgba(28,12,4,0)');g.fillStyle=a;g.fillRect(0,0,w,w)});
const tepiT=gambar(16,64,(g,w,h)=>{const a=g.createLinearGradient(0,0,0,h);a.addColorStop(0,'rgba(30,12,4,.42)');a.addColorStop(.4,'rgba(30,12,4,.13)');a.addColorStop(1,'rgba(30,12,4,0)');g.fillStyle=a;g.fillRect(0,0,w,h)});

/* ---------- Ember bahan: semua perabot diam digabung per bahan ---------- */
const E={doff:[],kilap:[],logam:[],nyala:[]},aoB=[],aoT=[];
const k3=(o,w,x,y,z,W,Hh,D,ry=0,rx=0,rz=0)=>E[o].push(b(box(W,Hh,D),w,{x,y:y+Hh/2,z,ry,rx,rz}));
const tb=(o,w,x,y,z,ra,rb,h,s=18,q={})=>E[o].push(b(cyl(ra,rb,h,s),w,{x,y:y+h/2,z,...q}));
const teduh=(x,z,w,d,ry=0)=>aoB.push(b(new T.PlaneGeometry(1,1).rotateX(-PI/2),'#fff',{x,y:.012+aoB.length*.00006,z,sx:w,sz:d,ry}));
const bidang=(t,x,y,z,w,h,ry=0,q={})=>{const m=new T.Mesh(new T.PlaneGeometry(w,h),new T.MeshStandardMaterial({map:t,roughness:q.kasar??.6,...(q.nyala?{emissive:'#fff',emissiveMap:t,emissiveIntensity:q.nyala,color:'#000'}:{}),transparent:!!q.bening,polygonOffset:true,polygonOffsetFactor:-2}));m.position.set(x,y,z);m.rotation.set(q.rx||0,ry,0,'YXZ');m.receiveShadow=!q.nyala;S.add(m);return m};

/* ---------- Denah ---------- */
const RUANG={uang:{x0:-7.8,x1:-4.3,z0:-7,z1:-3.2,s:1},kamu:{x0:-4.3,x1:4.3,z0:-7,z1:-3.2},hr:{x0:4.3,x1:7.8,z0:-7,z1:-3.2,s:-1},
 gudang:{x0:-7.8,x1:-4.3,z0:-1.6,z1:1.8,s:1},kepala:{x0:-4.3,x1:-.8,z0:-1.6,z1:1.8,s:1},jual:{x0:.8,x1:4.3,z0:-1.6,z1:1.8,s:-1},tim:{x0:4.3,x1:7.8,z0:-1.6,z1:1.8,s:-1},
 sistem:{x0:-7.8,x1:-4.3,z0:3.4,z1:6.8,s:1,utara:1},lobi:{x0:-4.3,x1:4.3,z0:3.4,z1:6.8},pasar:{x0:4.3,x1:7.8,z0:3.4,z1:6.8,s:-1,utara:1},
 ps:{x0:-7.8,x1:-1.3,z0:8.1,z1:11.5,s:1,utara:1,c:3},
 rapat:{x0:1.3,x1:7.8,z0:8.1,z1:14.1,s:-1,utara:1,c:3}};
for(const k in RUANG){const q=RUANG[k];q.k=k;q.cx=(q.x0+q.x1)/2;q.cz=(q.z0+q.z1)/2;if(q.s){q.dx=q.cx+q.s*1.08;q.mx=q.cx-q.s*.42;q.kz=q.z0+(k==='uang'||k==='hr'?1.75:1.42);q.mz=q.kz+.8}}
Object.assign(RUANG.ps,{dx:-2.1,mx:-4.95,kz:9.55,mz:11});Object.assign(RUANG.rapat,{dx:1.9,mx:4.65,kz:9.2,mz:11.5});
const LORONG={1:-2.4,2:2.6,3:7.45};

/* lantai */
const lantai=(t,x0,x1,z0,z1,u,rough=.55,y=.005)=>{const w=x1-x0,d=z1-z0,g=new T.PlaneGeometry(w,d).rotateX(-PI/2),uv=g.attributes.uv;for(let i=0;i<uv.count;i++)uv.setXY(i,(g.attributes.position.getX(i)+(x0+x1)/2)/u,(g.attributes.position.getZ(i)+(z0+z1)/2)/u);const m=new T.Mesh(g,new T.MeshStandardMaterial({map:t,roughness:rough,envMapIntensity:.7}));m.position.set((x0+x1)/2,y,(z0+z1)/2);m.receiveShadow=true;S.add(m)};
const kayuT=papanKayu(['#c99a68','#bf8f5e','#d3a574','#c4935f','#b98755']),kayuG=papanKayu(['#7b5233','#86593a','#714a2d','#8c6140']);
k3('doff','#3a3533',0,-.32,3.55,16.1,.31,21.6);k3('doff',M,0,-.2,3.55,16.16,.09,21.66);
lantai(ubin,-7.8,7.8,-7,11.5,1.5,.35,-.002);
for(const k of ['uang','hr','kepala','jual','tim','pasar'])lantai(kayuT,RUANG[k].x0,RUANG[k].x1,RUANG[k].z0,RUANG[k].z1,3.2);
lantai(kayuG,-4.3,4.3,-7,-3.2,3.4,.4);
{const beton=gambar(512,512,(g,w)=>{g.fillStyle='#b9b4ae';g.fillRect(0,0,w,w);for(let i=0;i<2600;i++){g.fillStyle=`rgba(${acak()>.5?'255,255,255':'70,60,55'},${acak()*.07})`;g.beginPath();g.arc(acak()*w,acak()*w,2+acak()*16,0,7);g.fill()}},1);for(const k of ['gudang','sistem'])lantai(beton,RUANG[k].x0,RUANG[k].x1,RUANG[k].z0,RUANG[k].z1,3,.5)}
/* ruang PS dan teras depan */
lantai(gambar(512,512,(g,w)=>{g.fillStyle='#34343b';g.fillRect(0,0,w,w);for(let i=0;i<9000;i++){g.fillStyle=acak()>.5?'rgba(255,255,255,.05)':'rgba(0,0,0,.09)';g.fillRect(acak()*w,acak()*w,2,3)}g.lineWidth=7;g.lineCap='round';for(const [x,y,c] of [[90,90,'#c8080f'],[340,150,'#5a5a64'],[210,300,'#5a5a64'],[430,400,'#c8080f'],[80,430,'#5a5a64']]){g.strokeStyle=c;g.beginPath();g.moveTo(x-26,y+18);g.lineTo(x,y-20);g.lineTo(x+26,y+18);g.stroke()}},1),RUANG.ps.x0,RUANG.ps.x1,RUANG.ps.z0,RUANG.ps.z1,2.2,.95);
lantai(kayuG,-7.8,1.3,11.5,14.1,2.6,.6);lantai(kayuT,1.3,7.8,8.1,14.1,3.2);
/* karpet merah lorong tengah menuju ruang owner */
bidang(karpet('#b70a10',(g,w)=>{g.strokeStyle='rgba(255,255,255,.75)';g.lineWidth=9;g.strokeRect(20,-40,w-40,w+80)}),0,.014,8.75,1.05,3.3,0,{rx:-PI/2,kasar:.95});
bidang(karpet('#b70a10',(g,w)=>{g.strokeStyle='rgba(255,255,255,.75)';g.lineWidth=9;g.strokeRect(20,-40,w-40,w+80)}),0,.014,.1,1.05,7.0,0,{rx:-PI/2,kasar:.95});

/* dinding: potongan rumah boneka, utara tinggi, sisi kamera rendah */
const DND='#f1e9e1',tutup=H;
function dinding(x0,z0,x1,z1,t,w=DND,teb=.12){const l=Math.hypot(x1-x0,z1-z0),ry=-Math.atan2(z1-z0,x1-x0),x=(x0+x1)/2,z=(z0+z1)/2;k3('doff',w,x,0,z,l,t,teb,ry);k3('doff',tutup,x,t,z,l+.01,.035,teb+.02,ry);k3('doff','#d9cdc2',x,0,z,l,.1,teb+.035,ry);
 const nx=-(z1-z0)/l,nz=(x1-x0)/l;for(const s of [1,-1]){const g=new T.PlaneGeometry(l,.5).rotateX(-PI/2);aoT.push(b(g,'#fff',{x:x+nx*s*(.25+teb/2),y:.011,z:z+nz*s*(.25+teb/2),ry:ry+(s>0?0:PI)}))}}
const kacaB=[];
function kaca(x0,z0,x1,z1,t,bawah=.0){const l=Math.hypot(x1-x0,z1-z0),ry=-Math.atan2(z1-z0,x1-x0),x=(x0+x1)/2,z=(z0+z1)/2;kacaB.push(b(box(l-.06,t-bawah-.06,.02),'#fff',{x,y:bawah+(t-bawah)/2,z,ry}));
 k3('kilap',H,x,t-.04,z,l,.045,.05,ry);k3('kilap',H,x,bawah,z,l,.05,.055,ry);const n=Math.max(1,Math.round(l/1.25)),c=(x1-x0)/l,s=(z1-z0)/l;for(let i=0;i<=n;i++)k3('kilap',H,x0+c*l*i/n,bawah,z0+s*l*i/n,.045,t-bawah,.045,ry);
 kacaB.push(b(box(l-.08,.13,.024),'#ffffff',{x,y:bawah+(t-bawah)*.52,z,ry}))}
const TU=2.35,TT=1.62,TS=1.12;
dinding(-7.8,-7,-4.3,-7,TU);dinding(-4.3,-7,4.3,-7,TU+.25,'#7d0a0f');dinding(4.3,-7,7.8,-7,TU);
dinding(-7.8,-7.06,-7.8,-3.2,TU-.2);dinding(-7.8,-3.2,-7.8,11.5,1.45);
dinding(-4.3,-7,-4.3,-3.2,1.55);dinding(4.3,-7,4.3,-3.2,1.55);kaca(7.8,-7,7.8,8.1,TS);
/* baris tengah */
dinding(-7.8,-1.6,-.8,-1.6,TT);dinding(.8,-1.6,7.8,-1.6,TT);kaca(-4.3,-1.6,-4.3,1.8,TS);kaca(4.3,-1.6,4.3,1.8,TS);kaca(-.8,-1.6,-.8,1.8,TS);kaca(.8,-1.6,.8,1.8,TS);
/* baris depan: bukaan pintu di sisi dalam */
for(const k of ['sistem','pasar']){const q=RUANG[k],a=q.dx-.5,c=q.dx+.5;dinding(q.x0,q.z0,a,q.z0,TT);dinding(c,q.z0,q.x1,q.z0,TT)}
dinding(-4.3,3.4,-4.3,6.8,1.3);dinding(4.3,3.4,4.3,6.8,1.3);
/* dinding depan rendah berkaca + pintu untuk baris atas dan tengah */
for(const k of ['uang','hr','gudang','kepala','jual','tim']){const q=RUANG[k],a=q.dx-.5,c=q.dx+.5;kaca(q.x0,q.z1,a,q.z1,.92);if(q.x1-c>.12)kaca(c,q.z1,q.x1,q.z1,.92)}
kaca(-4.3,-3.2,-.95,-3.2,.8);kaca(.95,-3.2,4.3,-3.2,.8);
kaca(-7.8,6.8,-4.3,6.8,.5);kaca(4.3,6.8,7.8,6.8,.5);kaca(-4.3,6.8,-.9,6.8,.5);kaca(.9,6.8,4.3,6.8,.5);

/* ruang PS, pintu depan, dan teras */
dinding(-7.8,8.1,-2.6,8.1,1.9,'#26262c');dinding(-1.6,8.1,-1.3,8.1,1.9,'#26262c');kaca(-1.3,8.1,-1.3,11.5,.92);kaca(-7.8,11.5,-1.3,11.5,.5);
dinding(1.3,8.1,1.42,8.1,1.62,'#5f0a10');dinding(2.4,8.1,7.8,8.1,1.62,'#5f0a10');kaca(1.3,8.1,1.3,14.1,.92);kaca(7.8,8.1,7.8,14.1,TS);kaca(1.3,14.1,7.8,14.1,.5);kaca(-1.3,11.5,-.95,11.5,.92);kaca(.95,11.5,1.3,11.5,.92);

/* jendela di dinding utara */
const pemandangan=gambar(512,320,(g,w,h)=>{const a=g.createLinearGradient(0,0,0,h);a.addColorStop(0,'#8fc4ea');a.addColorStop(.62,'#ffe3c2');a.addColorStop(1,'#ffd0a0');g.fillStyle=a;g.fillRect(0,0,w,h);g.fillStyle='rgba(255,255,255,.85)';[[90,70,46],[128,60,34],[60,78,26],[390,50,36],[430,60,28]].forEach(([x,y,q])=>{g.beginPath();g.ellipse(x,y,q,q*.42,0,0,7);g.fill()});g.fillStyle='#8aa7b8';g.beginPath();g.moveTo(0,220);g.lineTo(110,130);g.lineTo(200,205);g.lineTo(320,110);g.lineTo(440,210);g.lineTo(512,170);g.lineTo(512,320);g.lineTo(0,320);g.fill();g.fillStyle='#5d8a5a';g.beginPath();g.moveTo(0,262);g.quadraticCurveTo(130,215,270,258);g.quadraticCurveTo(400,292,512,240);g.lineTo(512,320);g.lineTo(0,320);g.fill()});
const jendela=(x,y,z,w,h)=>{const m=bidang(pemandangan,x,y,z+.012,w,h,0,{nyala:.95});k3('kilap',H,x,y+h/2,z+.02,w+.1,.05,.07);k3('kilap',PT,x,y-h/2-.07,z+.05,w+.2,.05,.16);for(const i of [-1,0,1])k3('kilap',H,x+i*w/2,y-h/2,z+.02,.045,h,.06);k3('kilap',H,x,y-.02,z+.02,w,.03,.05);return m};
const Z=-6.94;const jdl=[jendela(-6.55,1.5,Z,1.5,.95),jendela(6.55,1.5,Z,1.5,.95),jendela(-3.05,1.6,Z,1.7,1.05),jendela(3.05,1.6,Z,1.7,1.05)];

/* ---------- Perabot ---------- */
const kursi=[];
function buatKursi(x,z,warna=H,bos=0){const g=new T.Group(),a=[b(bulatKotak(.5,.48,.09,.12),warna,{y:.44}),b(bulatKotak(.46,.085,.62+bos*.32,.04),warna,{y:.56,z:-.235,rx:-.1}),b(cyl(.03,.03,.3,10),ABU,{y:.28}),...[0,1,2,3,4].map(i=>b(box(.05,.035,.27),H,{x:Math.sin(i*1.257)*.13,y:.09,z:Math.cos(i*1.257)*.13,ry:i*1.257})),...[0,1,2,3,4].map(i=>b(bola(.035,8),H,{x:Math.sin(i*1.257)*.26,y:.035,z:Math.cos(i*1.257)*.26}))];
 if(bos)a.push(b(bulatKotak(.36,.1,.2,.045),warna,{y:1.4,z:-.31,rx:-.1}));for(const s of [-1,1])a.push(b(box(.05,.03,.26),H,{x:s*.29,y:.7,z:-.03}),b(box(.035,.22,.035),ABU,{x:s*.29,y:.5,z:-.06}));
 const m=new T.Mesh(gabung(a),matDoff);m.castShadow=m.receiveShadow=true;g.add(m);g.position.set(x,0,z);S.add(g);teduh(x,z,.95,.95);kursi.push(g);return g}
const matDoff=new T.MeshStandardMaterial({vertexColors:true,roughness:.8}),matKilap=new T.MeshStandardMaterial({vertexColors:true,roughness:.32,metalness:.06}),matLogam=new T.MeshStandardMaterial({vertexColors:true,roughness:.3,metalness:.85}),matNyala=new T.MeshBasicMaterial({vertexColors:true,toneMapped:false});
const layarT=(f)=>gambar(320,200,(g,w,h)=>{g.fillStyle='#15171b';g.fillRect(0,0,w,h);f(g,w,h)});
const grafik=(g,x,y,w,h,d,c)=>{g.strokeStyle=c;g.lineWidth=7;g.lineJoin='round';g.beginPath();d.forEach((v,i)=>g[i?'lineTo':'moveTo'](x+i*w/(d.length-1),y+h-v*h));g.stroke()};
function monitor(x,y,z,ry,t,w=.62){const c=Math.cos(ry),s=Math.sin(ry);k3('kilap',H,x,y,z,.24,.02,.16,ry);k3('kilap',H,x,y,z,.04,.2,.04,ry);k3('kilap',H,x,y+.17,z,w,w*.6,.035,ry);const m=bidang(t,x+s*.02,y+.17+w*.3,z+c*.02,w-.04,w*.6-.04,ry,{nyala:1});return m}
const gelas=(x,y,z,c='#fff')=>{tb('kilap',c,x,y,z,.045,.036,.1,14);tb('doff',H,x,y+.1,z,.047,.047,.012,14)};
const kertas=(x,y,z,ry=0,n=1)=>{for(let i=0;i<n;i++)k3('doff',i%2?'#fff':'#f4efe8',x+i*.012,y+i*.006,z,.21,.005,.29,ry+i*.07)};
const pot=(x,z,t=1,w=PT)=>{tb('doff',w,x,0,z,.17*t,.13*t,.3*t,16);tb('doff','#3b2618',x,.29*t,z,.15*t,.15*t,.012,16);teduh(x,z,.8*t,.8*t);for(let i=0;i<13;i++){const a=i*2.4,l=(.34+acak()*.34)*t,q=.35+acak()*.65;const g=new T.SphereGeometry(1,8,6);E.doff.push(b(g,['#2f7a46','#3b8d53','#256638'][i%3],{x:x+Math.sin(a)*l*.42*q,y:.34*t+l*.62,z:z+Math.cos(a)*l*.42*q,sx:.075*t,sy:l*.62,sz:.022*t,ry:a,rx:q*.85}))}};
const monstera=(x,z,t=1)=>{tb('doff',H,x,0,z,.2*t,.15*t,.36*t,18);teduh(x,z,1*t,1*t);for(let i=0;i<9;i++){const a=i*2.4+.4,h=(.62+acak()*.62)*t,j=(.16+acak()*.26)*t;E.doff.push(b(cyl(.01,.013,h*.9,6),'#3f6b3a',{x:x+Math.sin(a)*j*.5,y:.34*t+h*.42,z:z+Math.cos(a)*j*.5,rz:-Math.sin(a)*.35,rx:Math.cos(a)*.35}),b(new T.SphereGeometry(1,12,8),['#2c7a45','#3c9155','#256a3b'][i%3],{x:x+Math.sin(a)*j*1.15,y:.34*t+h*.88,z:z+Math.cos(a)*j*1.15,sx:.17*t,sy:.018,sz:.21*t,ry:a,rx:.5}))}};
function mejaKerja(q,o={}){const x=q.mx,z=q.mz,w=o.w||1.65,d=.74;E.kayu=E.kayu||[];E.kilap.push(b(bulatKotak(w,d,.045,.05),o.warna||'#c99867',{x,y:.72,z}));for(const s of [-1,1]){k3('kilap',H,x+s*(w/2-.1),0,z,.05,.72,.05);k3('kilap',H,x+s*(w/2-.1),.02,z,.05,.04,.6)}k3('doff',o.depan||M,x,.2,z+d/2-.06,w-.26,.5,.03);
 k3('doff',PT,x+(-q.s||1)*(w/2-.3),.05,z-.03,.36,.6,.5);[.18,.37].forEach(y=>k3('kilap',ABU,x+(-q.s||1)*(w/2-.3),y+.05,z-.29,.14,.02,.02));teduh(x,z,w+.7,d+.75);
 if(o.t)monitor(x-(q.s||1)*.5,.765,z+.12,PI+(q.s||1)*.42,o.t);k3('kilap','#2a2a2d',x+.02,.765,z-.12,.42,.02,.14);k3('kilap','#2a2a2d',x+(q.s||1)*.34,.765,z-.12,.07,.025,.11)}

/* isi tiap ruangan */
const nomor=(t)=>layarT((g,w,h)=>{g.fillStyle=M;g.fillRect(0,0,w,26);t(g,w,h)});
const LY={kepala:nomor((g,w)=>{[KY,'#fff',M,'#fff',KY,'#fff'].forEach((c,i)=>{g.fillStyle=c;g.fillRect(18+i%3*98,44+(i>2)*74,86,60)})}),
 uang:nomor((g)=>{for(let i=0;i<6;i++){g.fillStyle='rgba(255,255,255,.75)';g.fillRect(18,44+i*24,120+i%3*30,10);g.fillStyle=i%3===1?'#ff6a62':'#63d38c';g.fillRect(240,44+i*24,58,10)}}),
 gudang:nomor((g)=>{[.9,.3,.6,.15,.75,.5].forEach((v,i)=>{g.fillStyle='#34373d';g.fillRect(18,44+i*24,284,12);g.fillStyle=v<.35?'#ff6a62':KY;g.fillRect(18,44+i*24,284*v,12)})}),
 jual:nomor((g)=>{grafik(g,18,44,284,130,[.2,.35,.3,.5,.46,.7,.92],KY)}),
 tim:nomor((g)=>{for(let i=0;i<28;i++){g.fillStyle=i%6===5?M:i===17?KY:'#4a4e55';g.fillRect(20+i%7*41,42+(i/7|0)*38,33,30)}}),
 hr:nomor((g)=>{[0,1,2].forEach(i=>{g.fillStyle='#fff';g.beginPath();g.arc(48,64+i*50,17,0,7);g.fill();g.fillStyle='rgba(255,255,255,.7)';g.fillRect(80,52+i*50,150,9);g.fillRect(80,68+i*50,100,9);g.fillStyle=i===1?KY:'#63d38c';g.fillRect(256,54+i*50,40,20)})}),
 sistem:nomor((g)=>{g.font='17px monospace';['> kasir   ok','> closing ok','> stok    ok','> januari ...','> _'].forEach((t,i)=>{g.fillStyle=i===3?KY:'#7dea9d';g.fillText(t,18,56+i*28)})}),
 pasar:nomor((g)=>{g.fillStyle='#fff';g.fillRect(18,42,120,140);g.fillStyle=M;g.fillRect(48,70,60,84);g.fillStyle='#4a4e55';for(let i=0;i<4;i++)g.fillRect(156,46+i*34,140-i*18,16)})};
for(const k of ['kepala','uang','gudang','jual','tim','hr','sistem','pasar']){const q=RUANG[k];mejaKerja(q,{t:LY[k],depan:k==='sistem'||k==='gudang'?'#34363a':M});gelas(q.mx+q.s*.62,.765,q.mz+.16,k==='sistem'?KY:'#fff');kertas(q.mx+q.s*.12,.765,q.mz+.16,.15,3);q.kursi=buatKursi(q.mx,q.kz,k==='sistem'?'#3b3d42':H);
 const kp=karpet(['uang','hr','kepala','jual'].includes(k)?'#e6ddd3':k==='pasar'?'#c9bfb6':'#5a5552',(g,w)=>{g.strokeStyle=M;g.lineWidth=11;g.strokeRect(26,26,w-52,w-52)});if(k!=='gudang'&&k!=='sistem')bidang(kp,q.mx,.009,q.mz-.3,2.3,1.9,0,{rx:-PI/2,kasar:.95})}

/* Keuangan */
{const q=RUANG.uang;k3('kilap','#3b3d42',-4.72,0,-6.62,.62,.78,.56);k3('logam','#9da1a6',-4.72,.09,-6.33,.5,.6,.03);E.logam.push(b(cincin(.1,.016,20),'#d6d9dc',{x:-4.72,y:.4,z:-6.29}));tb('logam','#d6d9dc',-4.72,.38,-6.29,.03,.03,.05,12,{rx:PI/2});teduh(-4.72,-6.6,1,.95);
 k3('doff',KAYU2,-5.2,1.52,-6.85,.9,.035,.22);k3('doff',KAYU2,-5.2,1.95,-6.85,.9,.035,.22);[M,H,'#d8cfc6',M,'#5a5f66',H,M,'#d8cfc6'].forEach((c,i)=>{k3('doff',c,-5.56+i*.095,1.555,-6.86,.075,.3-(i%3)*.02,.19);if(i<6)k3('doff',[H,M,'#5a5f66','#d8cfc6',M,H][i],-5.56+i*.095,1.985,-6.86,.075,.27,.19)});pot(-7.45,-3.75,.95);k3('kilap',H,q.mx-.36,.765,q.mz+.14,.15,.03,.2,.2);k3('nyala','#bfe8c8',q.mx-.36,.797,q.mz+.08,.1,.004,.05,.2);k3('doff',KY,q.mx+.42,.765,q.mz-.16,.1,.012,.1,.3)}
/* HR */
{for(const [i,x] of [[0,7.42],[1,6.95]]){k3('kilap',i?'#d9d2ca':M,x,0,-6.7,.44,1.15,.44);[.12,.47,.82].forEach(y=>k3('logam','#c4c8cc',x,y+.1,-6.47,.16,.025,.03))}teduh(7.2,-6.65,1.3,.8);pot(7.42,-3.8,.9);
 const kt=gambar(256,320,(g,w,h)=>{g.fillStyle='#fff';g.fillRect(0,0,w,h);g.fillStyle=M;g.fillRect(0,0,w,64);g.fillStyle='#dcd4cb';g.beginPath();g.arc(128,146,46,0,7);g.fill();g.beginPath();g.ellipse(128,250,78,54,0,PI,0);g.fill();g.fillStyle='#b9b0a7';g.fillRect(58,268,140,12);g.fillRect(84,290,88,10)});
 [4.72,5.12].forEach(x=>{k3('kilap',H,x,1.32,-6.93,.33,.42,.02);bidang(kt,x,1.53,-6.9,.29,.38)});for(const x of [4.95,5.65]){const kk=buatKursi(x+.15,-3.72,M);kk.rotation.y=PI;kk.scale.setScalar(.92);kk.userData.tamu=1}}
/* Warehouse */
{const rak=(x,z,ry)=>{const c=Math.cos(ry),s=Math.sin(ry),L=(dx,dz)=>[x+dx*c+dz*s,z-dx*s+dz*c];for(const [a,d] of [[-.62,-.2],[.62,-.2],[-.62,.2],[.62,.2]]){const [px,pz]=L(a,d);k3('kilap','#c8501a',px,0,pz,.05,1.5,.05,ry)}for(const y of [.18,.66,1.12]){k3('kilap','#5a5f66',x,y,z,1.3,.035,.46,ry);let dx=-.46;while(dx<.5){const w=.2+acak()*.16,h=.2+acak()*.17,[px,pz]=L(dx+w/2-.06,0),kar=acak();if(kar>.2){k3('doff',['#c08d58','#b57f4b','#cb9a66'][kar*3|0],px,y+.035,pz,w,h,.32,ry+acak()*.12-.06);k3('doff','#e6d3b3',px,y+.035+h,pz,w*.22,.004,.325,ry)}else tb('doff','#e9e1d6',px,y+.035,pz,.09,.11,.26,14);dx+=w+.06}}teduh(x,z,1.75,.95,ry)};
 rak(-7.1,-1.22,0);rak(-5.62,-1.22,0);k3('doff','#a57a4a',-7.25,0,1.15,.9,.1,.8);[[-7.45,.1,1],[-7.05,.1,1.05],[-7.45,.1,1.36],[-7.27,.42,1.12]].forEach(([x,y,z],i)=>k3('doff',i%2?'#c79660':'#b98552',x,y,z,.38,.32,.34,i*.05));teduh(-7.25,1.15,1.35,1.2);
 k3('logam','#d2d5d8',-5.55,0,1.42,.5,.05,.4);k3('kilap',M,-5.55,.05,1.24,.05,.75,.05);k3('kilap',M,-5.55,.78,1.24,.4,.04,.05)}
/* Kepala kantor */
{const q=RUANG.kepala;const pn=gambar(512,300,(g,w,h)=>{g.fillStyle='#fdfcfa';g.fillRect(0,0,w,h);g.fillStyle=M;g.font='700 34px '+HRF;g.fillText('Hari ini',22,46);[[24,70,KY],[134,70,'#ffb3ad'],[244,70,'#fff0c4'],[24,180,'#ffb3ad'],[134,180,'#fff0c4'],[244,180,KY]].forEach(([x,y,c],i)=>{g.fillStyle=c;g.fillRect(x,y,94,94);g.fillStyle='rgba(40,20,10,.55)';for(let j=0;j<3;j++)g.fillRect(x+12,y+20+j*20,66-j*13,6)});g.strokeStyle='#3d6db3';g.lineWidth=6;g.beginPath();g.moveTo(370,250);g.lineTo(410,190);g.lineTo(440,215);g.lineTo(490,120);g.stroke()});
 k3('kilap',H,-3.35,.72,-1.535,1.42,.86,.03);bidang(pn,-3.35,1.15,-1.51,1.36,.8);monstera(-3.95,1.3,.85)}
/* Penjualan */
{const tv=gambar(640,360,(g,w,h)=>{g.fillStyle='#17191d';g.fillRect(0,0,w,h);g.fillStyle='#fff';g.font='700 40px '+HRF;g.fillText('Omzet per outlet',28,58);[.95,.9,.86,.8,.72,.6,.5,.45,.4,.34,.28].forEach((v,i)=>{g.fillStyle=i===3||i===4?'#ff5148':KY;g.fillRect(30+i*54,330-v*232,38,v*232)})});
 k3('kilap',H,3.0,.62,-1.525,1.75,1.0,.05);bidang(tv,3.0,1.12,-1.495,1.68,.94,0,{nyala:1});k3('kilap',KAYU2,1.25,0,-1.33,.62,.72,.36);teduh(1.25,-1.3,1,.75);[0,1,2,3].forEach(i=>gelas(1.05+i*.135,.72,-1.33,[M,'#d9a56b','#8fbf6a','#f1b04c'][i]));pot(3.95,1.35,.85)}
/* Jadwal */
{const hr0=sekarang(),BLN=['Januari','Februari','Maret','April','Mei','Juni','Juli','Agustus','September','Oktober','November','Desember'],nHr=new Date(hr0.getFullYear(),hr0.getMonth()+1,0).getDate(),aw=(new Date(hr0.getFullYear(),hr0.getMonth(),1).getDay()+6)%7;const kl=gambar(512,360,(g,w,h)=>{g.fillStyle='#fff';g.fillRect(0,0,w,h);g.fillStyle=M;g.fillRect(0,0,w,70);g.fillStyle='#fff';g.font='700 42px '+HRF;g.fillText(BLN[hr0.getMonth()]+' '+hr0.getFullYear(),24,50);g.font='600 25px '+HRF;for(let i=0;i<nHr;i++){const c=(i+aw)%7,q=(i+aw)/7|0,x=18+c*69,y=84+q*46;g.fillStyle=i===hr0.getDate()-1?KY:c===6?'#ffd9d5':'#f1ebe4';g.fillRect(x,y,61,40);g.fillStyle='#3a3230';g.fillText(i+1,x+9,y+28)}});
 k3('kilap',H,6.6,.62,-1.53,1.42,.98,.03);bidang(kl,6.6,1.11,-1.507,1.36,.93);k3('logam','#c9cdd1',4.95,0,-1.25,.04,1.35,.04);k3('logam','#c9cdd1',4.95,1.33,-1.25,.7,.03,.03);[-.24,0,.24].forEach((d,i)=>{k3('doff',i===1?H:M,4.95+d,.72,-1.25,.2,.55,.07);k3('doff','#fff',4.95+d,.92,-1.21,.06,.07,.01)});teduh(4.95,-1.25,1,.6);pot(7.4,1.35,.85)}
/* Sistem */
const led=[];{for(const x of [-7.35,-6.72,-6.09]){k3('kilap','#202226',x,0,3.78,.56,1.5,.6);for(let i=0;i<7;i++){k3('logam','#53575d',x,.12+i*.19,4.09,.48,.14,.02);led.push([x-.17,.19+i*.19,4.105],[x-.11,.19+i*.19,4.105]);k3('doff','#0f1012',x+.09,.17+i*.19,4.103,.2,.04,.005)}}teduh(-6.72,3.85,2.4,1.1);monitor(RUANG.sistem.mx+.42,.765,RUANG.sistem.mz+.14,PI-.32,LY.sistem,.5);pot(-7.42,6.3,.75,KY)}
/* Pemasaran */
{const ps=gambar(300,400,(g,w,h)=>{g.fillStyle=M;g.fillRect(0,0,w,h);g.fillStyle='#fff';g.beginPath();g.moveTo(88,130);g.lineTo(212,130);g.lineTo(194,318);g.lineTo(106,318);g.fill();g.fillRect(76,108,148,24);g.fillStyle=M;g.fillRect(100,190,100,56);g.fillStyle='#fff';g.font='700 40px '+HRF;g.textAlign='center';g.fillText('Kopi Daily',150,68);g.fillText('30 cup',150,372)});
 k3('kilap',H,6.15,.5,3.47,.86,1.08,.02);bidang(ps,6.15,1.04,3.485,.8,1.03);k3('doff','#e9ddd0',7.2,0,3.75,.95,1.55,.03,-.0);k3('doff','#e9ddd0',7.2,.0,4.1,.95,.02,.75);
 const x=7.25,z=5.1;tb('kilap',H,x,.3,z,.016,.016,1.0,8);for(let i=0;i<3;i++)E.kilap.push(b(cyl(.014,.014,.6,6),H,{x:x+Math.sin(i*2.1)*.16,y:.28,z:z+Math.cos(i*2.1)*.16,rx:-Math.cos(i*2.1)*.6,rz:Math.sin(i*2.1)*.6}));E.nyala.push(b(cincin(.21,.028,30),'#fff6e6',{x,y:1.46,z,ry:-.5}));k3('kilap',H,x,1.36,z,.1,.2,.02,-.5);teduh(x,z,.8,.8);k3('kilap','#3a3d42',RUANG.pasar.mx-.1,.765,RUANG.pasar.mz+.2,.16,.12,.11,.4);tb('kilap',H,RUANG.pasar.mx-.1,.79,RUANG.pasar.mz+.3,.045,.045,.1,14,{rx:PI/2})}
/* Ruang owner: dua meja, dua kursi */
const OW={owner1:{mx:-2.15,mz:-5.0,kz:-5.85},owner2:{mx:2.15,mz:-5.0,kz:-5.85}};
{bidang(karpet('#a50a10',(g,w)=>{g.strokeStyle='#f2d9a8';g.lineWidth=10;g.strokeRect(24,24,w-48,w-48);g.lineWidth=3;g.strokeRect(42,42,w-84,w-84)}),0,.011,-4.55,7.4,2.1,0,{rx:-PI/2,kasar:.95});
 for(const n in OW){const o=OW[n],x=o.mx,z=o.mz,s=n==='owner1'?-1:1;E.kilap.push(b(bulatKotak(2.0,.82,.06,.08),'#4a2d1b',{x,y:.72,z}));k3('doff','#5b3822',x,.06,z+.1,1.78,.66,.5);k3('doff','#6d452b',x,.14,z+.36,1.62,.48,.02);k3('logam','#d8b36a',x,.38,z+.375,.5,.012,.01);for(const e of [-1,1])k3('doff','#4a2d1b',x+e*.86,0,z-.02,.1,.72,.7);teduh(x,z,2.7,1.6);
  const nama=gambar(256,72,(g,w,h)=>{g.fillStyle='#1b1b1d';g.fillRect(0,0,w,h);g.strokeStyle='#d8b36a';g.lineWidth=5;g.strokeRect(5,5,w-10,h-10);g.fillStyle='#fff';g.font='700 46px '+HRF;g.textAlign='center';g.fillText(OWN[n==='owner1'?0:1],w/2,53)});k3('kilap',H,x,.78,z+.3,.52,.15,.05,0,-.25);bidang(nama,x,.862,z+.336,.5,.14,0,{rx:-.25});
  monitor(x+s*.62,.78,z+.02,PI-s*.45,LY.jual,.56);k3('kilap','#2a2a2d',x,.78,z-.16,.42,.02,.14);gelas(x-s*.5,.78,z+.02,'#fff');kertas(x-s*.72,.78,z-.06,.2,4);tb('logam','#d8b36a',x+s*.82,.78,z+.2,.07,.08,.015,16);tb('logam','#d8b36a',x+s*.82,.79,z+.2,.01,.01,.3,8);E.nyala.push(b(cyl(.06,.11,.12,18),'#ffe6b0',{x:x+s*.82,y:1.12,z:z+.2}));
  o.kursi=buatKursi(x,o.kz,'#2a1a14',1)}
 k3('kilap',KAYU2,0,0,-6.72,1.7,.5,.42);teduh(0,-6.6,2.2,1);pot(-.62,-6.7,.01);[[-.5,.2,M],[-.25,.26,'#d8b36a'],[.4,.22,H],[.6,.16,'#d8b36a']].forEach(([x,h,c])=>tb('kilap',c,x,.5,-6.7,.05,.06,h,14));monstera(-3.9,-3.75,.95);monstera(3.9,-3.75,.95)}
/* Lobi dan pantry */
{const kr=(x,z,w,ry)=>{const c=Math.cos(ry),s=Math.sin(ry),P=(o,wr,dx,y,dz,W,Hh,D)=>k3(o,wr,x+dx*c+dz*s,y,z-dx*s+dz*c,W,Hh,D,ry);P('doff',M,0,.14,0,w,.26,.72);P('doff',M,0,.14,-.3,w,.66,.18);P('doff',MT,-w/2+.09,.14,0,.18,.44,.74);P('doff',MT,w/2-.09,.14,0,.18,.44,.74);const n=Math.round(w/.75);for(let i=0;i<n;i++)P('doff','#d61a20',-w/2+.2+(w-.4)*(i+.5)/n,.38,.05,(w-.46)/n,.13,.56);for(const e of [-1,1])P('kilap',H,e*(w/2-.12),0,.2,.06,.14,.06);teduh(x,z,w+.6,1.35,ry)};
 kr(2.75,6.2,2.0,PI);kr(3.8,4.75,1.5,-PI/2);E.kilap.push(b(cyl(.42,.42,.04,28),'#c99867',{x:2.6,y:.4,z:5.0}));tb('kilap',H,2.6,0,5.0,.03,.03,.4,10);tb('kilap',H,2.6,0,5.0,.24,.24,.02,20);teduh(2.6,5.0,1.2,1.2);gelas(2.5,.42,4.95);kertas(2.75,.42,5.08,.5,2);bidang(karpet('#d8cdc1',(g,w)=>{g.strokeStyle=M;g.lineWidth=9;g.beginPath();g.arc(w/2,w/2,w/2-30,0,7);g.stroke()}),2.75,.013,5.1,2.5,2.1,0,{rx:-PI/2,kasar:.95});
 /* bar kopi */
 k3('doff',M,-2.95,0,4.35,2.1,.86,.55);k3('kilap','#c99867',-2.95,.86,4.35,2.24,.05,.68);for(let i=0;i<9;i++)for(let j=0;j<3;j++)k3('doff',(i+j)%2?'#fff':H,-3.83+i*.22,.1+j*.22,4.632,.22,.22,.01);teduh(-2.95,4.4,2.8,1.3);
 k3('logam','#cfd3d6',-3.5,.91,4.3,.52,.36,.38);k3('kilap',H,-3.5,1.27,4.3,.54,.03,.4);k3('kilap',H,-3.5,.93,4.5,.4,.02,.12);tb('logam','#aeb3b8',-3.6,1.06,4.52,.025,.025,.06,10);tb('logam','#aeb3b8',-3.4,1.06,4.52,.025,.025,.06,10);
 for(const [x,z] of [[-2.75,4.3],[-2.42,4.36]]){tb('logam','#d9dcdf',x,.93,z,.075,.095,.13,8);tb('logam','#d9dcdf',x,1.06,z,.1,.07,.13,8);tb('kilap',H,x,1.19,z,.018,.018,.035,8);k3('kilap',H,x+.13,1.02,z,.03,.13,.03);k3('kilap',H,x,.91,z,.24,.02,.24)}[0,1,2,3].forEach(i=>gelas(-2.1-i*.001,.91+i*.0,4.18+i*.11,i%2?'#fff':M));
 for(const x of [-3.5,-2.9,-2.3]){tb('kilap',H,x,0,5.2,.02,.02,.62,10);tb('kilap',H,x,0,5.2,.17,.17,.02,18);tb('doff',M,x,.6,5.2,.17,.16,.07,20);teduh(x,5.2,.6,.6)}
 monstera(-3.9,6.35,1);monstera(1.35,6.4,.8);k3('doff','#6b1a1c',0,.0,11.0,1.74,.02,.74);
 const ks=gambar(640,256,(g,w,h)=>{g.fillStyle='#8d1216';g.fillRect(0,0,w,h);for(let i=0;i<5000;i++){g.fillStyle=acak()>.5?'rgba(255,255,255,.05)':'rgba(0,0,0,.09)';g.fillRect(acak()*w,acak()*h,2,4)}g.strokeStyle='#fff';g.lineWidth=7;g.strokeRect(18,18,w-36,h-36);g.fillStyle='#fff';g.font='700 138px '+HRF;g.textAlign='center';g.textBaseline='middle';g.fillText('Welcome',w/2,h*.53)});bidang(ks,0,.026,11.0,1.66,.664,0,{rx:-PI/2,kasar:.95})}
/* gerobak di depan kantor */
{const x=-4.7,z=15.0;k3('doff','#4a4542',0,-.32,15.0,16.1,.3,1.3);k3('doff','#5a5451',0,-.02,15.0,16.1,.02,1.3);k3('kilap',M,x,.32,z,1.7,.62,.66);k3('kilap','#fff',x,.94,z,1.8,.05,.76);for(const s of [-1,1]){for(const d of [-.3,.3])k3('logam','#d5d8db',x+s*.82,.95,z+d,.035,.95,.035);tb('doff',H,x+s*.52,.02,z+.34,.2,.2,.07,20,{rx:PI/2,y:.2});tb('logam','#c9cdd1',x+s*.52,.02,z+.38,.08,.08,.05,14,{rx:PI/2,y:.2})}for(let i=0;i<9;i++)E.doff.push(b(box(.21,.035,1.0),i%2?'#fff':M,{x:x-.84+i*.21,y:1.95,z:z+.02,rx:.12}));tb('logam','#d9dcdf',x-.5,.99,z,.07,.09,.12,8);tb('logam','#d9dcdf',x-.5,1.11,z,.095,.065,.12,8);[0,1,2,3].forEach(i=>gelas(x-.05+i*.15,.99,z+.08,['#fff',M,'#fff',KY][i]));teduh(x,z,2.4,1.3);pot(1.75,14.9,.8,H);pot(-1.75,14.9,.8,H)}
/* teras: meja kecil dan pagar tanaman */
{for(const [x,z] of [[-6.3,12.75],[-3.2,12.75]]){E.kilap.push(b(cyl(.4,.4,.04,26),'#c99867',{x,y:.62,z}));tb('kilap',H,x,0,z,.03,.03,.62,10);tb('kilap',H,x,0,z,.24,.24,.02,20);teduh(x,z,1.2,1.2);gelas(x-.12,.64,z+.06,M);gelas(x+.14,.64,z-.08,'#fff');for(const d of [-.62,.62]){if(x+d>7.5)continue;tb('kilap',H,x+d,0,z+.1,.02,.02,.42,10);tb('kilap',H,x+d,0,z+.1,.16,.16,.02,18);tb('doff',M,x+d,.4,z+.1,.17,.16,.07,20);teduh(x+d,z+.1,.6,.6)}}
 const pagar=(x,z,w,d)=>{k3('doff',H,x,0,z,w,.26,d);const n=Math.round(Math.max(w,d)/.34);for(let i=0;i<n;i++){const u=(i+.5)/n-.5;E.doff.push(b(new T.IcosahedronGeometry(1,1),['#3b8d53','#2f7a46','#4f9a5a'][i%3],{x:x+(w>d?u*w:0),y:.36,z:z+(w>d?0:u*d),sx:.2,sy:.17,sz:.18,ry:i}))}teduh(x,z,w+.4,d+.4)};pagar(-6.55,13.9,2.2,.26);pagar(-2.6,13.9,2.2,.26);pagar(-7.66,12.7,.24,2.1)}
/* Ruang PS: dua kursi main, layar gede di dinding, TV di depannya */
const PM={ps1:{mx:-6.0,kz:9.6},ps2:{mx:-3.9,kz:9.6}},lyC=document.createElement('canvas');lyC.width=480;lyC.height=256;const lyT=new T.CanvasTexture(lyC);lyT.encoding=T.sRGBEncoding;lyT.generateMipmaps=false;lyT.minFilter=T.LinearFilter;
{const x=RUANG.ps.mx;bidang(karpet('#3f3f48',(g,w)=>{g.strokeStyle=M;g.lineWidth=16;g.strokeRect(24,24,w-48,w-48);g.strokeStyle='rgba(255,255,255,.55)';g.lineWidth=4;g.strokeRect(46,46,w-92,w-92)}),x,.011,10.05,4.0,2.1,0,{rx:-PI/2,kasar:.95});
 k3('kilap','#0e0f12',x,.56,8.2,2.42,1.3,.05);bidang(lyT,x,1.21,8.235,2.32,1.21,0,{nyala:1});k3('nyala','#ff4a3d',x,.49,8.185,2.42,.03,.02);k3('nyala','#ff4a3d',-5.2,.12,8.185,5.1,.025,.02);
 k3('kilap',KAYU2,x,0,11.05,2.0,.34,.42);k3('doff','#5b3822',x,.05,11.265,1.84,.24,.02);k3('kilap','#17181c',x,.34,11.07,.42,.02,.24);k3('kilap','#17181c',x,.35,11.09,.09,.14,.05);k3('kilap','#17181c',x,.46,11.07,1.36,.76,.045);k3('doff','#24262b',x,.6,11.098,.8,.4,.02);
 k3('kilap','#f4f4f4',x+.76,.34,11.02,.035,.3,.24);k3('kilap','#101114',x+.795,.34,11.02,.035,.28,.22);k3('kilap','#f4f4f4',x+.83,.34,11.02,.035,.3,.24);k3('nyala','#86baff',x+.795,.36,11.132,.02,.24,.004);teduh(x,11.05,2.6,1);
 PM.ps1.kursi=buatKursi(PM.ps1.mx,PM.ps1.kz,M,1);PM.ps2.kursi=buatKursi(PM.ps2.mx,PM.ps2.kz,'#3a3b42',1);
 const puf=(x,z,w)=>{E.doff.push(b(bola(.42,22),w,{x,y:.22,z,sy:.6}),b(bola(.3,20),w,{x:x-.08,y:.44,z:z-.06,sy:.62}));teduh(x,z,1.3,1.3)};puf(-7.15,10.75,M);puf(-3.0,11.0,'#ffcf5a');
 for(const y of [0,.42,.84,1.24])k3('kilap',KAYU2,-7.6,y,9.05,.28,.035,1.35);for(const z of [8.38,9.72])k3('kilap',KAYU2,-7.6,0,z,.28,1.26,.035);for(let r=0;r<3;r++)for(let i=0;i<13;i++)if((i*7+r*3)%11>1)k3('doff',['#3d6db3','#f4efe8',M,'#2b2c31',KY,'#3d6db3','#5a9a63'][(i*3+r*2)%7],-7.58,.035+r*.42,8.5+i*.088,.2,.27+(i%3)*.02,.06);teduh(-7.55,9.05,.9,1.8);
 k3('kilap',M,-3.12,0,8.44,.5,.74,.46);k3('kilap','#fff',-3.12,.5,8.675,.44,.012,.006);k3('logam','#d5d8db',-2.94,.3,8.69,.025,.16,.02);teduh(-3.12,8.45,1,.9);gelas(-3.26,.74,8.42,'#fff');gelas(-3.06,.74,8.5,M);tb('doff',KY,-2.98,.74,8.34,.07,.05,.05,16);
 const neon=gambar(320,208,(g,w,h)=>{g.lineCap='round';g.lineJoin='round';const gb=()=>{g.beginPath();g.moveTo(96,56);g.lineTo(224,56);g.bezierCurveTo(276,56,302,120,292,158);g.bezierCurveTo(284,184,250,176,226,138);g.lineTo(94,138);g.bezierCurveTo(70,176,36,184,28,158);g.bezierCurveTo(18,120,44,56,96,56);g.stroke()};const isi=()=>{gb();g.beginPath();g.moveTo(92,78);g.lineTo(92,114);g.moveTo(74,96);g.lineTo(110,96);g.stroke();for(const [x,y] of [[228,80],[228,112],[212,96],[244,96]]){g.beginPath();g.arc(x,y,3,0,7);g.stroke()}};g.shadowColor='#ff3b30';g.shadowBlur=26;g.strokeStyle='#ff5a4f';g.lineWidth=9;isi();isi();g.shadowBlur=0;g.strokeStyle='#ffe3df';g.lineWidth=4;isi()});
 {const m=new T.Mesh(new T.PlaneGeometry(1.2,.78),new T.MeshBasicMaterial({map:neon,transparent:true,toneMapped:false,depthWrite:false}));m.position.set(-6.95,1.4,8.19);S.add(m)}
 pot(-1.68,11.12,.7,M)}

/* Ruang meeting: owner di ujung meja, tim di kiri dan kanan, TV LED di belakang owner */
const KR={},tvC=document.createElement('canvas');tvC.width=768;tvC.height=336;const tvT=new T.CanvasTexture(tvC);tvT.encoding=T.sRGBEncoding;tvT.generateMipmaps=false;tvT.minFilter=T.LinearFilter;
{const q=RUANG.rapat,cx=q.mx,za=9.0,zb=13.76,zt=(za+zb)/2,pj=zb-za;
 bidang(karpet('#e4dacf',(g,w)=>{g.strokeStyle=M;g.lineWidth=11;g.strokeRect(22,22,w-44,w-44)}),cx,.009,11.36,4.5,5.2,0,{rx:-PI/2,kasar:.95});
 E.kilap.push(b(bulatKotak(1.9,pj,.06,.5),'#c08a55',{x:cx,y:.71,z:zt}),b(bulatKotak(1.94,pj+.04,.02,.52),'#5b3822',{x:cx,y:.69,z:zt}));k3('kilap',H,cx,.77,zt,.34,.006,pj-1.5);
 for(const z of [za+.85,zb-.85]){k3('kilap','#2b2320',cx,0,z,1.0,.7,.12);k3('kilap','#2b2320',cx,0,z,1.2,.04,.4)}teduh(cx,zt,3.0,pj+1.1);
 tb('kilap',H,cx,.776,zt,.13,.16,.035,22);tb('nyala','#63e28c',cx,.812,zt+.08,.012,.012,.004,10);
 const isi=[];['owner1','uang','jual','hr','ps1'].forEach((k,i)=>isi.push([k,cx-1.44,9.3+i*1.03,.86]));['owner2','gudang','pasar','sistem','ps2'].forEach((k,i)=>isi.push([k,cx+1.44,9.3+i*1.03,-.86]));
 for(const [i,[k,x,z,a]] of isi.entries()){const bos=i%5===0,s=x<cx?-1:1,ks=buatKursi(x,z,bos?'#2a1a14':i%2?H:M,0);ks.rotation.y=a;KR[k]={duduk:{x,z},kursi:ks,arah:a,samping:{x:x+s*.36,z:z+.5}};
  const mx=cx+s*.6,mz=z+.1;if(i%3){kertas(mx,.772,mz,a+.1,2);k3('kilap',i%2?M:'#3d6db3',mx+.02,.775,mz+.2,.02,.012,.15,a+.5)}else{k3('kilap','#2a2a2d',mx,.772,mz,.34,.014,.24,a);k3('kilap','#2a2a2d',mx+Math.sin(a)*.16,.78,mz+Math.cos(a)*.16,.34,.22,.014,a,.25);}
  gelas(mx-s*.02,.772,mz-.26,i%2?'#fff':M)}
 k3('kilap','#0d0e11',cx,1.15,8.21,3.5,1.6,.06);for(const d of [-1.2,1.2])k3('kilap','#0d0e11',cx+d,1.55,8.13,.12,1.0,.08);bidang(tvT,cx,1.95,8.25,3.4,1.4875,0,{nyala:1});k3('nyala','#ff4a3d',cx,1.1,8.2,3.5,.022,.02);k3('nyala','#ff4a3d',5.1,.12,8.185,5.3,.022,.02);
 monstera(7.42,13.72,.85);pot(1.62,13.75,.85);k3('kilap',KAYU2,7.45,0,8.42,.5,.6,.42);[0,1,2].forEach(i=>gelas(7.32+i*.13,.6,8.42+(i%2)*.06,[M,'#fff',KY][i]));teduh(7.45,8.45,.9,.8)}
/* yang tampil di TV: baris atas nama dan jenisnya, di bawahnya kalimat bahasan. Angka diberi warna kuning */
function tv(o={}){tv.o=o;const g=tvC.getContext('2d'),w=768,h=336;g.fillStyle='#14161b';g.fillRect(0,0,w,h);g.fillStyle='#c8080f';g.fillRect(0,0,w,66);g.textBaseline='middle';g.fillStyle='#fff';g.font='700 40px '+HRF;g.textAlign='left';g.fillText(o.atas||'Ruang meeting',26,35);if(o.kanan){g.textAlign='right';g.fillStyle=KY;g.fillText(o.kanan,w-26,35)}
 const kata=String(o.teks||'Belum ada meeting').split(/\s+/);let u=78,baris;for(;u>=34;u-=4){g.font=`700 ${u}px ${HRF}`;baris=[];let b0='';for(const k of kata){const c=b0?b0+' '+k:k;if(g.measureText(c).width>w-56&&b0){baris.push(b0);b0=k}else b0=c}baris.push(b0);if(baris.length*u*1.1<=h-66-36&&baris.every(x=>g.measureText(x).width<=w-52))break}
 g.textAlign='left';let y=66+(h-66)/2-(baris.length-1)*u*.55+2;for(const x of baris){let px=28;for(const k of x.split(' ')){g.fillStyle=/\d/.test(k)?'#ffd45e':'#fff';g.fillText(k,px,y);px+=g.measureText(k+' ').width}y+=u*1.1}tvT.needsUpdate=true;perlu=1}

/* papan nama ruangan di lantai dekat pintu */
const NM={uang:'Finance',hr:'HR',gudang:'Warehouse',kepala:'Kepala kantor',jual:'Kepala Penjualan',tim:'Jadwal',sistem:'Sistem',pasar:'Kepala Pemasaran',kamu:'Ruang owner',ps:'Ruang PS',rapat:'Ruang meeting'};
document.fonts?.load?.('700 60px "Barlow Semi Condensed"').catch(()=>{}).finally(()=>{for(const k in NM){const q=RUANG[k],lebar=k==='kamu'?2.6:Math.min(2.0,.62+NM[k].length*.13),t=gambar(512,Math.round(512*.36/lebar*1),(g,w,h)=>{g.fillStyle='#1b1b1d';g.beginPath();g.roundRect?.(0,0,w,h,h*.22);if(!g.roundRect)g.rect(0,0,w,h);g.fill();g.fillStyle='#fff';g.textAlign='center';g.textBaseline='middle';g.font=`700 ${Math.min(h*.72,w/NM[k].length*1.75)}px ${HRF}`;g.fillText(NM[k],w/2,h*.54)});
 const x=k==='kamu'?0:k==='ps'?-2.62:q.utara?q.mx-.05:q.mx+.0,z=k==='ps'?9.35:k==='rapat'?q.z1-.26:q.z1-.42;bidang(t,x,.02,z,lebar,.36,0,{rx:-PI/2,bening:1,kasar:.5})}perlu=1});

/* logo di dinding owner */
const siapLogo=new Promise(ok=>new T.TextureLoader().load('moka/logo.webp',t=>{t.encoding=T.sRGBEncoding;t.anisotropy=8;const m=new T.Mesh(new T.PlaneGeometry(1.75,1.167),new T.MeshBasicMaterial({map:t,transparent:true,toneMapped:false}));m.position.set(0,1.62,-6.9);S.add(m);const cahaya=new T.PointLight('#ff8a7a',.55,3.6,2);cahaya.position.set(0,1.7,-6.3);S.add(cahaya);ok(t)},undefined,()=>ok(null)));

k3('kilap','#111214',-6.72,1.5,3.95,1.12,.44,.1,0,-.3);
/* satukan perabot */
const pasang=(a,m,bay=1)=>{if(!a.length)return;const x=new T.Mesh(gabung(a),m);x.castShadow=!!bay;x.receiveShadow=true;S.add(x);return x};
pasang(E.doff,matDoff);pasang(E.kilap,matKilap);pasang(E.logam,matLogam);pasang(E.nyala,matNyala,0);
const mKaca=pasang(kacaB,new T.MeshStandardMaterial({color:'#dff0f2',transparent:true,opacity:.17,roughness:.04,metalness:.1,envMapIntensity:1.5,depthWrite:false}),0);mKaca.renderOrder=5;
const mBay=(t)=>new T.MeshBasicMaterial({map:t,transparent:true,depthWrite:false,polygonOffset:true,polygonOffsetFactor:-1});
{const a=pasang(aoB,mBay(bayangT),0);a.receiveShadow=false;a.renderOrder=1;const c=pasang(aoT,mBay(tepiT),0);c.receiveShadow=false;c.renderOrder=1}
const lampu=new T.InstancedMesh(new T.BoxGeometry(.03,.03,.01),new T.MeshBasicMaterial({toneMapped:false}),led.length);led.forEach((p,i)=>lampu.setMatrixAt(i,new T.Matrix4().makeTranslation(...p)));S.add(lampu);const WL=['#63e28c','#63e28c',KY,'#ff5148'].map(c=>new T.Color(c));
const kedipLampu=()=>{for(let i=0;i<led.length;i++)lampu.setColorAt(i,Math.random()<.12?WL[3].clone().multiplyScalar(.2):WL[(i*7)%13===0?2:0]);lampu.instanceColor.needsUpdate=true};kedipLampu();

/* ---------- Jam dinding: jarumnya ikut waktu di perangkat yang membuka ---------- */
const jamT=gambar(256,256,(g,w)=>{g.fillStyle='#fdfbf8';g.fillRect(0,0,w,w);g.translate(128,128);for(let i=0;i<60;i++){g.save();g.rotate(i*PI/30);g.fillStyle=i%5?'#a39a94':'#1d1d1f';g.fillRect(i%5?-1.2:-4,-118,i%5?2.4:8,i%5?8:20);g.restore()}g.fillStyle='#1d1d1f';g.font='700 44px '+HRF;g.textAlign='center';g.textBaseline='middle';[['12',0,-76],['3',80,2],['6',0,80],['9',-80,2]].forEach(a=>g.fillText(...a))});
const JAM=[[1.52,1.98,-6.92,.3,0],[4.93,2.02,-6.93,.19,0],[-5.18,1.18,-6.93,.19,0],[-1.42,1.2,-1.53,.25,0],[1.6,1.24,-1.53,.21,0],[5.52,1.24,-1.53,.21,0],[-7.73,1.08,.35,.24,PI/2],[-3.12,1.5,8.17,.21,0]].map(([x,y,z,s,ry])=>new T.Matrix4().compose(new T.Vector3(x,y,z),new T.Quaternion().setFromEuler(new T.Euler(0,ry,0)),new T.Vector3(s,s,s)));
const jamI=(g,m)=>{const i=new T.InstancedMesh(g,m,JAM.length);JAM.forEach((a,n)=>i.setMatrixAt(n,a));S.add(i);return i};
jamI(new T.CylinderGeometry(1.15,1.15,.2,32).rotateX(PI/2).translate(0,0,.08),new T.MeshStandardMaterial({color:H,roughness:.4})).castShadow=true;jamI(new T.CircleGeometry(1,36).translate(0,0,.19),new T.MeshStandardMaterial({map:jamT,roughness:.6,emissive:'#fff',emissiveMap:jamT,emissiveIntensity:.18}));
const jarum=[[.12,.52,.21,H],[.08,.8,.235,H],[.04,.86,.255,M]].map(([w,l,z,c])=>jamI(new T.BoxGeometry(w,l+.14,.02).translate(0,l/2-.07,z),new T.MeshBasicMaterial({color:c,toneMapped:false})));
const putarJ=new T.Matrix4(),hasilJ=new T.Matrix4();
const digC=document.createElement('canvas');digC.width=256;digC.height=96;const digT=new T.CanvasTexture(digC);digT.encoding=T.sRGBEncoding;
{const m=new T.Mesh(new T.PlaneGeometry(1.02,.36),new T.MeshBasicMaterial({map:digT,toneMapped:false}));m.position.set(-6.72,1.735,4.012);m.rotation.x=-.3;S.add(m)}
let menitL=-1;function jalanJam(){const d=sekarang(),dt=d.getSeconds(),m=d.getMinutes()+dt/60,j=d.getHours()%12+m/60;[j*PI/6,m*PI/30,dt*PI/30].forEach((a,i)=>{putarJ.makeRotationZ(-a);JAM.forEach((q,n)=>jarum[i].setMatrixAt(n,hasilJ.multiplyMatrices(q,putarJ)));jarum[i].instanceMatrix.needsUpdate=true});
 if(d.getMinutes()!==menitL){menitL=d.getMinutes();const g=digC.getContext('2d');g.fillStyle='#0b0c0e';g.fillRect(0,0,256,96);g.fillStyle='#ff5a4f';g.font='700 84px '+HRF;g.textAlign='center';g.textBaseline='middle';g.fillText(String(d.getHours()).padStart(2,'0')+'.'+String(d.getMinutes()).padStart(2,'0'),128,52);digT.needsUpdate=true;suasana(d)}perlu=1}

/* ---------- Luar kantor: trotoar, jalan, pohon, rumah. Bahannya terpisah supaya bisa gelap waktu malam ---------- */
const matLuar=new T.MeshStandardMaterial({vertexColors:true,roughness:.92,envMapIntensity:.55});const LU=[],aoL=[];
const kl=(w,x,y,z,W,Hh,D,ry=0)=>LU.push(b(box(W,Hh,D),w,{x,y:y+Hh/2,z,ry})),tedL=(x,z,w,d,y=-.3)=>aoL.push(b(new T.PlaneGeometry(1,1).rotateX(-PI/2),'#fff',{x,y:y+aoL.length*.0002,z,sx:w,sz:d}));
const rumputT=gambar(256,256,(g,w)=>{g.fillStyle='#8fae63';g.fillRect(0,0,w,w);for(let i=0;i<2600;i++){g.fillStyle=['rgba(60,100,40,.16)','rgba(190,210,120,.16)','rgba(90,130,60,.14)'][i%3];g.fillRect(acak()*w,acak()*w,2+acak()*3,2+acak()*5)}},1);rumputT.repeat.set(34,34);
const matRumput=new T.MeshStandardMaterial({map:rumputT,roughness:1,envMapIntensity:.4});{const g=new T.Mesh(new T.PlaneGeometry(170,170).rotateX(-PI/2),matRumput);g.position.y=-.345;g.receiveShadow=true;S.add(g)}
kl('#d3c8bb',0,-.38,4,20.2,.06,25.3);for(let i=-9;i<=9;i+=1.5){kl('#b9ada0',i,-.322,4,.03,.004,25.3)}for(let i=-8;i<=16.3;i+=1.5)kl('#b9ada0',0,-.322,i,20.2,.004,.03);
kl('#e8e2d8',0,-.4,9.55+GS,170,.1,.3);kl('#53555b',0,-.4,12.4+GS,170,.075,5.4);kl('#e8e2d8',0,-.4,15.25+GS,170,.1,.3);kl('#cbbfb1',0,-.4,16.3+GS,170,.08,1.8);
for(let i=-26;i<=26;i++)if(Math.abs(i*3)>3.5)kl('#f3eee4',i*3,-.324,12.4+GS,1.5,.004,.13);for(let i=0;i<8;i++)kl('#f3eee4',0,-.324,10.05+GS+i*.67,2.6,.004,.36);
const pohon=(x,z,s=1)=>{const h=['#4f8a4b','#5d9a52','#417a46'][acak()*3|0];LU.push(b(cyl(.1*s,.15*s,1.5*s,8),'#7a5537',{x,y:-.33+.75*s,z}));[[0,2.1,0,.95],[.45,1.75,.25,.7],[-.42,1.8,-.2,.72]].forEach(([a,y,c,q])=>LU.push(b(new T.IcosahedronGeometry(1,1),h,{x:x+a*s,y:y*s-.33,z:z+c*s,sx:q*s,sy:q*s*.92,sz:q*s,ry:acak()*3})));tedL(x+.2*s,z,2.9*s,2.7*s)};
const rumah=(x,z,w,d,h,c,a)=>{kl(c,x,-.34,z,w,h,d);LU.push(b(new T.CylinderGeometry(.02,.7072,1,4,1).rotateY(PI/4),a,{x,y:h-.34+.55,z,sx:w*1.14,sy:1.1,sz:d*1.16}));for(let i=-1;i<=1;i++)kl('#5c7f97',x+i*w*.28,.35,z+d/2,w*.15,.6,.03);tedL(x,z,w*1.4,d*1.45)};
[[-15,-15,6,4.4,2.6,'#f0e4d2','#b5533a'],[-6.4,-16,5.4,4.2,3,'#e9d9c2','#9c4630'],[2.4,-15.4,5.8,4.4,2.5,'#f4ebdd','#b5533a'],[10.8,-16,5.6,4.4,3.1,'#e3d3bd','#8d4431'],[19.5,-13,5.6,4.6,2.7,'#f0e4d2','#a94c36'],[-21,-4,5,5.4,2.8,'#efe0ca','#a94c36'],[21.5,-1,5,5.6,2.6,'#f4ebdd','#9c4630'],[-20,5.4,4.8,4.4,2.5,'#e9d9c2','#b5533a'],[-13,22,6,4.4,2.6,'#f4ebdd','#b5533a'],[-3.6,23,5.4,4.4,3,'#efe0ca','#9c4630'],[5.4,22.2,6,4.4,2.6,'#e9d9c2','#a94c36'],[14.6,23,5.6,4.4,3,'#f0e4d2','#b5533a']].forEach(([x,z,...q])=>rumah(x,z>15?z+GS:z,...q));
[[-12.2,-9.5,1.25],[-9,-11,1.05],[-3.2,-11.4,1.15],[1.9,-10.9,.95],[6.4,-11.5,1.2],[11.6,-10,1.15],[-13.6,-3.6,1.1],[-12.4,1.6,1.25],[-13.4,6.8,1],[13.2,-4.6,1.2],[12.6,1.4,1.05],[13.8,6.6,1.2],[-17,-9.6,1.1],[17,-7.4,1.05],[16.4,3.6,1.1],[-9.6,18.7,1.1],[-1,18.9,1],[4.6,18.6,1.15],[10.2,18.8,1],[-16.6,18.6,1.05],[17.4,18.8,1.1],[-7.8,27.5,1.2],[1,28,1.1],[10,27.6,1.2]].forEach(([x,z,q])=>pohon(x,z>15?z+GS:z,q));
for(const s of [-1,1])for(let i=0;i<14;i++)LU.push(b(new T.IcosahedronGeometry(1,1),i%2?'#4c8248':'#588f4c',{x:s*9.75,y:-.05,z:-7.6+i*1.75,sx:.55,sy:.42,sz:.82}));
const lampuJ=[],TL=[[-9.3,8.9+GS],[9.3,8.9+GS],[-9.3,-8.4],[9.3,-8.4],[-3.4,15.6+GS],[4.8,15.6+GS]];TL.forEach(([x,z])=>{LU.push(b(cyl(.045,.06,2.9,8),'#3a3d42',{x,y:1.1,z}));kl('#3a3d42',x-Math.sign(x)*.3,2.5,z,.7,.05,.06);lampuJ.push(b(box(.36,.07,.16),'#fff',{x:x-Math.sign(x)*.55,y:2.48,z}))});
{const m=pasang(LU,matLuar);m.receiveShadow=true;const a=pasang(aoL,mBay(bayangT),0);a.receiveShadow=false;a.renderOrder=1}
const matLampu=new T.MeshBasicMaterial({color:'#e9e4da',toneMapped:false});pasang(lampuJ,matLampu,0);
const sinarT=gambar(128,128,(g,w)=>{const a=g.createRadialGradient(64,64,2,64,64,63);a.addColorStop(0,'rgba(255,205,130,.85)');a.addColorStop(.5,'rgba(255,190,110,.26)');a.addColorStop(1,'rgba(255,180,100,0)');g.fillStyle=a;g.fillRect(0,0,w,w)});
const sinarM=new T.Group();{const mt=new T.MeshBasicMaterial({map:sinarT,transparent:true,depthWrite:false,blending:T.AdditiveBlending,toneMapped:false,opacity:.62});const tambah=(x,z,w,d,y=-.29)=>{const m=new T.Mesh(new T.PlaneGeometry(w,d).rotateX(-PI/2),mt);m.position.set(x,y,z);m.renderOrder=2;sinarM.add(m)};TL.forEach(([x,z])=>tambah(x-Math.sign(x)*.5,z,6.4,6.4));tambah(0,3.9,30,36,-.285);S.add(sinarM)}
/* kendaraan yang lewat */
const mobil=[];const buatMobil=(c,z,v,x,motor)=>{const a=[];const q=(w,X,Y,Z,W,Hh,D)=>a.push(b(box(W,Hh,D),w,{x:X,y:Y+Hh/2,z:Z}));if(motor){q(c,0,.28,0,.8,.2,.16);q(H,-.15,.46,0,.42,.08,.2);q('#3d6db3',-.12,.52,0,.24,.42,.3);a.push(b(bola(.15,10),M,{x:-.08,y:1.06}));q(M,-.52,.5,0,.36,.34,.36);for(const X of [-.42,.42])a.push(b(cyl(.19,.19,.08,14),H,{x:X,y:.19,rx:PI/2}))}else{q(c,0,.24,0,2.5,.5,1.12);q(c,-.12,.72,0,1.6,.46,1.02);q('#2b3a45',-.12,.78,0,1.64,.3,.94);q('#2b3a45',-.12,.78,0,1.36,.3,1.05);q('#fff6d8',1.24,.42,.34,.04,.12,.2);q('#fff6d8',1.24,.42,-.34,.04,.12,.2);q('#d8262c',-1.24,.42,.34,.04,.12,.2);q('#d8262c',-1.24,.42,-.34,.04,.12,.2);for(const X of [-.78,.78])for(const Z of [-.54,.54])a.push(b(cyl(.24,.24,.16,16),H,{x:X,y:.24,z:Z,rx:PI/2}))}
 const m=new T.Mesh(gabung(a),matLuar);m.castShadow=true;m.position.set(x,-.325,z);m.rotation.y=v>0?0:PI;S.add(m);mobil.push({m,v})};buatMobil('#e9e4dc',11.1+GS,-3.1,-30);buatMobil('#2f7f8f',13.7+GS,3.4,18);buatMobil(M,13.6+GS,4.3,-12,1);buatMobil('#d8a531',11.2+GS,-2.7,26);
const jalanMobil=dt=>{for(const q of mobil){const p=q.m.position;p.x+=q.v*dt;if(p.x>42)p.x=-42;else if(p.x<-42)p.x=42}};

/* ---------- Suasana ikut jam: pagi, siang, sore, malam ---------- */
const SU={pagi:{s:1.05,c:'#ffe2bb',h:.34,x:.86,l:'#ffefd9',bg:'#c9dcd9',j:'#fff0da'},siang:{s:1.12,c:'#ffefd8',h:.34,x:.86,l:'#ffffff',bg:'#bcd6dc',j:'#ffffff'},sore:{s:1.04,c:'#ffd2a2',h:.33,x:.85,l:'#ffe2c6',bg:'#dcb99a',j:'#ffbe8c'},malam:{s:.74,c:'#ffdcb4',h:.25,x:.82,l:'#46558c',bg:'#121a33',j:'#2b3a68'}};let suNama='';
S.background=new T.Color('#bcd6dc');S.fog=new T.Fog('#bcd6dc',60,120);
function suasana(d){const j=d.getHours()+d.getMinutes()/60,n=j<5.25||j>=18.25?'malam':j<8?'pagi':j<16.5?'siang':'sore';if(n===suNama)return;suNama=n;const q=SU[n];surya.intensity=q.s;surya.color.set(q.c);langit.intensity=q.h;r.toneMappingExposure=q.x;for(const m of [matLuar,matRumput])m.color.set(q.l);S.background.set(q.bg);S.fog.color.set(q.bg);jdl.forEach(w=>w.material.emissive.set(q.j));matLampu.color.set(n==='malam'?'#ffe9b8':'#d9d4ca');sinarM.visible=n==='malam';perlu=1}


/* ---------- Kamera ---------- */
const lihat={yaw:-.36,pit:.92,t:new T.Vector3(0,.35,-.2),j:30},tuju={yaw:-.36,pit:.92,t:lihat.t.clone(),j:30};let fokus='',geserYaw=0,geserPit=0,zum=1,geserX=0,geserZ=0,cepat=0;const sela={atas:0,bawah:0,kanan:0},off={x:0,y:0};
const sudutB=(q,h)=>[[q.x0,0,q.z0],[q.x1,0,q.z0],[q.x0,0,q.z1],[q.x1,0,q.z1],[q.x0,h,q.z0],[q.x1,h,q.z0],[q.x0,h,q.z1],[q.x1,h,q.z1]].map(p=>new T.Vector3(...p));
const v1=new T.Vector3(),v2=new T.Vector3(),kUji=new T.PerspectiveCamera(27,1,.5,120);
function letak(c,o){v1.set(Math.sin(o.yaw)*Math.cos(o.pit),Math.sin(o.pit),Math.cos(o.yaw)*Math.cos(o.pit)).multiplyScalar(o.j).add(o.t);c.position.copy(v1);c.lookAt(o.t)}
function jarak(o,titik,isiX,isiY){kUji.aspect=kam.aspect;kUji.fov=kam.fov;kUji.updateProjectionMatrix();let a=3,z=90;for(let i=0;i<18;i++){const m=(a+z)/2;letak(kUji,{...o,j:m});kUji.updateMatrixWorld();let muat=true;for(const p of titik){v2.copy(p).project(kUji);if(Math.abs(v2.x)>isiX||Math.abs(v2.y)>isiY){muat=false;break}}if(muat)z=m;else a=m}return z}
function bidik(){const W=kanvas.clientWidth||1,Hh=kanvas.clientHeight||1,tegak=W/Hh<.85,sx=Math.max(.3,1-sela.kanan/W),sy=Math.max(.3,1-(sela.atas+sela.bawah)/Hh);if(fokus&&RUANG[fokus]){const q=RUANG[fokus],bs=q.x1-q.x0>5;tuju.yaw=(bs?-.1:q.cx>0?-.28:.24);tuju.pit=fokus==='rapat'?.64:fokus==='ps'?.7:q.z1<-3?(kumpul?.98:.64):q.z1<2?.58:.5;tuju.t.set(q.cx,.62,q.cz+.12);const mt=fokus==='rapat';tuju.j=jarak(tuju,sudutB({x0:q.x0+(mt?.85:.1),x1:q.x1-(mt?.75:.1),z0:q.z0+(mt?0:.3),z1:q.z1},mt?2.6:1.5),.97*sx,.94*sy)}
 else{tuju.yaw=tegak?-.1:-.24;tuju.pit=tegak?1.0:.8;tuju.t.set(tegak?0:.1,.1,tegak?3.5:3.7);tuju.j=jarak(tuju,(tegak?sudutB({x0:-7.9,x1:7.9,z0:-7,z1:14.1},.1):sudutB({x0:-7.9,x1:7.9,z0:-7.1,z1:14.5},.1).concat([new T.Vector3(-4,2.7,-7),new T.Vector3(4,2.7,-7),new T.Vector3(7.8,2.4,-7)])),(tegak?1.0:.98)*sx,.97*sy)}
 tuju.j/=zum;tuju.yaw+=geserYaw;tuju.pit=Math.max(.32,Math.min(1.35,tuju.pit+geserPit));const bx=9-tuju.t.x,kx=-9-tuju.t.x,bz=16.3-tuju.t.z,kz=-9-tuju.t.z;geserX=Math.max(kx,Math.min(bx,geserX));geserZ=Math.max(kz,Math.min(bz,geserZ));tuju.t.x+=geserX;tuju.t.z+=geserZ}
function ukur(){const w=kanvas.clientWidth,h=kanvas.clientHeight;if(!w||!h)return;r.setPixelRatio(dpr);r.setSize(w,h,false);kam.aspect=w/h;kam.updateProjectionMatrix();off.x=NaN;bidik();perlu=1}

/* ---------- Tokoh ---------- */
const tokoh=[],info={kepala:'',uang:'',gudang:'',jual:'',tim:'',hr:'',sistem:'',pasar:''};
function buatTokoh(k,nama){const bosnya=k==='owner1'||k==='owner2',psnya=k==='ps1'||k==='ps2',m=Moka.buat(bosnya?'hitam':k==='ps1'?'merah':k==='ps2'?'merahTopi':api.moka?.(k)||'merah',psnya);m.k=k;m.nama=nama;m.ruang=bosnya?'kamu':psnya?'ps':k;m.induk.scale.setScalar(SK);S.add(m.induk);const o=bosnya?OW[k]:psnya?PM[k]:RUANG[k];m.kursi=o.kursi;m.duduk={x:o.mx,z:o.kz};m.samping={x:bosnya?o.mx+(k==='owner1'?1.25:-1.25):psnya?o.mx+(k==='ps1'?-.8:.8):o.dx,z:o.kz};m.arah=0;m.dudukDi='rumah';m.rumah={duduk:m.duduk,samping:m.samping,kursi:m.kursi,arah:0};m.x=m.duduk.x;m.z=m.duduk.z;m.ry=0;m.hadapK=0;m.di='meja';m.jalur=[];m.geserK=0;m.lj=1.55;
 const el=document.createElement('button');el.className='tanda'+(m.ruang==='kamu'?' bos':'');el.dataset.r=m.ruang;el.dataset.k=k;el.innerHTML='<b></b><span></span><i></i>';lapisan.append(el);m.el=el;tokoh.push(m);return m}
const SEMUA=['kepala','uang','gudang','jual','tim','hr','sistem','pasar'],papan=[];
const beda=(a,z)=>{let d=(a-z+PI)%(2*PI);if(d<0)d+=2*PI;return d-PI};
function buatPapan(k){const el=document.createElement('button');el.className='tanda papan';el.dataset.r=k;el.innerHTML='<b></b><i></i>';lapisan.append(el);papan.push({k,el,q:RUANG[k],lb:80})}
const zl=c=>LORONG[c];const pintuR=k=>{const q=RUANG[k];const c=q.c||2;return q.utara?{c,t:[[q.dx,q.kz],[q.dx,q.z0],[q.dx,zl(c),1]]}:{c:q.z1<-3?1:2,t:[[q.dx,q.kz],[q.dx,q.z1],[q.dx,zl(q.z1<-3?1:2),1]]}};
const tempat={kamu:p=>({c:1,t:[p,[p[0]*.2,-3.9],[0,-3.2],[0,zl(1),1]]}),lobi:p=>({c:2,t:[p,[Math.max(-1.1,Math.min(1.1,p[0]*.3)),4.2],[0,zl(2),1]],alt:{c:3,t:[p,[Math.max(-.7,Math.min(.7,p[0]*.3)),6.3],[0,zl(3),1]]}}),
 luar:p=>({c:3,t:[p,[p[0]*.6,13.9],[0,11.4],[0,zl(3),1]]}),ps:p=>({c:3,t:[p,[p[0],10.35],[-2.1,10.35],[-2.1,8.1],[-2.1,zl(3),1]]}),nonton:p=>({c:3,t:[p,[-2.1,9.2],[-2.1,8.1],[-2.1,zl(3),1]]})};
const rumahnya=m=>m.ruang==='kamu'?tempat.kamu([m.samping.x,m.samping.z]):m.ruang==='ps'?tempat.ps([m.samping.x,m.samping.z]):pintuR(m.k);
/* ruang meeting: lewat lorong kiri, atau di belakang owner lalu lorong kanan */
const jalanRapat=(x,z)=>({c:3,t:[[x,z],...(x>5?[[7.1,z],[7.1,8.56],[1.95,8.56]]:[[1.95,z],[1.95,8.62]]),[1.9,8.1],[1.9,zl(3),1]]});
const posisi=m=>m.dudukDi==='rapat'?jalanRapat(m.samping.x,m.samping.z):rumahnya(m),pindahKursi=(m,w)=>{const o=w==='rapat'?KR[m.k]:m.rumah;m.duduk=o.duduk;m.samping=o.samping;m.kursi=o.kursi;m.arah=o.arah;m.dudukDi=w;m.di='dudukLagi';m.w=0;m.kotor=1};
/* rute: keluar dari satu tempat, lewat lorong, masuk ke tempat lain; tikungan dibulatkan */
function rute(a,z){if(a.alt&&z.c===3)a=a.alt;else if(z.alt&&a.c===3)z=z.alt;const A=a.t,B=[...z.t].reverse(),l=[...A];if(a.c!==z.c)l.push([0,zl(a.c),1],[0,zl(z.c),1]);l.push(...B);const p=l.filter((q,i)=>!i||Math.hypot(q[0]-l[i-1][0],q[1]-l[i-1][1])>.05),h=[];
 p.forEach((q,i)=>{const s=p[i-1],n=p[i+1];if(!s||!n){h.push(q);return}const d1=Math.hypot(q[0]-s[0],q[1]-s[1]),d2=Math.hypot(n[0]-q[0],n[1]-q[1]),j=Math.min(.42,d1/2,d2/2),a1=[q[0]+(s[0]-q[0])/d1*j,q[1]+(s[1]-q[1])/d1*j],a2=[q[0]+(n[0]-q[0])/d2*j,q[1]+(n[1]-q[1])/d2*j];for(let e=0;e<=4;e++){const u=e/4,w=1-u;h.push([w*w*a1[0]+2*w*u*q[0]+u*u*a2[0],w*w*a1[1]+2*w*u*q[1]+u*u*a2[1],q[2]&&(s[2]||n[2])?1:q[2]])}});return h}
const asal=m=>m.di==='meja'||m.di==='samping'||m.di==='bangun'||m.di==='dudukLagi'?posisi(m):m.lokasi;
function pergi(m,tujuan,sampai,laju=1.55){let a;if(m.jalur.length||m.di==='jalan'){const c=[1,2,3].reduce((a,n)=>Math.abs(m.z-zl(n))<Math.abs(m.z-zl(a))?n:a);const dl=m.z<-3.2?tempat.kamu([m.x,m.z]):m.z>4.3&&m.z<6.7&&Math.abs(m.x)<4.3?tempat.lobi([m.x,m.z]):null;const rr=Object.values(RUANG).find(q=>q.s&&m.x>q.x0&&m.x<q.x1&&m.z>q.z0&&m.z<q.z1);a=rr?.k==='ps'?tempat.ps([m.x,m.z]):rr?.k==='rapat'?jalanRapat(m.x,m.z):rr?{c:pintuR(rr.k).c,t:[[m.x,m.z],...pintuR(rr.k).t.slice(1)]}:dl&&Math.abs(m.x)<4.3?dl:{c,t:[[m.x,m.z],[m.x,zl(c),1]]}}else a=asal(m);
 m.lokasi=tujuan;const j=rute(a,tujuan);const mulai=()=>{m.jalur=j;m.di='jalan';m.sampai=sampai;m.lj=laju};if(tenang.matches){const e=j.at(-1);m.x=e[0];m.z=e[1];m.di='jalan';sampai?.();return}if(m.di==='meja')bangun(m,mulai);else if(m.di==='bangun')m.lanjut=mulai;else if(m.di==='dudukLagi'){const w=1-Math.min(1,m.w);bangun(m,mulai);m.w=w}else mulai()}
function bangun(m,l){m.di='bangun';m.w=0;m.lanjut=l}
function pulang(m,laju){pergi(m,rumahnya(m),()=>pindahKursi(m,'rumah'),laju)}
const damp=(a,z,l,dt)=>a+(z-a)*(1-Math.exp(-l*dt)),sudut=(a,z,l,dt)=>{let d=(z-a+PI)%(2*PI);if(d<0)d+=2*PI;return a+(d-PI)*(1-Math.exp(-l*dt))};
const KERJA=['duduk','duduk','duduk','pikir','ngopi','duduk','regang','telepon'],SANTAI=['main'],SIMAK=['simak','simak','catat','simak','ngopi','simak'],OMONG=['omong'];
/* k: yang lagi ngomong, layar: berapa detik lagi yang lain melihat ke TV */
const RPT={k:null,layar:0};
function gerak(m,dt,ket){let irama=11,belok=0,tengok=null;if(m.di==='meja'&&m.dudukDi==='rapat'){let tx,tz;const o=RPT.k&&RPT.k!==m.k?cari(RPT.k):null;if(o&&!(RPT.layar>0&&m.ruang!=='kamu')){tx=o.x;tz=o.z}else if(RPT.k===m.k){const l=tokoh[((performance.now()/2600|0)*3+m.i)%tokoh.length];tx=l===m?4.65:l.x;tz=l===m?12:l.z}else{tx=4.65;tz=m.ruang==='kamu'?12:8.2}const sm=Math.sign(m.arah),t=beda(Math.atan2(tx-m.x,tz-m.z),m.arah)*sm;tengok=sm*Math.max(-1,Math.min(.42,t))}
 if(m.di==='jalan'&&m.jalur.length){const p=m.jalur[0],dx=p[0]-m.x,dz=p[1]-m.z,d=Math.hypot(dx,dz);let v=m.lj;for(const o of tokoh)if(o!==m&&o.di==='jalan'&&o.jalur.length){const ex=o.x-m.x,ez=o.z-m.z,e=Math.hypot(ex,ez);if(e<.85&&(ex*dx+ez*dz)>0&&o.i<m.i&&Math.cos(o.ry-m.ry)>.2){v*=.35;break}}
  const l=v*dt;if(d<=l){m.x=p[0];m.z=p[1];m.jalur.shift()}else{m.x+=dx/d*l;m.z+=dz/d*l}
  if(d>.001){const a=Math.atan2(dx,dz),s=m.ry;m.ry=sudut(m.ry,a,9,dt);belok=Math.max(-1,Math.min(1,(m.ry-s)/dt*.35))}m.geserK=damp(m.geserK,p[2]?.3:0,4,dt);irama=v*7.2;m.ganti('jalan');if(!m.jalur.length){m.di='tiba';const f=m.sampai;m.sampai=null;f?.()}}
 else if(m.di==='bangun'||m.di==='dudukLagi'){const naik=m.di==='bangun';m.w+=dt/(naik?.62:.75);const u=Math.min(1,m.w),e=u*u*(3-2*u),q=naik?e:1-e,a=m.duduk,z=m.samping,ar=m.arah,dx=z.x-a.x,dz=z.z-a.z,hd=Math.atan2(dx,dz),t=naik?q*Math.min(1,.62/(Math.hypot(dx,dz)||1)):q;m.x=a.x+dx*t;m.z=a.z+dz*t;m.ry=sudut(m.ry,naik?hd:q>.45?Math.atan2(-dx,-dz):ar,naik?11:9,dt);m.geserK=damp(m.geserK,0,8,dt);m.kursi.rotation.y=sudut(m.kursi.rotation.y,naik||q>.3?ar+beda(hd,ar)*.8:ar,8,dt);m.ganti(naik?(q>.25?'jalan':'duduk'):(q>.3?'jalan':'duduk'));irama=8;if(u>=1){if(naik){m.di='jalan';m.lanjut?.()}else{m.di='meja';m.x=a.x;m.kerja=2+Math.random()*3;m.ganti('duduk')}}}
 else if(m.di==='meja'){m.x=damp(m.x,m.duduk.x,8,dt);m.z=damp(m.z,m.duduk.z,8,dt);m.hadapK=damp(m.hadapK,m.lirik||0,3,dt);m.ry=sudut(m.ry,m.arah+m.hadapK,6,dt);m.kursi.rotation.y=sudut(m.kursi.rotation.y,m.arah+m.hadapK,6,dt);m.geserK=damp(m.geserK,0,6,dt);const kj=m.dudukDi==='rapat'?(RPT.k===m.k?OMONG:SIMAK):m.ruang==='ps'?SANTAI:KERJA;if(m.paksa>0){m.paksa-=dt;m.ganti(m.aksiP)}else{m.kerja=(m.kerja||0)-dt;if(m.kerja<0){m.kerja=3.2+Math.random()*4.5;m.ganti(kj[Math.random()*kj.length|0])}if(!kj.includes(m.aksi))m.ganti(kj[0])}}
 else{m.geserK=damp(m.geserK,0,6,dt);if(m.hadap!=null)m.ry=sudut(m.ry,m.hadap,7,dt);if(m.paksa>0){m.paksa-=dt;m.ganti(m.aksiP)}else m.ganti(m.aksiD||'diam')}
 const kn=m.geserK;m.induk.position.set(m.x-Math.cos(m.ry)*kn,m.di==='meja'||(m.aksi==='duduk')?-.02:0,m.z+Math.sin(m.ry)*kn);m.induk.rotation.y=m.ry;m.langkah(dt,{irama,belok,ketuk:ket,tengok})}
const bicara=(m,t)=>{m.ucap=t;m.kotor=1};
const nanti=[];const tunda=(d,f)=>nanti.push([d,f]);

/* ---------- Kegiatan ---------- */
let kumpul=false,jeda=9,urutan=0;const bebas=()=>tokoh.filter(m=>m.di==='meja'&&m.ruang!=='kamu'&&m.ruang!=='ps'&&!(m.paksa>0));
const cari=k=>tokoh.find(m=>m.k===k);
const SALAM="Assalamu'alaikum wr. wb.",JAWAB="Wa'alaikumussalam wr. wb.",owner=()=>[cari('owner1'),cari('owner2')];
/* berhenti di depan pintu, mengucap salam, dijawab, baru masuk */
function salam(m,masuk){m.hadap=PI;m.aksiD='salam';bicara(m,SALAM);tunda(1.7,()=>owner().forEach((w,i)=>{bicara(w,JAWAB);w.lirik=i?-.6:.6;w.paksa=2.2;w.aksiP='lambai'}));tunda(3.3,()=>{bicara(m,'');m.aksiD='diam';masuk()});tunda(4.1,()=>owner().forEach(w=>{bicara(w,'');w.lirik=0}))}
const depanPintu=(x=0,z=0)=>({c:1,t:[[x,zl(1)+.02+z],[x,zl(1),1]]});
function lapor(m){pergi(m,depanPintu(),()=>{if(kumpul)return;salam(m,()=>{if(kumpul)return;m.di='jalan';pergi(m,tempat.kamu([0,-4.35]),()=>{const n=api.nunggu(m.k),w=Math.random()<.6?cari('owner1'):cari('owner2');m.hadap=w.k==='owner1'?-1.95:1.95;m.aksiD='lapor';const us=api.usulan?.(m.k)||0;bicara(m,us&&(!n||Math.random()<.6)?'Aku punya '+us+' usulan':n?n+' keputusan nunggu':'Semua aman');w.lirik=w.k==='owner1'?.75:-.75;w.paksa=4.6;w.aksiP='pikir';tunda(4.6,()=>{if(kumpul)return;w.lirik=0;bicara(m,'');m.aksiD='diam';w.kerja=0;pulang(m)})})})})}
function ngopi(m){const x=[-3.45,-2.9,-2.35][Math.random()*3|0];pergi(m,tempat.lobi([x,5.62]),()=>{m.hadap=PI;m.aksiD='diam';bicara(m,'Ngopi dulu');tunda(1.4,()=>{m.bawaGelas=true;m.hadap=.4});tunda(6,()=>{if(kumpul)return;bicara(m,'');pulang(m);tunda(9,()=>{m.bawaGelas=false})})})}
function keliling(m){const l=tokoh.filter(o=>o.ruang!=='kamu'&&o.ruang!=='ps'&&o!==m).map(o=>o.k),k=l[Math.random()*l.length|0],o=cari(k),q=RUANG[k],p=pintuR(k);pergi(m,{c:p.c,t:[[q.dx,q.kz+.75],...p.t.slice(1)]},()=>{m.hadap=Math.atan2(q.mx-q.dx,q.kz-q.kz-.75);m.aksiD='lapor';bicara(m,'Ambil laporan');if(o.di==='meja'){o.lirik=q.s*.9;o.paksa=4;o.aksiP='telepon';o.aksiP='pikir'}tunda(4,()=>{if(kumpul)return;o.lirik=0;bicara(m,'');m.aksiD='diam';pulang(m)})})}
function ngobrol(a,c){const x=[-3,3,0][Math.random()*3|0]||-3;pergi(a,{c:2,t:[[x-.42,zl(2)+.1],[x-.42,zl(2),1]]},()=>{a.hadap=PI/2;a.aksiD='dengar'});pergi(c,{c:2,t:[[x+.42,zl(2)+.1],[x+.42,zl(2),1]]},()=>{c.hadap=-PI/2;c.aksiD='lapor';tunda(4,()=>{a.aksiD='lapor';c.aksiD='dengar'});tunda(8,()=>{if(kumpul)return;a.aksiD=c.aksiD='diam';pulang(a);pulang(c)})})}
/* mampir ke ruang PS */
function nonton(m){pergi(m,tempat.nonton([-2.7,9.95]),()=>{m.hadap=-1.15;m.aksiD='dengar';bicara(m,'Siapa yang menang?');tunda(1.8,()=>{bicara(m,'');if(TD.on&&!TD.u){const j=TD.s[0]===TD.s[1]?cari('ps1'):cari(TD.s[0]>TD.s[1]?'ps1':'ps2');bicara(j,TD.s[0]===TD.s[1]?'Masih seri':'Aku dong');TD.u=2}});tunda(7,()=>{if(kumpul)return;m.aksiD='diam';pulang(m)})})}
/* pertandingan bola di layar: skor, menit, dan reaksi dua pemainnya */
const TD={s:[0,0],m:0,t:9,habis:0,u:0,gol:0,on:false,o:7,w:0,b:[.5,.5],j:[.6,.4]},OBROL=['Oper, oper!','Awas, awas!','Dikit lagi…','Tahan, tahan!','Eh, bolanya!'];
function tanding(dt){const p=[cari('ps1'),cari('ps2')];if(!p[0]||!p[1])return;const main=p.every(m=>m.di==='meja'&&m.dudukDi==='rumah');if(main!==TD.on){TD.on=main;TD.w=0}TD.w-=dt;TD.gol-=dt;
 if(TD.u>0&&(TD.u-=dt)<=0){TD.u=0;p.forEach(m=>{if(m.di==='meja')bicara(m,'')})}
 if(main){if(TD.habis>0){if((TD.habis-=dt)<=0)Object.assign(TD,{s:[0,0],m:0,t:8+Math.random()*9,habis:0})}
  else{TD.m+=dt*.72;const reaksi=(i,a,c,d)=>{p.forEach((m,n)=>{m.paksa=d;m.aksiP=n===i?'gol':'kalah';bicara(m,n===i?a:c)});TD.u=d};
   if((TD.t-=dt)<0&&TD.m<85){const i=Math.random()<.5?0:1;TD.s[i]++;TD.t=15+Math.random()*17;TD.gol=2.6;TD.b=[.5,.5];TD.o=8;reaksi(i,'Gooool!','Yah…',2.8)}
   if(TD.m>=90){TD.m=90;TD.habis=7;const [a,c]=TD.s;if(a===c){p.forEach(m=>bicara(m,'Seri! Lagi, yuk'));TD.u=4}else reaksi(a>c?0:1,'Menang!','Sekali lagi!',4)}
   else if((TD.o-=dt)<0&&!TD.u){TD.o=9+Math.random()*8;bicara(p[Math.random()*2|0],OBROL[Math.random()*OBROL.length|0]);TD.u=1.9}
   if(TD.gol<0){const [x,y]=TD.b,[a,c]=TD.j,d=Math.hypot(a-x,c-y);if(d<.03)TD.j=[.1+Math.random()*.8,.14+Math.random()*.72];else{const l=Math.min(1,dt*.42/d);TD.b=[x+(a-x)*l,y+(c-y)*l]}}}}
 if(TD.w<=0){TD.w=HP?.2:.12;gambarBola()}}
const PEM=[[.07,.5],[.24,.26],[.24,.74],[.42,.36],[.44,.68]];
function gambarBola(){const g=lyC.getContext('2d'),w=480,h=256,A=40,L=h-A,t=performance.now()/1000;for(let i=0;i<8;i++){g.fillStyle=i%2?'#2f8a45':'#2a7f3e';g.fillRect(i*60,A,60,L)}g.strokeStyle='rgba(255,255,255,.8)';g.lineWidth=2.5;g.strokeRect(12,A+10,w-24,L-20);g.beginPath();g.moveTo(w/2,A+10);g.lineTo(w/2,h-10);g.moveTo(w/2+30,A+L/2);g.arc(w/2,A+L/2,30,0,7);g.stroke();for(const s of [12,w-64])g.strokeRect(s,A+L/2-44,52,88);
 const X=x=>12+x*(w-24),Y=y=>A+10+y*(L-20),[bx,by]=TD.b;for(const r of [0,1])PEM.forEach(([x,y],i)=>{const k=i?.42:.04;let px=(r?1-x:x),py=y;px+=(bx-px)*k*.8+Math.sin(t*1.3+i*2+r)*.018;py+=(by-py)*(i?k:.5)+Math.cos(t*1.1+i*1.7+r*2)*.022;g.fillStyle=r?'#ffd45e':'#fff';g.beginPath();g.arc(X(px),Y(py),7.5,0,7);g.fill();g.fillStyle=r?'#3d2500':'#c8080f';g.beginPath();g.arc(X(px),Y(py),3.6,0,7);g.fill()});
 g.fillStyle='#fff';g.strokeStyle='#111';g.lineWidth=2;g.beginPath();g.arc(X(bx),Y(by),5,0,7);g.fill();g.stroke();
 g.fillStyle='#141519';g.fillRect(0,0,w,A);g.textBaseline='middle';g.fillStyle='#c8080f';g.fillRect(w/2-46,0,92,A);g.fillStyle='#fff';g.font='700 28px '+HRF;g.textAlign='center';g.fillText(TD.s[0]+' – '+TD.s[1],w/2,A/2+1);g.font='600 25px '+HRF;g.textAlign='right';g.fillText(PSN[0],w/2-58,A/2+1);g.textAlign='left';g.fillText(PSN[1],w/2+58,A/2+1);g.font='600 19px '+HRF;g.fillStyle='#c9ccd1';g.fillText(Math.min(90,TD.m|0)+"'",12,A/2+1);
 const besar=TD.habis>0?'Selesai':!TD.on?'Jeda':TD.gol>0?'GOL!':'';if(besar){g.fillStyle='rgba(12,12,16,.62)';g.fillRect(0,A,w,L);g.fillStyle='#fff';g.textAlign='center';g.font='700 78px '+HRF;g.fillText(besar,w/2,A+L/2+4)}lyT.needsUpdate=true}
function kegiatan(){const luar=tokoh.filter(m=>m.di!=='meja').length;if(kumpul||luar>1||tenang.matches)return;const b0=bebas();if(b0.length<3||nanti.length)return;const a=b0[Math.random()*b0.length|0],kp=b0.find(m=>m.k==='kepala')||b0.find(m=>m.k==='jual');urutan++;
 if(urutan%5===1&&!tokoh.some(m=>m.lokasi&&m.di!=='meja'&&m.z<-3.2&&m.ruang!=='kamu'))lapor(b0.filter(m=>api.nunggu(m.k)>0&&m.k!==lapor.akhir)[Math.random()*3|0]||a);else if(urutan%5===2)ngopi(urutan%10===7&&cari('ps2')?.di==='meja'?cari(Math.random()<.5?'ps1':'ps2'):a);else if(urutan%5===3&&TD.on)nonton(a);else if(urutan%5===4&&kp)keliling(kp);else{const c=b0.filter(m=>m!==a);ngobrol(a,c[Math.random()*c.length|0])}}
const diRapat=m=>m.di==='meja'&&m.dudukDi==='rapat';
function panggil(){kumpul=!kumpul;nanti.length=0;const giliran=++panggil.n,p=[...tokoh],bosA=cari('owner1'),pamit=!kumpul&&diRapat(bosA);RPT.k=null;RPT.layar=0;
 p.forEach(m=>{m.lirik=0;m.paksa=0;bicara(m,'');m.aksiD='diam';m.bawaGelas=false;m.sampai=m.jalur.length?()=>{}:null});
 if(tenang.matches){p.forEach(m=>{pindahKursi(m,kumpul?'rapat':'rumah');m.di='meja';m.jalur=[];m.x=m.duduk.x;m.z=m.duduk.z;m.ry=m.arah;for(let i=0;i<20;i++)gerak(m,.05,null)});tv(kumpul?{atas:'Meeting tim',teks:'Mulai'}:{});if(kumpul)api.rapat?.()}
 else if(kumpul){tv({atas:'Meeting tim',teks:'Nunggu semua duduk'});p.forEach((m,i)=>tunda(i*.2,()=>{if(!kumpul||panggil.n!==giliran||diRapat(m))return;const o=KR[m.k];pergi(m,jalanRapat(o.samping.x,o.samping.z),()=>pindahKursi(m,'rapat'),2.25)}));
  let n=0;const tunggu=()=>{if(!kumpul||panggil.n!==giliran)return;if(p.every(diRapat)||++n>110)api.rapat?.();else tunda(.35,tunggu)};tunda(1.5,tunggu)}
 else{if(pamit){RPT.k='owner1';bicara(bosA,'Alhamdulillah, selesai');tv({atas:'Meeting tim',teks:'Selesai. Makasih, semua'})}else tv({});
  p.forEach((m,i)=>tunda((pamit?1.7:0)+i*.2,()=>{if(kumpul)return;bicara(m,'');RPT.k=null;if((m.di==='meja'||m.di==='dudukLagi')&&m.dudukDi==='rumah')return;m.hadap=null;pulang(m,1.95)}));if(pamit)tunda(4,()=>{if(!kumpul)tv({})})}
 arahkan(kumpul?'rapat':'');segarkan();return kumpul}
/* dipakai office.js buat menjalankan bahasannya */
const rapat={omong(k,label,lihatTv){tokoh.forEach(m=>{if(m.ucap&&m.k!==k)bicara(m,'')});RPT.k=k;RPT.layar=lihatTv||0;const m=cari(k);if(m){m.paksa=0;bicara(m,label||'')}},
 sahut(l){for(const [k,t,a] of l){const m=cari(k);if(!m||!diRapat(m))continue;bicara(m,t);if(a){m.paksa=1.8;m.aksiP=a}}},diam(){RPT.k=null;tokoh.forEach(m=>{if(m.ucap)bicara(m,'')})},tv,skor:()=>[...TD.s]};
panggil.n=0;
function datang(){if(tenang.matches)return;let i=0;tokoh.forEach(m=>{if(m.ruang==='kamu')return;const n=i++;m.x=(n%2?.35:-.35);m.z=14.9+n*.5;m.ry=PI;m.di='jalan';m.lokasi=null;const p=rumahnya(m);m.lokasi=p;m.jalur=rute(tempat.luar([m.x,m.z]),p);m.lj=2.25;m.sampai=()=>{m.di='dudukLagi';m.w=0}})}
function senang(k,t){tokoh.filter(m=>m.ruang===k).forEach(m=>{if(m.di==='jalan')return;if(m.dudukDi==='rapat'){if(t){m.paksa=1.7;m.aksiP='gol';const l=m.ucap;bicara(m,t);tunda(1.8,()=>bicara(m,l&&RPT.k===m.k?l:''))}return}if(m.di==='meja'&&t){bangun(m,()=>{m.di='samping';m.x=m.samping.x;m.z=m.samping.z;m.hadap=0;m.aksiP='lompat';m.paksa=1.5;bicara(m,t);tunda(1.6,()=>{bicara(m,'');m.di='dudukLagi';m.w=0})})}else{m.paksa=1.7;m.aksiP=k==='ps'&&m.di==='meja'?'gol':'lambai'}})}
function kata(k,t){tokoh.filter(m=>m.ruang===k&&k!=='kamu').forEach(m=>{const c=m.cap=(m.cap||0)+1;bicara(m,t);if(m.di==='meja'&&m.dudukDi==='rumah'){m.aksiP=/^Udah/.test(t)?'lambai':'pikir';m.paksa=!t?0:/^Udah/.test(t)?1.8:90}if(/^Udah/.test(t))tunda(4,()=>{if(m.cap===c)bicara(m,'')})})}
function arahkan(k){fokus=k;geserYaw=geserPit=geserX=geserZ=0;zum=1;cepat=0;bidik();perlu=1}

/* ---------- Label di atas kepala ---------- */
const v3=new T.Vector3();
function labelPapan(w,h,kecil){for(const p of papan){v3.set(p.q.mx,1.35,p.q.kz+.3).project(kam);const x=(v3.x*.5+.5)*w,y=(-v3.y*.5+.5)*h,luar=x<-20||x>w-sela.kanan+10||y<sela.atas-14||y>h-sela.bawah+6||(fokus&&fokus!==p.k);p.el.style.display=luar?'none':'';if(!luar){const hw=p.lb/2+4;p.el.style.transform=`translate(-50%,-100%) translate(${Math.max(hw,Math.min(w-hw-6,x)).toFixed(1)}px,${Math.max(sela.atas+30,y).toFixed(1)}px)`}if(p.kotor){p.kotor=0;const n=api.nunggu(p.k),e=p.el.children;e[0].textContent=api.judul(p.k);e[1].textContent=n||'';e[1].hidden=!n;p.el.setAttribute('aria-label',api.judul(p.k)+(n?', '+n+' keputusan nunggu':''));p.el.style.display='';p.lb=p.el.offsetWidth}}}
function label(){const w=kanvas.clientWidth,kecil=w<520||kanvas.clientHeight<430;if(kecil!==label.k){label.k=kecil;lapisan.classList.toggle('ringkas',kecil);segarkan()}labelPapan(w,kanvas.clientHeight,kecil);const h=kanvas.clientHeight,dekat=!!fokus;for(const m of tokoh){m.kepala.getWorldPosition(v3);v3.y+=.92*SK;v3.project(kam);let x=(v3.x*.5+.5)*w,y=(-v3.y*.5+.5)*h;const luar=(kumpul&&dekat&&!diRapat(m)&&!m.ucap)||x<-20||x>w+20||y<sela.atas-14||y>h-sela.bawah+6||x>w-sela.kanan+10||(dekat&&m.di==='meja'&&(m.dudukDi==='rapat'?'rapat':m.ruang)!==fokus);m.el.style.display=luar?'none':'';if(!luar){const hw=(m.lb||60)/2+4,sisi=m.ruang==='kamu'&&m.di==='meja'&&m.dudukDi==='rapat'&&dekat?Math.sign(-m.arah):0;if(sisi!==m.sisi){m.sisi=sisi;m.el.classList.toggle('sisi',!!sisi)}x+=sisi*(hw+(kecil?14:20));if(sisi)y+=kecil?20:26;m.el.style.transform=`translate(-50%,-100%) translate(${Math.max(hw,Math.min(w-hw-6,x)).toFixed(1)}px,${Math.max(sela.atas+(kecil||m.ruang==='kamu'?30:44),y).toFixed(1)}px)`}
 if(m.kotor){m.kotor=0;const [n,j]=[m.nama,api.judul(m.ruang)],q=m.dudukDi==='rapat'?0:m.k==='owner1'?api.nunggu('kamu'):m.k==='owner2'||m.ruang==='ps'?0:api.nunggu(m.k),e=m.el.children;e[0].textContent=n||j;e[1].textContent=m.ucap||(n&&m.ruang!=='kamu'?j:'');e[2].textContent=q||'';e[1].hidden=!e[1].textContent;e[2].hidden=!q;m.el.classList.toggle('ucap',!!m.ucap);m.el.style.display='';m.lb=m.el.offsetWidth;m.el.setAttribute('aria-label',(n?n+', ':'')+(m.ruang==='kamu'?'Ruang owner':j)+(q?', '+q+' keputusan nunggu':''))}}}
const segarkan=()=>{tokoh.forEach(m=>m.kotor=1);papan.forEach(p=>p.kotor=1);perlu=1};

/* ---------- Sentuhan ---------- */
const sinar=new T.Raycaster(),ms=new T.Vector2(),dtr=new T.Plane(new T.Vector3(0,1,0),-.5),jari=new Map();let tekan=null,cubit=null,terseret=0;const wadah=kanvas.parentElement,kena0=e=>e.target===kanvas||lapisan.contains(e.target);lapisan.addEventListener('click',e=>{if(terseret){e.stopPropagation();e.preventDefault()}},true);
const lebarSatuan=()=>2*tuju.j*Math.tan(kam.fov*PI/360)/(kanvas.clientHeight||1);
const geserPeta=(dx,dy)=>{const u=lebarSatuan(),a=-dx*u,c=-dy*u/Math.max(.45,Math.sin(tuju.pit)),s=Math.sin(tuju.yaw),o=Math.cos(tuju.yaw);geserX+=a*o+c*s;geserZ+=-a*s+c*o};
const batasZum=f=>Math.max(.75,Math.min(4,f));
const dua=()=>{const [a,c]=[...jari.values()];return{d:Math.hypot(c.x-a.x,c.y-a.y)||1,a:Math.atan2(c.y-a.y,c.x-a.x),x:(a.x+c.x)/2,y:(a.y+c.y)/2}};
wadah.addEventListener('pointerdown',e=>{if(!kena0(e))return;if(!jari.size)terseret=0;jari.set(e.pointerId,{x:e.clientX,y:e.clientY});if(e.target===kanvas)kanvas.setPointerCapture?.(e.pointerId);if(jari.size===1)tekan={x:e.clientX,y:e.clientY,yaw:geserYaw,pit:geserPit,geser:0,lx:e.clientX,ly:e.clientY};else if(jari.size===2){cubit={...dua(),zum,yaw:geserYaw};cubit.lx=cubit.x;cubit.ly=cubit.y;if(tekan)tekan.geser=99;terseret=1}});
wadah.addEventListener('pointermove',e=>{if(!jari.has(e.pointerId))return;jari.set(e.pointerId,{x:e.clientX,y:e.clientY});if(cubit&&jari.size>=2){const n=dua();zum=batasZum(cubit.zum*n.d/cubit.d);let da=n.a-cubit.a;if(da>PI)da-=2*PI;if(da<-PI)da+=2*PI;geserYaw=Math.max(-1.1,Math.min(1.1,cubit.yaw+(Math.abs(da)>.12?da-Math.sign(da)*.12:0)));geserPeta(n.x-cubit.lx,n.y-cubit.ly);cubit.lx=n.x;cubit.ly=n.y;cepat=1;bidik();perlu=1;return}
 if(!tekan)return;const dx=e.clientX-tekan.x,dy=e.clientY-tekan.y;tekan.geser=Math.max(tekan.geser,Math.hypot(dx,dy));if(tekan.geser<=6)return;terseret=1;if(e.pointerType==='mouse'){geserYaw=Math.max(-1.1,Math.min(1.1,tekan.yaw-dx*.006));geserPit=Math.max(-.5,Math.min(.45,tekan.pit+dy*.004))}else geserPeta(e.clientX-tekan.lx,e.clientY-tekan.ly);tekan.lx=e.clientX;tekan.ly=e.clientY;cepat=1;bidik();perlu=1});
const lepas=e=>{jari.delete(e.pointerId);if(jari.size<2)cubit=null;if(jari.size===1&&tekan){const [q]=jari.values();tekan.lx=q.x;tekan.ly=q.y}};
wadah.addEventListener('pointercancel',e=>{lepas(e);if(!jari.size)tekan=null});
kanvas.addEventListener('wheel',e=>{if(!e.ctrlKey)return;e.preventDefault();zum=batasZum(zum*Math.exp(-e.deltaY*.01));cepat=1;bidik();perlu=1},{passive:false});
wadah.addEventListener('pointerup',e=>{if(!jari.has(e.pointerId))return;lepas(e);if(jari.size)return;const t=tekan;tekan=null;if(!t||t.geser>6||e.target!==kanvas)return;const q=kanvas.getBoundingClientRect();ms.set((e.clientX-q.left)/q.width*2-1,-(e.clientY-q.top)/q.height*2+1);sinar.setFromCamera(ms,kam);let kena=null,orang='',dk=.55;for(const m of tokoh){v3.set(m.induk.position.x,.95,m.induk.position.z);const d=sinar.ray.distanceToPoint(v3);if(d<dk){dk=d;kena=m.ruang;orang=m.k}}if(!kena&&sinar.ray.intersectPlane(dtr,v3))kena=Object.keys(RUANG).find(k=>k!=='lobi'&&v3.x>RUANG[k].x0&&v3.x<RUANG[k].x1&&v3.z>RUANG[k].z0&&v3.z<RUANG[k].z1);if(kena)api.pilih(kena,orang);else api.kosong?.()});

/* ---------- Putaran gambar ---------- */
let akhir=0,tampak=true,lambat=0,bingkai=0,ledT=0;
new IntersectionObserver(e=>{tampak=e[0].isIntersecting;akhir=0}).observe(kanvas);
function putar(t){requestAnimationFrame(putar);if(!tampak||document.hidden){akhir=0;return}const asli=akhir?(t-akhir)/1000:.016,dt=Math.min(.05,asli);akhir=t;if(tenang.matches&&!perlu)return;
 for(let i=nanti.length-1;i>=0;i--)if((nanti[i][0]-=dt)<=0){const f=nanti[i][1];nanti.splice(i,1);f()}
 if((jeda-=dt)<0){jeda=5.5+Math.random()*3.5;kegiatan()}
 const ket=api.ketukan();if(RPT.layar>0)RPT.layar-=dt;for(const m of tokoh)gerak(m,dt,ket);tanding(dt);
 if((ledT-=dt)<0){ledT=.28;kedipLampu()}
 jalanMobil(dt);const l=tenang.matches?1:1-Math.exp(-(cepat?16:3.6)*dt);{const ox=sela.kanan/2,oy=(sela.bawah-sela.atas)/2;if(!(Math.abs(off.x-ox)+Math.abs(off.y-oy)<.4)){const g=isNaN(off.x);off.x=g?ox:off.x+(ox-off.x)*l;off.y=g?oy:off.y+(oy-off.y)*l;const W=kanvas.clientWidth,Hh=kanvas.clientHeight;kam.setViewOffset(W,Hh,off.x,off.y,W,Hh)}}lihat.yaw+=(tuju.yaw-lihat.yaw)*l;lihat.pit+=(tuju.pit-lihat.pit)*l;lihat.j+=(tuju.j-lihat.j)*l;lihat.t.lerp(tuju.t,l);S.fog.near=lihat.j*1.3+8;S.fog.far=lihat.j*1.3+62;letak(kam,lihat);kam.updateMatrixWorld();
 r.render(S,kam);label();perlu=0;
 /* turunkan mutu pelan-pelan kalau HP kewalahan */
 if(asli<.2){lambat=lambat*.95+asli*.05;if(++bingkai>90&&lambat>.034&&dpr>.9){dpr=Math.max(.9,dpr-.3);if(dpr<1.15)surya.shadow.mapSize.setScalar(1024),surya.shadow.map?.dispose(),surya.shadow.map=null;bingkai=0;ukur()}}}
return siapLogo.then(lg=>{Moka.siapkan(lg);SEMUA.forEach(k=>api.kosong?.(k)?buatPapan(k):buatTokoh(k,api.nama(k)));buatTokoh('ps1',PSN[0]);buatTokoh('ps2',PSN[1]);buatTokoh('owner1',OWN[0]);buatTokoh('owner2',OWN[1]);tokoh.forEach((m,i)=>{m.i=i;m.kotor=1});tv({});document.fonts?.load?.('700 40px "Barlow Semi Condensed"').then(()=>tv(tv.o)).catch(()=>{});new ResizeObserver(ukur).observe(kanvas);ukur();Object.assign(lihat,{yaw:tuju.yaw-.5,pit:tuju.pit+.12,j:tuju.j*1.12});lihat.t=tuju.t.clone();datang();jalanJam();setInterval(()=>{if(!document.hidden)jalanJam()},1000);document.addEventListener('visibilitychange',()=>{if(!document.hidden)jalanJam()});requestAnimationFrame(putar);
 return {arahkan,panggil,rapat,senang,kata,segarkan,zum:f=>{zum=batasZum(zum*f);cepat=0;bidik();perlu=1},sisa:o=>{Object.assign(sela,o);bidik();perlu=1},jam:()=>{menitL=-1;suNama='';jalanJam()},_uji:{maju:d=>{for(let e=0;e<d;e+=1/30){for(let i=nanti.length-1;i>=0;i--)if((nanti[i][0]-=1/30)<=0){const f=nanti[i][1];nanti.splice(i,1);f()}if((jeda-=1/30)<0){jeda=5.5+Math.random()*3.5;kegiatan()}const k=api.ketukan();if(RPT.layar>0)RPT.layar-=1/30;for(const m of tokoh)gerak(m,1/30,k);tanding(1/30)}Object.assign(lihat,{yaw:tuju.yaw,pit:tuju.pit,j:tuju.j});lihat.t.copy(tuju.t)},tokoh,S,kam,r,lihat,tuju,TD,nonton,ngopi,cari}}})};
