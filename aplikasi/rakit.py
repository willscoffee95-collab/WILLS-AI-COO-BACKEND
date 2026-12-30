# Rakit aplikasi Wills Office dari sumber office yang sama dengan halaman di Claude
import json,os,re,shutil,hashlib
from PIL import Image,ImageDraw
O='/home/claude/office';S='/home/claude/app/sumber';H='/home/claude/app/situs'
alamat=open('/home/claude/app/alamat.txt').read().strip() if os.path.exists('/home/claude/app/alamat.txt') else ''
shutil.rmtree(H,ignore_errors=True)
for d in('js','moka','ikon'):os.makedirs(f'{H}/{d}')
for f in('moka','kantor','office'):shutil.copy(f'{O}/js/{f}.js',f'{H}/js/')
shutil.copy('/home/claude/uji3d/three.min.js',f'{H}/js/three.min.js');[shutil.copy(f'{S}/{x}.js',f'{H}/js/') for x in('app','kunci')]
for f in('logo.webp','logo-kecil.png','hati.webp','jempol.webp','kepalan.webp','lambai.webp','peace.webp','salam.webp','silang.webp','tunjuk.webp','girl1.webp','girl2.webp'):shutil.copy(f'{O}/moka/{f}',f'{H}/moka/')
shutil.copy(f'{O}/musik-jazz.mp3',H)
open(f'{H}/js/alamat.js','w').write('/* Alamat server Google Apps Script. Bukan rahasia: isinya tetap dikunci sandi. */\nwindow.OFFICE_ALAMAT='+json.dumps(alamat)+';\n')
# nama folder kode ikut versinya, supaya HP yang masih menyimpan versi lama langsung mengambil yang baru
KODE=('moka','kantor','office','kunci','app');vk='v-'+hashlib.sha256(b''.join(open(f'{H}/js/{x}.js','rb').read() for x in KODE)).hexdigest()[:8];os.makedirs(f'{H}/js/{vk}');[shutil.move(f'{H}/js/{x}.js',f'{H}/js/{vk}/{x}.js') for x in KODE]
s=open(f'{O}/index.html').read()
i=s.index('<meta name="claude:search"');j=s.index('\n',i);s=s[:i]+'''<meta name="description" content="Aplikasi office owner Wills Coffee.">
<meta name="robots" content="noindex,nofollow">
<meta http-equiv="Content-Security-Policy" content="default-src 'self'; script-src 'self'; style-src 'self' 'unsafe-inline' https://fonts.googleapis.com; font-src https://fonts.gstatic.com; img-src 'self' data: blob:; connect-src 'self' https://script.google.com https://script.googleusercontent.com; base-uri 'none'; form-action 'none'">
<meta name="referrer" content="no-referrer">
<meta name="theme-color" content="#d7000b">
<meta name="apple-mobile-web-app-capable" content="yes"><meta name="mobile-web-app-capable" content="yes">
<meta name="apple-mobile-web-app-title" content="Wills Office"><meta name="apple-mobile-web-app-status-bar-style" content="black-translucent">
<link rel="manifest" href="manifest.webmanifest"><link rel="icon" href="ikon/ikon-192.png"><link rel="apple-touch-icon" href="ikon/apple-180.png">'''+s[j:]
s=s.replace('<title>Office virtual Wills</title>','<title>Wills Office</title>',1)
i=s.index('<body>')+6;j=s.index('<script src="https://cdn.jsdelivr.net');tubuh=s[i:j]
k=tubuh.rindex('</div></section>');tubuh=tubuh[:k]+' <button id="keluar">Keluar dari HP ini</button>\n'+tubuh[k:]
tubuh=tubuh.replace('<h1 class="lihat0">Office virtual Wills</h1>','<h2 class="lihat0">Office virtual Wills</h2>').replace('Tampil di sini, cuma di akunmu','Tampil di sini, dikunci sandi').replace('Kerjanya pakai jatah Claude kamu, makanya laporannya dibatasi empat kali sehari.','')
s=s[:i]+'\n'+open(f'{S}/gerbang.html').read()+'<div id="isiOffice" hidden>\n'+tubuh.strip()+'\n</div>\n'+''.join(f'<script src="js/{vk+chr(47) if x in KODE else str()}{x}.js"></script>\n' for x in('three.min','moka','kantor','office','alamat','kunci','app'))+'</body>\n</html>\n'
open(f'{H}/index.html','w').write(s)
# ikon: Moka Boy di atas merah Wills
def ikon(n,isi,bulat=0):
    im=Image.new('RGB',(1024,1024),'#d7000b');d=ImageDraw.Draw(im);t=Image.open(f'{O}/moka/lambai.webp').convert('RGBA');t=t.crop(t.getbbox());w=int(1024*isi);h=round(t.height*w/t.width);t=t.resize((w,h),Image.LANCZOS)
    y=int(1024*(.5-isi*.5))-int(1024*.02);lapis=Image.new('RGBA',(1024,1024));lapis.paste(t,((1024-w)//2,max(int(1024*.07),y)),t);im.paste(lapis,mask=lapis);im.resize((n,n),Image.LANCZOS).save
    return im.resize((n,n),Image.LANCZOS)
ikon(192,.86).save(f'{H}/ikon/ikon-192.png',optimize=True);ikon(512,.86).save(f'{H}/ikon/ikon-512.png',optimize=True);ikon(512,.68).save(f'{H}/ikon/penuh-512.png',optimize=True);ikon(180,.84).save(f'{H}/ikon/apple-180.png',optimize=True)
json.dump({'id':'./','name':'Wills Office','short_name':'Wills Office','description':'Office virtual owner Wills Coffee','lang':'id','start_url':'./','scope':'./','display':'standalone','background_color':'#d7000b','theme_color':'#d7000b','icons':[{'src':'ikon/ikon-192.png','sizes':'192x192','type':'image/png'},{'src':'ikon/ikon-512.png','sizes':'512x512','type':'image/png'},{'src':'ikon/penuh-512.png','sizes':'512x512','type':'image/png','purpose':'maskable'}]},open(f'{H}/manifest.webmanifest','w'),ensure_ascii=False,indent=1)
isi=['./']+sorted(os.path.relpath(os.path.join(a,f),H) for a,_,fs in os.walk(H) for f in fs if f not in('index.html','musik-jazz.mp3'))
v=hashlib.sha256(b''.join(open(os.path.join(a,f),'rb').read() for a,_,fs in sorted(os.walk(H)) for f in sorted(fs))).hexdigest()[:10]
open(f'{H}/sw.js','w').write(open(f'{S}/sw.js').read().replace('%%VERSI%%',v).replace('%%ISI%%',json.dumps(isi)))
open(f'{H}/.nojekyll','w').write('');print('versi',v,len(isi),'berkas, alamat',bool(alamat))
