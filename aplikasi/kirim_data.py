# Kunci laporan untuk tiap HP yang terdaftar. Pakai: python3 kirim_data.py <folder situs>. Kode HP dibaca dari kunci.txt (satu per baris).
import sys,os,json,base64,hashlib,subprocess
from cryptography.hazmat.primitives.asymmetric import ec
from cryptography.hazmat.primitives.kdf.hkdf import HKDF
from cryptography.hazmat.primitives import hashes,serialization as S
from cryptography.hazmat.primitives.ciphers.aead import AESGCM
H=sys.argv[1];A=os.path.dirname(os.path.abspath(__file__))
b=lambda x:base64.urlsafe_b64encode(x).decode().rstrip('=');d=lambda x:base64.urlsafe_b64decode(x+'='*(-len(x)%4))
isi=subprocess.run(['node','-e',"global.window={};require(process.argv[1]);process.stdout.write(JSON.stringify(window.WILLS_DATA))",os.environ.get('DATA','/home/claude/office/js/data.js')],capture_output=True,text=True,check=True).stdout
put=json.load(open(A+'/putusan.json')) if os.path.exists(A+'/putusan.json') else {}
teks=json.dumps({'data':json.loads(isi),'putusan':put,'tautan':os.environ.get('TAUTAN','')},ensure_ascii=False).encode()
os.makedirs(H+'/data',exist_ok=True);n=0
for l in open(A+'/kunci.txt'):
    l=l.split('#')[0].strip()
    if not l:continue
    assert l.startswith('WILLS-');pub=d(l[6:]);P=ec.EllipticCurvePublicKey.from_encoded_point(ec.SECP256R1(),pub)
    e=ec.generate_private_key(ec.SECP256R1());g=os.urandom(16);iv=os.urandom(12)
    k=HKDF(hashes.SHA256(),32,g,b'wills-office-1').derive(e.exchange(ec.ECDH(),P))
    json.dump({'v':1,'e':b(e.public_key().public_bytes(S.Encoding.X962,S.PublicFormat.UncompressedPoint)),'s':b(g),'i':b(iv),'c':b(AESGCM(k).encrypt(iv,teks,None))},open(f'{H}/data/{hashlib.sha256(pub).hexdigest()[:20]}.json','w'));n+=1
print('terkunci untuk',n,'HP')
