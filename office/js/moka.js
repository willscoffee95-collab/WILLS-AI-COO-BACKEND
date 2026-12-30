/* Moka Boy dan Moka Girl 3D: badan bersendi supaya gerakannya luwes. Butuh THREE (global). */
window.Moka=(()=>{
const T=THREE;T.ColorManagement.legacyMode=false;
const MERAH='#cf0a12',MERAHTUA='#8f060c',PUTIH='#f7f4f1',HITAM='#1b1b1d';

/* Menggabungkan banyak bentuk jadi satu geometri berwarna, supaya ringan di HP */
const M4=new T.Matrix4(),Q=new T.Quaternion(),E=new T.Euler();
function b(g,c,o={}){E.set(o.rx||0,o.ry||0,o.rz||0);M4.compose(new T.Vector3(o.x||0,o.y||0,o.z||0),Q.setFromEuler(E),new T.Vector3(o.sx||1,o.sy||1,o.sz||1));const k=g.clone();k.applyMatrix4(M4);return {g:k,c:new T.Color(c)}}
function gabung(a){let n=0,m=0;a.forEach(({g})=>{n+=g.attributes.position.count;m+=g.index?g.index.count:g.attributes.position.count});
 const p=new Float32Array(n*3),q=new Float32Array(n*3),w=new Float32Array(n*3),u=new Float32Array(n*2),ix=new Uint32Array(m);let i=0,j=0;
 a.forEach(({g,c})=>{const P=g.attributes.position,N=g.attributes.normal,U=g.attributes.uv;p.set(P.array,i*3);q.set(N.array,i*3);if(U)u.set(U.array,i*2);for(let k=0;k<P.count;k++){w[(i+k)*3]=c.r;w[(i+k)*3+1]=c.g;w[(i+k)*3+2]=c.b}
  if(g.index)for(let k=0;k<g.index.count;k++)ix[j++]=g.index.array[k]+i;else for(let k=0;k<P.count;k++)ix[j++]=k+i;i+=P.count});
 const r=new T.BufferGeometry();r.setAttribute('position',new T.BufferAttribute(p,3));r.setAttribute('normal',new T.BufferAttribute(q,3));r.setAttribute('color',new T.BufferAttribute(w,3));r.setAttribute('uv',new T.BufferAttribute(u,2));r.setIndex(new T.BufferAttribute(ix,1));return r}
const box=(w,h,d)=>new T.BoxGeometry(w,h,d),cyl=(a,c,h,s=20,o=false)=>new T.CylinderGeometry(a,c,h,s,1,o),bola=(r,s=18)=>new T.SphereGeometry(r,s,Math.round(s*.7)),kapsul=(r,l)=>new T.CapsuleGeometry(r,l,6,14),cincin=(r,t,s=26)=>new T.TorusGeometry(r,t,10,s);
const bulatKotak=(w,d,h,r)=>{const s=new T.Shape(),x=w/2,y=d/2;s.moveTo(-x+r,-y);s.lineTo(x-r,-y);s.quadraticCurveTo(x,-y,x,-y+r);s.lineTo(x,y-r);s.quadraticCurveTo(x,y,x-r,y);s.lineTo(-x+r,y);s.quadraticCurveTo(-x,y,-x,y-r);s.lineTo(-x,-y+r);s.quadraticCurveTo(-x,-y,-x+r,-y);const g=new T.ExtrudeGeometry(s,{depth:h,bevelEnabled:false,curveSegments:8});g.rotateX(-Math.PI/2);return g};

/* Wajah digambar di kanvas: beberapa ekspresi dipakai bergantian */
function wajah(jenis,gadis){const c=document.createElement('canvas');c.width=512;c.height=476;const g=c.getContext('2d');g.lineCap='round';g.lineJoin='round';
 const mata=(x,dx)=>{if(jenis==='kedip'){g.strokeStyle=HITAM;g.lineWidth=15;g.beginPath();g.moveTo(x-52,232);g.quadraticCurveTo(x,254,x+52,232);g.stroke();return}
  if(jenis==='senang'){g.strokeStyle=HITAM;g.lineWidth=19;g.beginPath();g.moveTo(x-54,248);g.quadraticCurveTo(x,168,x+54,248);g.stroke();return}
  g.fillStyle='#fff';g.strokeStyle=HITAM;g.lineWidth=9;g.beginPath();g.ellipse(x,220,64,86,0,0,7);g.fill();g.stroke();g.fillStyle='#120d0c';g.beginPath();g.ellipse(x+dx,226,42,62,0,0,7);g.fill();g.fillStyle='#4a2a1c';g.beginPath();g.ellipse(x+dx,252,24,24,0,0,7);g.fill();g.fillStyle='#fff';g.beginPath();g.ellipse(x+dx-14,196,16,21,0,0,7);g.fill();g.beginPath();g.arc(x+dx+17,250,7,0,7);g.fill()};
 mata(138,10);mata(374,-10);
 g.strokeStyle=HITAM;g.lineWidth=gadis?15:25;const tegas=jenis==='fokus',ya=tegas?88:78;g.beginPath();g.moveTo(66,tegas?84:104);g.quadraticCurveTo(120,tegas?66:44,204,tegas?122:ya);g.stroke();g.beginPath();g.moveTo(446,tegas?84:104);g.quadraticCurveTo(392,tegas?66:44,308,tegas?122:ya);g.stroke();
 if(jenis==='fokus'||jenis==='kedip'){g.lineWidth=13;g.beginPath();g.moveTo(178,372);g.quadraticCurveTo(256,418,336,366);g.stroke()}
 else{const l=jenis==='ngomong'?58:96,t=jenis==='ngomong'?92:jenis==='senang'?92:70;g.fillStyle='#3a0d0d';g.strokeStyle=HITAM;g.lineWidth=11;g.beginPath();g.moveTo(256-l,346);g.quadraticCurveTo(256,372,256+l,346);g.quadraticCurveTo(256+l*.8,346+t,256,350+t);g.quadraticCurveTo(256-l*.8,346+t,256-l,346);g.closePath();g.fill();g.save();g.clip();g.fillStyle='#fff';g.fillRect(256-l,340,l*2,jenis==='ngomong'?34:40);g.fillStyle='#e0564f';g.beginPath();g.ellipse(256,350+t,l*.55,t*.42,0,0,7);g.fill();g.restore();g.stroke()}
 if(gadis){g.fillStyle='rgba(240,110,100,.42)';for(const x of [72,440]){g.beginPath();g.ellipse(x,318,42,25,0,0,7);g.fill()}g.strokeStyle=HITAM;g.lineWidth=11;if(jenis!=='kedip'&&jenis!=='senang')for(const [x,k] of [[138,-1],[374,1]])for(const [a,l] of [[.35,30],[.68,31],[1.02,27]]){const px=x+k*Math.cos(a)*64,py=220-Math.sin(a)*86;g.beginPath();g.moveTo(px,py);g.quadraticCurveTo(px+k*l*.6,py-l*.15,px+k*l*.85,py-l*.75);g.stroke()}}
 const t=new T.CanvasTexture(c);t.encoding=T.sRGBEncoding;t.anisotropy=4;return t}

let bahan,geo;
function siapkan(logo){
 const kain=new T.MeshStandardMaterial({vertexColors:true,roughness:.7,metalness:0}),licin=new T.MeshStandardMaterial({vertexColors:true,roughness:.38,metalness:.05}),logam=new T.MeshStandardMaterial({color:'#e6e8ea',metalness:.5,roughness:.3,flatShading:true,envMapIntensity:1.5});
 const lg=new T.MeshStandardMaterial({map:logo,transparent:true,roughness:.7,polygonOffset:true,polygonOffsetFactor:-2,depthWrite:false});
 const daftarMuka=g=>{const m={};for(const j of ['biasa','kedip','senang','ngomong','fokus'])m[j]=new T.MeshStandardMaterial({map:wajah(j,g),transparent:true,roughness:.45,polygonOffset:true,polygonOffsetFactor:-2,depthWrite:false});return m};
 const kerudung=new T.MeshStandardMaterial({vertexColors:true,roughness:.82,metalness:0,side:T.DoubleSide});
 bahan={kain,licin,logam,lg,muka:daftarMuka(0),mukaG:daftarMuka(1),kerudung};
 const badan=(jaket,gadis)=>{const prof=[[.001,0],[.232,0],[.246,.04],[.252,.13],[.243,.27],[.216,.36],[.15,.412],[.001,.42]].map(p=>new T.Vector2(...p)),depan=prof.slice(1,7).map(p=>new T.Vector2(p.x+.005,p.y));
  const a=[b(new T.LatheGeometry(prof,30),jaket,{sz:.8}),b(new T.LatheGeometry(depan,8,-.33,.66),PUTIH,{sz:.8}),
   b(cyl(.25,.243,.062,30),jaket,{y:.022,sz:.8}),b(cyl(.2535,.2525,.012,30),PUTIH,{y:.034,sz:.8}),b(cyl(.2505,.2495,.012,30),PUTIH,{y:.008,sz:.8}),
   b(cincin(.148,.03),jaket,{y:.4,rx:Math.PI/2,sy:.86}),b(cincin(.15,.0315),PUTIH,{y:.402,rx:Math.PI/2,sy:.86,sz:.32}),
   b(cyl(.218,.206,.13,26),HITAM,{y:-.05,sz:.82})];
  [.07,.16,.25,.33].forEach((y,i)=>{const r=.262-(i===3?.022:0)-(i===2?.008:0);a.push(b(bola(.0145,10),'#fff',{x:Math.sin(-.43)*r,y,z:Math.cos(-.43)*r*.8}))});
  [-1,1].forEach(s=>a.push(b(box(.012,.075,.02),MERAHTUA,{x:Math.sin(s*.82)*.249,y:.11,z:Math.cos(.82)*.249*.8,ry:s*.8,rz:s*.45})));
  /* tali celana */
  if(!gadis)a.push(b(cincin(.022,.006,12),'#fff',{x:-.02,y:-.035,z:.182,sx:1.2}),b(cincin(.022,.006,12),'#fff',{x:.026,y:-.035,z:.182,sx:1.2}),b(kapsul(.006,.05),'#fff',{x:-.018,y:-.075,z:.18,rz:-.15}),b(kapsul(.006,.05),'#fff',{x:.022,y:-.075,z:.18,rz:.15}));
  return gabung(a)};
 const lengan=(sel)=>gabung([b(kapsul(.082,.1),sel,{y:-.085}),b(bola(.088,16),sel,{y:-.01,sy:.95})]);
 const siku=(sel,g)=>gabung([b(kapsul(.075,.08),sel,{y:-.07}),b(cyl(.079,.076,.062,20),g,{y:-.165}),b(cyl(.0805,.0795,.013,20),'#fff',{y:-.152}),b(cyl(.0795,.0785,.013,20),'#fff',{y:-.177})]);
 const tangan=s=>gabung([b(bola(.07,16),'#fff',{y:-.05,sz:.72}),b(kapsul(.024,.04),'#fff',{x:-s*.062,y:-.055,z:.022,rz:-s*.75,rx:-.3}),...[-1,0,1].map(i=>b(kapsul(.0235,.042),'#fff',{x:i*.037,y:-.112+Math.abs(i)*.008,z:.006,rx:-.28}))]);
 const paha=s=>gabung([b(cyl(.108,.128,.2,20),HITAM,{y:-.07}),b(box(.014,.19,.05),'#fff',{x:s*.117,y:-.07,rz:s*.1}),b(cyl(.1285,.1295,.014,20),'#000',{y:-.168})]);
 const betis=gabung([b(cyl(.066,.062,.2,18),PUTIH,{y:-.07}),b(cyl(.0668,.0662,.018,18),MERAH,{y:-.055}),b(cyl(.0662,.0658,.01,18),MERAH,{y:-.085})]);
 const sepatu=gabung([b(bulatKotak(.17,.345,.016,.08),HITAM,{y:-.13,z:.05}),b(bulatKotak(.176,.352,.042,.084),'#fff',{y:-.114,z:.05}),
  b(bola(.09,20),MERAH,{y:-.05,z:-.015,sx:.88,sy:.82,sz:1.15}),b(bola(.088,20),MERAH,{y:-.066,z:.075,sx:.9,sy:.62,sz:1.05}),b(bola(.086,20),'#fff',{y:-.068,z:.15,sx:.93,sy:.6,sz:.78}),
  b(cyl(.07,.076,.05,18),MERAH,{y:-.002,z:-.012}),b(cyl(.0725,.0715,.012,18),'#fff',{y:.02,z:-.012}),
  ...[0,1,2].map(i=>b(kapsul(.0085,.07),'#fff',{y:-.008-i*.017,z:.062+i*.03,rz:Math.PI/2,rx:.4})),b(box(.05,.014,.075),'#fff',{y:.004,z:.045,rx:.5})]);
 const corong=(()=>{const v=[[-.27,.45,.09],[-.27,.45,-.09],[-.5,.462,0],[-.235,.14,0]],f=[[0,1,2],[0,2,3],[2,1,3],[1,0,3]],p=[];f.forEach(t=>t.forEach(i=>p.push(...v[i])));const g=new T.BufferGeometry();g.setAttribute('position',new T.BufferAttribute(new Float32Array(p),3));g.computeVertexNormals();return g})();
 const kepalaLogam=gabung([b(cyl(.305,.245,.4,8),'#fff',{y:.26}),b(cyl(.312,.309,.022,8),'#fff',{y:.462}),b(cyl(.2,.15,.075,8),'#fff',{y:.035}),b(corong,'#fff'),b(box(.13,.022,.13),'#fff',{x:-.31,y:.468}),b(box(.1,.085,.075),'#fff',{x:.325,y:.425})]);
 const gagang=new T.TubeGeometry(new T.CatmullRomCurve3([[.355,.435],[.45,.44],[.525,.385],[.525,.3],[.468,.2],[.445,.11],[.41,.075]].map(p=>new T.Vector3(p[0],p[1],0))),26,.036,10);
 const topi=w=>gabung([b(new T.SphereGeometry(.262,28,12,0,Math.PI*2,0,Math.PI/2),w,{y:.476,sy:.92}),b(cyl(.264,.264,.03,28),w,{y:.478}),b(new T.CylinderGeometry(.262,.262,.016,24,1,false,-1.05,2.1),w,{y:.475,z:.062,sz:1.2,rx:.02}),b(bola(.024,10),w,{y:.72,sy:.6}),b(gagang,HITAM),b(bola(.038,12),HITAM,{x:.408,y:.072}),b(cyl(.02,.02,.085,12),'#9a9da0',{x:.33,y:.43,rx:Math.PI/2})]);
 /* Kerudung: kain bulat dengan bukaan lonjong di wajah, lanjut menutup leher dan dada; gamis panjang menutup kaki */
 const PW={x:.335,y:.352,z:.366,cy:.262},tepiW=u=>{const a=.206,q=Math.sin(u)>0?.178:.2,x=a*Math.cos(u)/PW.x,y=q*Math.sin(u)/PW.y;return[Math.acos(Math.sqrt(Math.max(0,1-x*x-y*y))),Math.atan2(y,x)]};
 const titikW=(u,s,o=0)=>{const [t0,p]=tepiW(u),t=t0+(Math.PI-t0)*s,l=1+o+(s>.02&&s<.98?Math.sin(p*7+s*5)*.006*Math.sin(s*Math.PI):0);return new T.Vector3(PW.x*l*Math.sin(t)*Math.cos(p),PW.cy+PW.y*l*Math.sin(t)*Math.sin(p),PW.z*l*Math.cos(t))};
 const kainKepala=(()=>{const nu=52,ns=18,p=[],ix=[],u2=[];for(let j=0;j<=ns;j++)for(let i=0;i<=nu;i++){const v=titikW(i/nu*Math.PI*2,j/ns);if(v.y<.0)v.y=v.y*.55;p.push(v.x,v.y,v.z);u2.push(0,0)}for(let j=0;j<ns;j++)for(let i=0;i<nu;i++){const a=j*(nu+1)+i,c=a+nu+1;ix.push(a,a+1,c,a+1,c+1,c)}const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(p,3));g.setAttribute('uv',new T.Float32BufferAttribute(u2,2));g.setIndex(ix);g.computeVertexNormals();return g})();
 const tepiKain=new T.TubeGeometry(new T.CatmullRomCurve3([...Array(28)].map((_,i)=>titikW(i/28*Math.PI*2,0,.004)),true),72,.0135,8,true);
 const jatuh=(()=>{const g=new T.LatheGeometry([[.262,.6],[.285,.545],[.297,.48],[.304,.42],[.314,.34],[.326,.25],[.334,.16],[.333,.12],[.322,.112]].map(p=>new T.Vector2(...p)),64),P=g.attributes.position;for(let i=0;i<P.count;i++){const x=P.getX(i),y=P.getY(i),z=P.getZ(i),a=Math.atan2(x,z),dp=(1+Math.cos(a))/2,t=Math.min(1,Math.max(0,(.5-y)/.38)),u=Math.max(0,(y-.4)/.2),l=1+(Math.sin(a*10)*.6+Math.sin(a*17+1)*.4)*.026*t-u*dp*dp*.1;P.setXYZ(i,x*l,y-u*dp*dp*.135-t*(.075*Math.max(0,Math.cos(a))**3+.03*Math.max(0,-Math.cos(a))),z*l*(.93-.03*t))}g.computeVertexNormals();return g})();
 const tb=(p,r,n=26)=>new T.TubeGeometry(new T.CatmullRomCurve3(p.map(q=>new T.Vector3(...q))),n,r,8);
 const lipat=w=>[b(tb([[-.25,.47,.1],[-.16,.4,.235],[-.02,.345,.292],[.13,.375,.262],[.24,.45,.13]],.021),w),b(tb([[-.27,.4,.09],[-.17,.31,.25],[-.02,.24,.305],[.12,.27,.282]],.015),w),b(bola(.019,12),'#d8b36a',{x:.135,y:.378,z:.283})];
 const rokD=(()=>{const g=new T.LatheGeometry([[.001,.03],[.222,.03],[.236,-.04],[.258,-.18],[.292,-.32],[.318,-.425],[.31,-.43]].map(p=>new T.Vector2(...p)),40),P=g.attributes.position;for(let i=0;i<P.count;i++){const x=P.getX(i),y=P.getY(i),z=P.getZ(i),t=Math.max(0,-y/.43),l=1+Math.sin(Math.atan2(x,z)*8)*.03*t;P.setXYZ(i,x*l,y,z*l*.88)}g.computeVertexNormals();return g})();
 const lapisK=new T.TubeGeometry(new T.CatmullRomCurve3([...Array(22)].map((_,i)=>titikW(-.35+i/21*(Math.PI+.7),.13,.004))),60,.011,7);
 const lipatB=[[.42,-.5,3.64],[.62,-.2,3.34],[.8,.1,3.04]].map(([q,a,z])=>new T.TubeGeometry(new T.CatmullRomCurve3([...Array(16)].map((_,i)=>titikW(a+(z-a)*i/15,q+Math.sin(i/15*Math.PI)*.05,-.004))),40,.0125,7));
 const gadis=(w,rok)=>({kerudung:gabung([b(kainKepala,w),b(lapisK,w),...lipatB.map(g=>b(g,w)),b(tepiKain,'#fffaf3')]),jatuh:gabung([b(jatuh,w),...lipat(w)]),rok:gabung([b(rokD,rok),b(cyl(.3185,.3205,.018,40,true),'#fff',{y:-.395,sz:.88})]),
  rokDuduk:gabung([b(bulatKotak(.46,.44,.2,.1),rok,{y:-.135,z:.1}),b(bulatKotak(.45,.17,.3,.07),rok,{y:-.36,z:.245}),b(bulatKotak(.454,.174,.018,.07),'#fff',{y:-.345,z:.245})])});
 const wadahG=gabung([b(cyl(.272,.236,.36,8),'#fff',{y:.245}),b(cyl(.2,.15,.075,8),'#fff',{y:.035})]),gagangG=gabung([b(gagang,HITAM,{x:-.05}),b(bola(.038,12),HITAM,{x:.358,y:.072}),b(box(.09,.085,.075),'#c9ccd0',{x:.3,y:.425})]);
 geo={stik:gabung([b(bulatKotak(.15,.075,.032,.03),'#fff',{y:-.016}),b(kapsul(.02,.045),'#fff',{x:.07,y:-.004,z:.04,rx:Math.PI/2-.15,rz:0,ry:.25}),b(kapsul(.02,.045),'#fff',{x:-.07,y:-.004,z:.04,rx:Math.PI/2-.15,ry:-.25}),b(cyl(.013,.013,.014,12),HITAM,{x:.032,y:.02,z:.012}),b(cyl(.013,.013,.014,12),HITAM,{x:-.032,y:.02,z:.012}),b(box(.05,.004,.024),'#22252b',{y:.017,z:-.018})]),badanG:badan(MERAH,1),betisG:gabung([b(cyl(.066,.062,.2,18),'#2a2426',{y:-.07})]),girl1:gadis('#ecd9bd','#2a2426'),girl2:gadis('#b98d6b','#2a2426'),wadahG,gagangG,merah:{badan:badan(MERAH),lengan:lengan(PUTIH),siku:siku(PUTIH,MERAH),topi:topi(HITAM)},hitam:{badan:badan('#1f1f22'),lengan:lengan(PUTIH),siku:siku(PUTIH,'#1f1f22'),topi:topi(MERAH)},merahTopi:{badan:badan(MERAH),lengan:lengan(PUTIH),siku:siku(PUTIH,MERAH),topi:topi(MERAH)},
  tKi:tangan(1),tKa:tangan(-1),pKi:paha(1),pKa:paha(-1),betis,sepatu,kepalaLogam,
  muka:new T.CylinderGeometry(.3085,.2485,.4,2,1,true,-Math.PI/4,Math.PI/2),
  lgTopi:new T.SphereGeometry(.2655,14,8,Math.PI/2-.52,1.04,.66,.62),
  lgDada:new T.LatheGeometry([new T.Vector2(.2585,.215),new T.Vector2(.247,.3)],6,.4,.52),lgPunggung:new T.LatheGeometry([new T.Vector2(.259,.12),new T.Vector2(.247,.32)],10,Math.PI-.66,1.32)};
}
const mesh=(g,m,bayang=true)=>{const x=new T.Mesh(g,m);x.castShadow=bayang;x.receiveShadow=false;return x};
/* Kerangka: akar > badan > kepala, lengan; akar > paha > betis > kaki */
function buat(warna='merah',stik){const W=/^girl/.test(warna)?geo[warna]:null,G=W?geo.merah:geo[warna],k={},grup=(o,x,y,z)=>{const g=new T.Group();g.position.set(x,y,z);o.add(g);return g};
 k.induk=new T.Group();k.akar=grup(k.induk,0,0,0);k.pinggul=grup(k.akar,0,.5,0);k.badan=grup(k.pinggul,0,.02,0);k.badan.add(mesh(W?geo.badanG:G.badan,bahan.kain));
 if(!W){k.badan.add(mesh(geo.lgDada,bahan.lg,false),mesh(geo.lgPunggung,bahan.lg,false));k.badan.children.slice(-2).forEach(m=>m.scale.z=.8)}else k.badan.add(mesh(W.jatuh,bahan.kerudung));
 k.kepala=grup(k.badan,0,.425,0);k.kepala.scale.setScalar(1.12);if(W){k.kepala.add(mesh(geo.wadahG,bahan.logam),mesh(geo.gagangG,bahan.licin),mesh(W.kerudung,bahan.kerudung));k.rok=mesh(W.rok,bahan.kerudung);k.rokDuduk=mesh(W.rokDuduk,bahan.kain);k.rokDuduk.visible=false;k.pinggul.add(k.rok,k.rokDuduk)}else{k.kepala.add(mesh(geo.kepalaLogam,bahan.logam),mesh(G.topi,bahan.licin),mesh(geo.lgTopi,bahan.lg,false));k.kepala.children[2].position.y=.468;k.kepala.children[2].scale.y=.95}k.daftarMuka=W?bahan.mukaG:bahan.muka;
 k.muka=mesh(geo.muka,k.daftarMuka.biasa,false);k.muka.position.y=W?.266:.26;if(W)k.muka.scale.set(.93,.9,.95);k.kepala.add(k.muka);
 for(const [s,n] of [[1,'Ki'],[-1,'Ka']]){k['bahu'+n]=grup(k.badan,s*.238,.335,0);k['bahu'+n].add(mesh(G.lengan,bahan.kain));k['siku'+n]=grup(k['bahu'+n],0,-.19,0);k['siku'+n].add(mesh(G.siku,bahan.kain));k['tangan'+n]=grup(k['siku'+n],0,-.195,0);k['tangan'+n].add(mesh(geo['t'+n],bahan.kain));
  k['paha'+n]=grup(k.pinggul,s*.112,-.02,0);if(!W)k['paha'+n].add(mesh(geo['p'+n],bahan.kain));k['lutut'+n]=grup(k['paha'+n],0,-.165,0);k['lutut'+n].add(mesh(W?geo.betisG:geo.betis,bahan.kain));k['kaki'+n]=grup(k['lutut'+n],0,-.17,0);k['kaki'+n].add(mesh(geo.sepatu,bahan.kain))}
 const m=new T.Group();m.visible=false;m.add(mesh(gabung([b(cyl(.045,.036,.09,16),'#fff'),b(cyl(.0465,.0445,.032,16),MERAH,{y:-.004}),b(cyl(.048,.048,.012,16),HITAM,{y:.048})]),bahan.kain));m.position.set(0,-.09,.075);m.rotation.x=1.3;k.tanganKa.add(m);k.gelas=m;if(stik){k.stik=mesh(geo.stik,bahan.licin);k.stik.scale.setScalar(1.25);k.stik.visible=false;k.badan.add(k.stik)}
 return new Tokoh(k)}

/* Sudut sendi yang dikejar tiap gerakan; semuanya diredam supaya perpindahannya halus */
const NOL={py:0,px:0,pz:0,bx:0,by:0,bz:0,kx:0,ky:0,kz:0,aKx:0,aKz:.13,aKy:0,sK:-.25,aRx:0,aRz:-.13,aRy:0,sR:-.25,tKx:0,tRx:0,hKx:0,hKz:.03,lK:.04,fK:0,hRx:0,hRz:-.03,lR:.04,fR:0,gepeng:0};
const SENDI=Object.keys(NOL),STIK=[.12,.36];
class Tokoh{constructor(k){Object.assign(this,k);this.v={...NOL};this.g={...NOL};this.t=Math.random()*20;this.fase=Math.random()*6;this.aksi='diam';this.kedipNanti=1+Math.random()*3;this.kedip=0;this.acak=Math.random()*10;this.sejak=0}
 ganti(a){if(this.aksi!==a){this.aksi=a;this.sejak=0}}
 langkah(dt,o){this.t+=dt;this.sejak+=dt;const t=this.t,g=Object.assign(this.g,NOL),s=Math.sin,c=Math.cos,a=this.aksi,z=this.acak;let laju=9,muka='biasa';
  const napas=s(t*1.9+z);
  if(a==='jalan'){this.fase+=dt*o.irama;const f=this.fase,p=s(f),q=c(f);laju=22;g.py=-.018+Math.abs(c(f))*.05;g.pz=p*.045;g.px=0;
   g.hKx=-p*.72;g.hRx=p*.72;g.lK=.12+Math.max(0,q)*1.05;g.lR=.12+Math.max(0,-q)*1.05;g.fK=-.1+Math.max(0,-p)*.42-Math.max(0,q)*.2;g.fR=-.1+Math.max(0,p)*.42-Math.max(0,-q)*.2;
   g.by=p*.2;g.bx=.09;g.bz=-p*.05;g.kx=-.05+Math.abs(p)*.05;g.ky=-p*.16+s(t*.7+z)*.1;g.kz=p*.05+(o.belok||0)*.14;
   g.aKx=p*.85;g.aRx=-p*.85;g.sK=-.55-Math.max(0,-p)*.55;g.sR=-.55-Math.max(0,p)*.55;g.aKz=.2;g.aRz=-.2;g.tKx=-p*.25;g.tRx=p*.25;g.gepeng=Math.abs(p)*.02-.01}
  else if(a==='duduk'||a==='pikir'||a==='ngopi'||a==='regang'||a==='telepon'||a==='main'||a==='gol'||a==='kalah'||a==='simak'||a==='catat'||a==='omong'){laju=8;g.hKx=-1.42;g.hRx=-1.42;g.hKz=.13;g.hRz=-.13;g.lK=1.28+s(t*2.1+z)*.12;g.lR=1.28+s(t*2.1+z+1.6)*.12;g.fK=.15+s(t*2.1+z)*.12;g.fR=.15;g.bx=.07+napas*.012;g.by=s(t*.45+z)*.07;g.kx=.08+s(t*.8+z)*.04;g.ky=s(t*.5+z)*.3;g.kz=s(t*.6+z)*.06;
   const m=s(t*.55+z)>-.35,j=m?1:.12;g.aKx=-.78+s(t*13)*.05*j;g.aRx=-.78+s(t*13+2)*.05*j;g.sK=-.98+s(t*17+1)*.08*j;g.sR=-.98+s(t*15)*.08*j;g.aKz=.02;g.aRz=-.02;g.aKy=-.2;g.aRy=.2;g.tKx=-.15+s(t*19)*.22*j;g.tRx=-.15+s(t*18+2)*.22*j;muka=m?'fokus':'biasa';
   if(a==='simak'){laju=6;const n=Math.max(0,s(t*.5+z)-.55)*2;g.aKx=g.aRx=-.74;g.sK=g.sR=-1.16;g.aKy=-.42;g.aRy=.42;g.tKx=g.tRx=-.1;g.bx=.06+napas*.014;g.by=0;g.ky=0;g.kx=.05+Math.abs(s(t*3.4))*.13*n;g.kz=s(t*.5+z)*.07;muka=s(t*.37+z*2)>.55?'senang':'biasa'}
   if(a==='catat'){laju=8;g.aRx=-.86+s(t*7)*.03;g.sR=-1.0+s(t*9)*.05;g.aRy=.22+s(t*2.3)*.14;g.tRx=-.1+s(t*11)*.12;g.aKx=-.7;g.sK=-1.1;g.aKy=-.4;g.bx=.17;g.kx=.24;g.ky=.05;muka='fokus'}
   if(a==='omong'){laju=10;g.aKx=-.86+s(t*2.9+z)*.26;g.sK=-1.3+s(t*4.1)*.36;g.aRx=-.8+s(t*2.5+1+z)*.32;g.sR=-1.35+s(t*3.7+2)*.4;g.aKz=.16+s(t*2.1)*.12;g.aRz=-.16+s(t*2.7)*.12;g.aKy=g.aRy=0;g.tKx=s(t*4.6)*.3;g.tRx=s(t*4.2+1)*.3;g.bx=.12+s(t*1.6)*.03;g.by=s(t*1.3)*.08;g.kx=.02+s(t*3.4)*.08;g.kz=s(t*2.1)*.08;muka=s(t*11)+s(t*7.3)>.1?'ngomong':'biasa'}
   if(a==='main'){const q=s(t*.9+z)+s(t*2.1+z*2)*.6;laju=9;g.aKx=g.aRx=-.62;g.sK=g.sR=-1.12;g.aKy=-.5;g.aRy=.5;g.aKz=-.03;g.aRz=.03;g.tKx=.1+s(t*17)*.1;g.tRx=.1+s(t*15+1)*.1;g.bx=.12+s(t*1.3+z)*.03;g.bz=-q*.05;g.by=q*.05;g.kx=.06+s(t*1.1+z)*.03;g.ky=s(t*.8+z)*.1;g.kz=-q*.06;muka=s(t*.6+z)>.72?'ngomong':'fokus'}
   if(a==='gol'){laju=15;const u=Math.abs(s(this.sejak*6.5));g.py=u*.07;g.aKx=g.aRx=-2.75;g.sK=g.sR=-.35-u*.35;g.aKz=.38;g.aRz=-.38;g.aKy=g.aRy=0;g.bx=-.1;g.kx=-.14;g.kz=s(this.sejak*6.5)*.1;g.ky=0;g.tKx=g.tRx=0;muka='senang'}
   if(a==='kalah'){laju=6;g.aKx=g.aRx=-.5;g.sK=g.sR=-.85;g.aKy=-.35;g.aRy=.35;g.bx=.26;g.kx=.34;g.ky=s(this.sejak*4)*.2;g.kz=.05;g.tKx=g.tRx=.1;muka='kedip'}
   if(a==='pikir'){g.aRx=-1.05;g.sR=-2.0;g.aRy=.55;g.kx=.02;g.kz=.16;g.ky=.25+s(t*.9)*.12;g.aKx=-.75;g.sK=-.95;muka='biasa'}
   if(a==='ngopi'){const u=Math.max(0,s(Math.min(this.sejak,4)*1.55-.6));g.aRx=-.8-u*.62;g.sR=-1.05-u*.92;g.aRy=.3+u*.25;g.kx=.05-u*.24;g.tRx=.15;muka=u>.6?'kedip':'biasa'}
   if(a==='regang'){const u=Math.min(1,this.sejak*1.6)*Math.min(1,Math.max(0,3.4-this.sejak)*1.6);g.aKx=-.78-u*2.15;g.aRx=-.78-u*2.15;g.sK=-.98+u*.75;g.sR=-.98+u*.75;g.aKz=.02+u*.28;g.aRz=-.02-u*.28;g.bx=.07-u*.26;g.kx=.08-u*.34;g.bz=s(t*2)*.07*u;muka=u>.4?'kedip':'biasa'}
   if(a==='telepon'){g.aRx=-1.15;g.sR=-2.15;g.aRz=-.5;g.kz=-.17;g.ky=s(t*.8)*.3;muka=s(t*9)>0?'ngomong':'biasa';g.aKx=-.6+s(t*2.4)*.2;g.sK=-1.3+s(t*2)*.3}}
  else{g.py=napas*.006;g.px=s(t*.7+z)*.022;g.bz=-s(t*.7+z)*.045;g.hKz=.05+s(t*.7+z)*.045;g.hRz=-.05+s(t*.7+z)*.045;g.lK=.06+Math.max(0,s(t*.7+z))*.1;g.lR=.06+Math.max(0,-s(t*.7+z))*.1;g.hKx=-g.lK*.5;g.hRx=-g.lR*.5;g.kz=s(t*.7+z)*.05;g.ky=s(t*.43+z)*.3;g.kx=s(t*.9+z)*.04;g.aKx=s(t*1.1+z)*.07;g.aRx=s(t*1.1+z+2)*.07;g.bx=napas*.015;
   if(a==='lapor'){laju=11;g.aKx=-.75+s(t*3.1+z)*.35;g.sK=-1.25+s(t*4.3)*.4;g.aRx=-.65+s(t*2.7+1+z)*.42;g.sR=-1.3+s(t*3.9+2)*.45;g.aKz=.25+s(t*2.3)*.15;g.aRz=-.25+s(t*2.9)*.15;g.tKx=s(t*5)*.35;g.tRx=s(t*4.6+1)*.35;g.ky=s(t*1.7)*.16;g.kx=s(t*3.6)*.09;g.kz=s(t*2.2)*.1;g.by=s(t*1.5)*.14;muka=s(t*11)+s(t*7.3)>.1?'ngomong':'biasa'}
   if(a==='dengar'){g.kx=.04+Math.max(0,s(t*2.6+z))*.16;g.ky=0;g.kz=s(t*.8+z)*.1;g.aRx=-.55;g.sR=-1.6;g.aRy=.7;g.aKx=-.5;g.sK=-1.55;g.aKy=-.7}
   if(a==='lambai'){laju=12;g.aRx=-.35;g.aRz=-2.45+s(t*9)*.16;g.sR=-.45;g.tRx=0;g.bz=.07;g.kz=.12+s(t*4.5)*.05;g.ky=0;g.py=Math.abs(s(t*4.5))*.02;muka='senang';g.aRy=s(t*9)*.3}
   if(a==='salam'){laju=9;g.aKx=-.78;g.aRx=-.78;g.sK=-1.75;g.sR=-1.75;g.aKy=-.62;g.aRy=.62;g.aKz=.02;g.aRz=-.02;g.tKx=.35;g.tRx=.35;g.bx=.16;g.kx=.14+s(t*2.2)*.03;g.ky=0;g.kz=0;muka=s(t*10)+s(t*6.7)>.2?'ngomong':'senang'}
   if(a==='lompat'){laju=20;const u=(this.sejak*1.35)%1,n=Math.max(0,s((u-.22)/.78*Math.PI));g.py=u<.22?-.09*s(u/.22*Math.PI):n*.42;const j=u<.22?1:0;g.hKx=g.hRx=j?-.55:-.25-n*.35;g.lK=g.lR=j?1.0:.3+n*.85;g.fK=g.fR=j?-.4:.5*n;g.aKx=g.aRx=j?.55:-2.7;g.aKz=.25+n*.2;g.aRz=-.25-n*.2;g.sK=g.sR=-.35;g.bx=j?.25:-.08;g.kx=-.12*n;g.gepeng=j?.06:-.045*n;muka='senang'}
   if(a==='joget'){laju=16;const f=o.ketuk*Math.PI,p=s(f),q=c(f),v=(Math.floor(o.ketuk/8)+Math.floor(z))%3;g.py=-.03+Math.abs(p)*.045;g.px=p*.055;g.bz=-p*.13;g.by=q*.16;g.hKz=.09+p*.05;g.hRz=-.09+p*.05;g.lK=.22+Math.max(0,p)*.4;g.lR=.22+Math.max(0,-p)*.4;g.hKx=-g.lK*.5;g.hRx=-g.lR*.5;g.kz=p*.15;g.kx=Math.abs(q)*.1;g.ky=q*.12;
    if(v===0){g.aKx=-.9+p*.5;g.aRx=-.9-p*.5;g.sK=-1.45;g.sR=-1.45;g.aKz=.3;g.aRz=-.3}else if(v===1){g.aKx=-2.5;g.aRx=-2.5;g.aKz=.3+p*.35;g.aRz=-.3+p*.35;g.sK=-.4;g.sR=-.4}else{g.aKx=-.3;g.aRx=-.3;g.aKz=1.15+p*.35;g.aRz=-1.15+p*.35;g.sK=-1-p*.6;g.sR=-1+p*.6}muka='senang'}}
  /* waktu meeting: menoleh ke yang lagi ngomong atau ke TV */
  if(o.tengok!=null&&a!=='gol'){const k=a==='catat'?.25:a==='ngopi'?.5:1;g.ky=o.tengok*.72*k;g.by=o.tengok*.24*k}
  if(this.rok&&a==='jalan'){g.hKx*=.62;g.hRx*=.62;g.lK*=.62;g.lR*=.62}
  /* angguk mengikuti musik */
  if(o.ketuk!=null&&a!=='joget'&&a!=='lompat'){const u=Math.max(0,Math.sin(o.ketuk*Math.PI));g.kx+=u*.07;if(a!=='jalan')g.py+=u*.008}
  const r=1-Math.exp(-laju*dt),v=this.v,rk=1-Math.exp(-(laju*.62)*dt);for(const n of SENDI)v[n]+=(g[n]-v[n])*(n[0]==='k'||n[0]==='t'?rk:r);
  this.akar.position.set(v.px,v.py,0);this.akar.rotation.z=v.pz;this.akar.scale.set(1+v.gepeng*.6,1-v.gepeng,1+v.gepeng*.6);
  this.badan.rotation.set(v.bx,v.by,v.bz);this.kepala.rotation.set(v.kx-(this.tengadah??.2),v.ky,v.kz);
  this.bahuKi.rotation.set(v.aKx,v.aKy,v.aKz);this.bahuKa.rotation.set(v.aRx,v.aRy,v.aRz);this.sikuKi.rotation.x=v.sK;this.sikuKa.rotation.x=v.sR;this.tanganKi.rotation.x=v.tKx;this.tanganKa.rotation.x=v.tRx;
  this.pahaKi.rotation.set(v.hKx,0,v.hKz);this.pahaKa.rotation.set(v.hRx,0,v.hRz);this.lututKi.rotation.x=v.lK;this.lututKa.rotation.x=v.lR;this.kakiKi.rotation.x=v.fK;this.kakiKa.rotation.x=v.fR;
  if(this.rok){const d=(v.hKx+v.hRx)/2<-.85,h=Math.abs(v.hKx-v.hRx);this.rok.visible=!d;this.rokDuduk.visible=d;this.rok.scale.z=1+h*.42;this.rok.rotation.x=Math.max(-.35,(v.hKx+v.hRx)*.22);this.rok.rotation.z=(v.hKz+v.hRz)*.5}
  this.gelas.visible=a==='ngopi'||!!this.bawaGelas;if(this.stik){const y=this.stik.visible=a==='main'||a==='kalah';if(y){this.stik.position.set(0,STIK[0]+(v.aKx+.62)*-.2,STIK[1]);this.stik.rotation.set(.35-v.bx*.4,0,0)}}
  this.kedipNanti-=dt;if(this.kedipNanti<0){this.kedip=.13;this.kedipNanti=1.6+Math.random()*3.6}if(this.kedip>0){this.kedip-=dt;if(muka!=='senang')muka='kedip'}
  if(this.ekspresi!==muka){this.ekspresi=muka;this.muka.material=this.daftarMuka[muka]}}
}
return {siapkan,buat,gabung,b,box,cyl,bola,kapsul,bulatKotak,cincin,warna:{MERAH,MERAHTUA,PUTIH,HITAM}};
})();
