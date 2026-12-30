/* Mode tanpa server: HP ini punya kunci sendiri. Laporan dikirim dalam keadaan terkunci dan cuma bisa dibuka di HP ini. */
window.KunciHP=(()=>{
const DB='wills-office',b64=b=>btoa(String.fromCharCode(...new Uint8Array(b))).replace(/\+/g,'-').replace(/\//g,'_').replace(/=+$/,''),dari=s=>Uint8Array.from(atob(s.replace(/-/g,'+').replace(/_/g,'/')),c=>c.charCodeAt(0));
const buka=()=>new Promise((y,n)=>{const r=indexedDB.open(DB,1);r.onupgradeneeded=()=>r.result.createObjectStore('k');r.onsuccess=()=>y(r.result);r.onerror=()=>n(r.error)});
const satu=(d,m,f)=>new Promise((y,n)=>{const t=d.transaction('k',m),r=f(t.objectStore('k'));t.oncomplete=()=>y(r.result);t.onerror=()=>n(t.error)});
const alg={name:'ECDH',namedCurve:'P-256'};
async function ambil(){const d=await buka();let k=await satu(d,'readonly',s=>s.get('pasangan'));if(!k){k=await crypto.subtle.generateKey(alg,false,['deriveBits']);await satu(d,'readwrite',s=>s.put(k,'pasangan'));navigator.storage?.persist?.().catch(()=>{})}
 const pub=await crypto.subtle.exportKey('raw',k.publicKey),h=await crypto.subtle.digest('SHA-256',pub);return{k,pub,kode:'WILLS-'+b64(pub),berkas:[...new Uint8Array(h)].slice(0,10).map(x=>x.toString(16).padStart(2,'0')).join('')}}
async function isi(o,p){const e=await crypto.subtle.importKey('raw',dari(p.e),alg,false,[]),s=await crypto.subtle.deriveBits({name:'ECDH',public:e},o.k.privateKey,256),h=await crypto.subtle.importKey('raw',s,'HKDF',false,['deriveKey']),a=await crypto.subtle.deriveKey({name:'HKDF',hash:'SHA-256',salt:dari(p.s),info:new TextEncoder().encode('wills-office-1')},h,{name:'AES-GCM',length:256},false,['decrypt']);
 return JSON.parse(new TextDecoder().decode(await crypto.subtle.decrypt({name:'AES-GCM',iv:dari(p.i)},a,dari(p.c))))}
return{ambil,isi}})();
