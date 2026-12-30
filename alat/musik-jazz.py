# "Sore di Gerobak": lagu jazz asli untuk office Wills. Trio piano, bas betot, drum sikat, plus gitar jazz dan vibraphone.
import mido, numpy as np, subprocess, wave
from scipy.signal import butter, sosfilt
BPM=116;TPB=480;R=np.random.default_rng(5)
F='F';A1=['Fmaj7','Gm7 C7','Am7','Dm7 D7b9','Gm7','C7','Am7 D7b9','Gm7 C7'];A2=A1[:6]+['Fmaj7','F6'];B=['Bbmaj7','Bbm7 Eb7','Am7','D7b9','Gm7','Em7b5 A7b13','Dm7 G7','Gm7 C7b9']
A3=A1[:6]+['Fmaj7','Gm7 C7']
FORM=A1+A2+B+A2+A1+A2+B+A3
AKAR=dict(C=0,Db=1,D=2,Eb=3,E=4,F=5,Gb=6,G=7,Ab=8,A=9,Bb=10,B=11)
KUAL={'maj7':[4,7,11,14],'6':[4,7,9,14],'m7':[3,7,10,14],'7':[4,9,10,14],'7b9':[4,7,10,13],'7b13':[4,8,10,13],'m7b5':[3,6,10,12]}
def urai(s):
    a=s[:2] if len(s)>1 and s[1]=='b' and s[:2] in AKAR else s[:1];return AKAR[a],s[len(a):]
ak=[]  # (ketuk mulai, panjang, akar, kualitas)
for i,b in enumerate(FORM):
    p=b.split();n=4/len(p)
    for j,c in enumerate(p):ak.append((i*4+j*n,n,*urai(c)))
NB=len(FORM)*4;ev=[]
def sw(t):  # ayunan
    k=int(np.floor(t));f=t-k;return k+(f*1.24 if f<=.5 else .62+(f-.5)*.76)
def nada(ch,m,t,d,v,gs=.006):
    a=sw(t)+R.normal(0,gs);z=sw(t+d)-.03;ev.append((a,z if z>a+.08 else a+.12,ch,int(m),int(np.clip(v+R.normal(0,3),1,120))))
# bas berjalan
pos=41
def dekat(pc,ref,lo=29,hi=50):return min((m for m in range(lo,hi+1) if m%12==pc%12),key=lambda m:(abs(m-ref),m))
for i,(t,n,r,q) in enumerate(ak):
    nr=ak[(i+1)%len(ak)][2];s=KUAL[q];root=dekat(r,pos if 31<=pos<=47 else 40);jalan=[root]
    tn=dekat(nr,root+ (2 if root<36 else -2 if root>44 else 0));
    if n==4:
        t3=root+s[0];t5=root+(s[1] if q not in('7',) else 7)
        opsi=[[t3,t5],[root+2,t3],[t5,t3],[root+(12 if root<38 else -5 if root>35 else 7),t5]];o=opsi[R.integers(len(opsi))];jalan+=o
    ap=tn+(1 if R.random()<.55 else -1)
    if n==2 and abs(tn-root)>5:ap=root+(7 if root<43 else -5) if R.random()<.35 else ap
    jalan.append(ap)
    for j,m in enumerate(jalan):
        while m>52:m-=12
        while m<28:m+=12
        nada(0,m,t+j,.95,88 if j%2==0 else 82,.008);pos=m
    if R.random()<.16 and n==4:nada(0,jalan[1],t+1.5,.35,52)
# akor piano tangan kiri / gitar pengiring
def susun(r,q,ref):
    k=[(r+x)%12 for x in KUAL[q]];best=None
    for inv in range(4):
        o=k[inv:]+k[:inv]
        for dasar in range(50,60):
            if dasar%12!=o[0]:continue
            v=[dasar]
            for p in o[1:]:
                m=v[-1]+1
                while m%12!=p:m+=1
                v.append(m)
            if v[-1]>71:continue
            b=sum(abs(a-c) for a,c in zip(v,ref))
            if best is None or b<best[0]:best=(b,v)
    return best[1]
ref=[52,57,60,64];pola=[[(0,.6),(1.5,1.2)],[(1.5,.4),(3,.9)],[(.5,1.2),(2.5,1.0)],[(0,1.6),(2.5,.4)],[(1,.4),(2.5,1.2)],[(1.5,2.0)]]
vois=[]
for t,n,r,q in ak:ref=susun(r,q,ref);vois.append(ref)
def akor(t):
    for i,(a,n,_,_) in enumerate(ak):
        if a<=t%NB<a+n:return vois[i]
for bar in range(len(FORM)):
    solo_piano=bar<16 or 24<=bar<32 or bar>=56;pl=pola[R.integers(len(pola))]
    if bar%8==7:pl=[(0,.6),(1.5,.4),(3.5,.5)]
    for s,d in pl:
        t=bar*4+s;v=akor(t+(.5 if s%1==.5 and s>=3 else 0))
        for j,m in enumerate(v[:3] if solo_piano else v):nada(1,m,t+j*.004,d,46 if solo_piano else 54,.008)
# melodi
P={}
P['A']=[[(0,72,1),(1,69,.5),(1.5,72,.5),(2,76,2)],[(.5,74,.5),(1,70,.5),(1.5,74,.5),(2,72,.5),(2.5,70,.5),(3,67,.5),(3.5,69,1.8)],[(1.5,72,.5),(2,76,1.2),(3.5,79,.5)],[(0,77,1),(1,74,.5),(1.5,72,.5),(2,75,.5),(2.5,72,.5),(3,69,.5),(3.5,66,.5)],[(0,67,.5),(.5,70,.5),(1,74,.5),(1.5,77,1.6),(3.5,76,.5)],[(0,74,.5),(.5,76,.5),(1,72,.5),(1.5,70,1.2),(3,69,.5),(3.5,67,.5)]]
P['e1']=[[(0,76,1),(1.5,72,.5),(2,75,.5),(2.5,72,.5),(3,69,.5),(3.5,70,.5)],[(0,74,1),(1.5,70,.5),(2,68,.5),(2.5,67,.5),(3,64,.9)]]
P['e2']=[[(0,65,.5),(.5,69,.5),(1,72,.5),(1.5,76,1.4),(3,74,.5),(3.5,72,.5)],[(0,69,2.2)]]
P['B']=[[(0,74,.5),(.5,77,.5),(1,81,2.2),(3.5,79,.5)],[(0,77,.5),(.5,73,.5),(1,80,1),(2,79,.5),(2.5,77,.5),(3,75,.5),(3.5,73,.5)],[(0,76,1.4),(1.5,72,.5),(2,79,1.4),(3.5,76,.5)],[(0,78,.5),(.5,75,.5),(1,72,.5),(1.5,69,.5),(2,66,.9),(3,69,.5),(3.5,72,.5)],[(0,74,.5),(.5,77,.5),(1,74,.5),(1.5,70,1.2),(3,74,.5),(3.5,77,.5)],[(0,76,1),(1,74,.5),(1.5,70,.5),(2,73,.5),(2.5,76,.5),(3,79,.5),(3.5,77,.5)],[(0,76,.5),(.5,77,.5),(1,74,.9),(2,71,.5),(2.5,74,.5),(3,77,.5),(3.5,76,.5)],[(0,74,1.2),(1.5,70,.5),(2,73,.5),(2.5,70,.5),(3,67,.5),(3.5,64,.5)]]
h=.5
P['S1']=[[(.5,69,h),(1,72,h),(1.5,76,h),(2,79,1),(3,76,h),(3.5,74,h)],[(0,70,h),(.5,74,h),(1,77,h),(1.5,74,h),(2,76,h),(2.5,73,h),(3,70,h),(3.5,67,h)],[(0,69,1.6),(2.5,64,h),(3,67,h),(3.5,69,h)],[(0,72,h),(.5,69,h),(1,65,h),(1.5,69,h),(2,66,h),(2.5,69,h),(3,72,h),(3.5,75,h)],[(0,74,1.4),(1.5,70,h),(2,72,h),(2.5,73,h),(3,74,h),(3.5,77,h)],[(0,79,h),(.5,76,h),(1,73,h),(1.5,70,h),(2,72,1.2),(3.5,69,h)],[(0,67,h),(.5,72,h),(1,76,h),(1.5,74,h),(2,72,h),(2.5,69,h),(3,66,h),(3.5,69,h)],[(0,70,h),(.5,67,h),(1,74,1.2),(2.5,70,h),(3,68,h),(3.5,67,h)]]
P['S2']=[[(0,65,1.2),(1.5,72,h),(2,69,h),(2.5,72,h),(3,76,h),(3.5,77,h)],[(0,79,1.4),(1.5,77,h),(2,76,h),(2.5,74,h),(3,72,h),(3.5,70,h)],[(.5,72,h),(1,76,h),(1.5,79,h),(2,81,1),(3,79,h),(3.5,76,h)],[(0,77,h),(.5,74,h),(1,69,h),(1.5,72,h),(2,75,1),(3,72,h),(3.5,69,h)],[(0,70,h),(.5,74,h),(1,77,h),(1.5,81,h),(2,79,1.4),(3.5,77,h)],[(0,76,h),(.5,74,h),(1,72,h),(1.5,70,h),(2,69,h),(2.5,67,h),(3,64,h),(3.5,67,h)],[(0,69,h),(.5,72,1),(1.5,69,1.2),(3,67,h),(3.5,64,h)],[(0,65,2.4)]]
def main(ch,bar0,fr,v,okt=0):
    for i,b in enumerate(fr):
        for s,m,d in b:nada(ch,m+okt,(bar0+i)*4+s,d*.97,v+(5 if s%1==.5 else 0)+(4 if d>=1 else 0),.011)
main(1,0,P['A']+P['e1'],80);main(1,8,P['A']+P['e2'],82)
main(3,16,P['B'],74);main(1,24,P['A']+P['e2'],82)
main(2,32,P['S1'],84);main(2,40,P['S2'],86);main(3,48,P['B'],76)
main(1,56,P['A']+P['e2'][:1]+[[(0,69,1.8)]],82)
for bar,m in((56,69),(57,65),(58,67),(59,65),(60,65),(61,64),(62,64)):nada(2,m,bar*4+1.5,2.2,48)
# drum sikat
def dr(m,t,v):ev.append((sw(t)+R.normal(0,.005),sw(t)+.2,9,m,int(np.clip(v+R.normal(0,4),1,120))))
for bar in range(len(FORM)):
    t=bar*4;solo=32<=bar<56
    for s,v in((0,50),(1,60),(1.5,40),(2,50),(3,60),(3.5,40)):
        if solo or bar%8>=4:dr(51,t+s,v*(.9 if solo else .72))
        elif s in(1,3):dr(51,t+s,34)
    dr(44,t+1,58);dr(44,t+3,58);dr(40,t,44);dr(40,t+2,40);dr(38,t+1,34);dr(38,t+3,36)
    for s in range(4):dr(36,t+s,24)
    if bar%8==7:
        for s,v in((2.5,46),(3,40),(3.5,56)):dr(38,t+s,v)
    if R.random()<.25:dr(38,t+R.choice([1.5,2.5,3.5]),38)
    if bar%16==0:dr(57,t,34)
def midi(putar):
    mf=mido.MidiFile(ticks_per_beat=TPB);tr=mido.MidiTrack();mf.tracks.append(tr);tr.append(mido.MetaMessage('set_tempo',tempo=mido.bpm2tempo(BPM)))
    x=[]
    for ch,(pg,vol,pan,rev) in {0:(32,104,60,22),1:(0,98,52,44),2:(26,74,86,44),3:(11,78,34,58),9:(40,86,70,34)}.items():
        x+=[(0,0,mido.Message('program_change',channel=ch,program=pg)),(0,1,mido.Message('control_change',channel=ch,control=7,value=vol)),(0,1,mido.Message('control_change',channel=ch,control=10,value=pan)),(0,1,mido.Message('control_change',channel=ch,control=91,value=rev))]
    for k in range(putar):
        for a,z,ch,m,v in ev:x+=[(max(0,(a+k*NB)*TPB+40),3,mido.Message('note_on',channel=ch,note=m,velocity=max(1,v))),((z+k*NB)*TPB+40,2,mido.Message('note_off',channel=ch,note=m))]
    x.sort(key=lambda q:(int(q[0]),q[1]));w=0
    for a,_,m in x:tr.append(m.copy(time=int(a)-w));w=int(a)
    tr.append(mido.MetaMessage('end_of_track',time=TPB*8));mf.save('jazz.mid')
midi(3)
subprocess.run(['fluidsynth','-ni','-g','0.55','-r','44100','-R','1','-C','0','-o','synth.reverb.room-size=0.55','-o','synth.reverb.damp=0.4','-o','synth.reverb.level=0.55','-F','jazz_mentah.wav','/usr/share/sounds/sf2/FluidR3_GM.sf2','jazz.mid'],check=True,capture_output=True)
w=wave.open('jazz_mentah.wav');x=np.frombuffer(w.readframes(w.getnframes()),'<i2').reshape(-1,2).T/32768
SR=44100;N=int(round(NB*60/BPM*SR));x=x[:,N:N+N+int(1.5*SR)]
f=lambda b,c,t:butter(b,c,t,fs=SR,output='sos')
x=sosfilt(f(2,38,'high'),x);x=x*.8+sosfilt(f(1,9000,'low'),x)*.2
x/=np.sqrt((x[:,:N]**2).mean());x=np.tanh(x*.14)/.14*.14;x*=.88/np.abs(x).max()
i0=int(.5*SR);q0=int(.15*SR);u=np.clip((np.arange(x.shape[1]-N)-q0)/(i0-q0),0,1);u=u*u*(3-2*u);x[:,N:]=x[:,N:]*(1-u)+x[:,:x.shape[1]-N]*u
print('detik',N/SR,'sampel',N,'rms',round(20*np.log10(np.sqrt((x**2).mean())),1),'per bagian',[round(20*np.log10(np.sqrt((x[:,k*N//8:(k+1)*N//8]**2).mean())),1) for k in range(8)])
print('beda ujung-awal',np.abs(x[:,i0:i0+20000]-x[:,N+i0:N+i0+20000]).max())
o=wave.open('jazz.wav','wb');o.setnchannels(2);o.setsampwidth(2);o.setframerate(SR);o.writeframes((x.T*32767).astype('<i2').tobytes());o.close()
subprocess.run(['ffmpeg','-y','-loglevel','error','-i','jazz.wav','-c:a','libmp3lame','-b:a','104k','musik-jazz.mp3'],check=True)
# cek nada: persen nada kuat yang masuk akor
ok=n=0
for a,z,ch,m,v in ev:
    if ch in(1,2,3) and z-a>.8:
        c=[q for q in ak if q[0]<=a+.12<q[0]+q[1]] or [ak[0]];r,q=c[0][2],c[0][3];n+=1;ok+=((m-r)%12 in [0]+[k%12 for k in KUAL[q]]+[7,9,2])
print('nada panjang yang cocok akor',ok,'/',n,'bas',min(e[3] for e in ev if e[2]==0),max(e[3] for e in ev if e[2]==0))
