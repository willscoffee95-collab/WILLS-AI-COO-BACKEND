// Google tiruan: menjalankan Kode.gs asli dengan Sheet, properti, dan kunci palsu
const fs=require('fs'),vm=require('vm'),cr=require('crypto'),http=require('http');
function buat(){const tab=JSON.parse(fs.readFileSync('/home/claude/app/isi.json')),prop={};
const sheet=n=>tab[n]&&{getDataRange:()=>({getDisplayValues:()=>{const w=Math.max(...tab[n].map(r=>r.length));return tab[n].map(r=>[...r,...Array(w-r.length).fill('')])}}),appendRow:r=>tab[n].push(r.map(x=>String(x).replace(/^'/,''))),getRange:(b,k,h,l)=>({setValues:v=>v.forEach((r,i)=>r.forEach((x,j)=>{tab[n][b-1+i][k-1+j]=String(x).replace(/^'/,'')}))})};
const c={console,Date,JSON,Math,SpreadsheetApp:{getActiveSpreadsheet:()=>({getSheetByName:sheet}),getUi:()=>c.ui},PropertiesService:{getScriptProperties:()=>({getProperty:k=>prop[k]??null,setProperty:(k,v)=>{prop[k]=String(v)},deleteProperty:k=>{delete prop[k]}})},LockService:{getScriptLock:()=>({tryLock:()=>true,releaseLock:()=>{}})},
Utilities:{DigestAlgorithm:{SHA_256:1},Charset:{UTF_8:1},computeDigest:(_,t)=>[...cr.createHash('sha256').update(t).digest()].map(b=>b>127?b-256:b),getUuid:()=>cr.randomUUID(),formatDate:()=>'30/12/2026 13:40'},ContentService:{MimeType:{JSON:1},createTextOutput:t=>({t,setMimeType(){return this}})}};
vm.createContext(c);vm.runInContext(fs.readFileSync('/home/claude/app/Kode.gs','utf8'),c);
c.ui={ButtonSet:{},Button:{OK:'OK'},prompt:()=>({getSelectedButton:()=>'OK',getResponseText:()=>c.sandiBaru}),alert:t=>{c.pesan=t}};
return{c,tab,prop,post:o=>JSON.parse(c.doPost({postData:{contents:typeof o==='string'?o:JSON.stringify(o)}}).t),atur:s=>{c.sandiBaru=s;c.OFFICE_SANDI();return c.pesan}}}
module.exports=buat;
if(require.main===module){const g=buat();g.atur('contoh-sandi-uji');http.createServer((q,s)=>{const h={'Access-Control-Allow-Origin':'*'};if(q.url==='/tab'){s.writeHead(200,h);return s.end(JSON.stringify(g.tab))}if(q.url.startsWith('/jawab')){g.tab['Pertanyaan'].at(-1)[5]='Aman ditunda sampai malam ini.';s.writeHead(200,h);return s.end('ok')}let b='';q.on('data',d=>b+=d).on('end',()=>{s.writeHead(200,{...h,'Content-Type':'application/json'});s.end(JSON.stringify(g.post(b)))})}).listen(8124)}
