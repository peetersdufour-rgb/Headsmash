# loop A without the voice: the owner's song minus the voice that Demucs found, on the same bar lines
import os,sys;S=os.environ['HS_WORK'].rstrip('/')+'/';sys.path[:0]=[S+'music',S+'pylib']
import numpy as np,soundfile as sf;from engine import lufs_of,flt,lp,pb,SR,report,smp,riser
y,sr=sf.read(S+'song/song.wav');BAR=4*60/127*SR;P0=.0165*SR;X=int(.007*SR);OFF={'p1':0,'p2':118,'p3':193,'p4':97};VO={}
for n in OFF:
    V=np.load(S+f'vox/{n}_ft.npy')[3].T.astype(float);w=int(.12*SR);e=np.sqrt(np.convolve((V**2).mean(1),np.ones(w)/w,'same'));g=np.clip((20*np.log10(e+1e-9)+56)/8,0,1);k=np.ones(int(.04*SR))/int(.04*SR);VO[n]=V*np.convolve(g,k,'same')[:,None]   # where there is no voice the song stays untouched
def bare(i,j):
    for n,o in OFF.items():
        a=int(o*SR)
        if a<=i-(0 if o==0 else SR//2) and j<=a+len(VO[n])-(SR//4):return y[i:j]-VO[n][i-a:j-a]
    raise SystemExit(f'no voice-free music for {i/SR:.1f} to {j/SR:.1f} s')
def eq(x,*pl):return pb.Pedalboard(list(pl))(x.astype(np.float32).T,SR,reset=True).T.astype(float)
def block(a,b,gain=0.,*pl):
    i,j=int(round(P0+a*BAR)),int(round(P0+b*BAR));pre=min(i-X,SR//4) if i>X else 0;z=bare(max(0,i-X-pre),j+X);z=eq(z,*pl) if pl else z;z=z[pre:];return z*10**(np.linspace(*(gain if isinstance(gain,tuple) else (gain,gain)),len(z))/20)[:,None]
def join(blocks):
    n=sum(len(b)-2*X for b in blocks);o=np.zeros((n,2));p=0;w=np.linspace(0,1,2*X);u,d=np.sin(w*np.pi/2)[:,None],np.cos(w*np.pi/2)[:,None]
    for b in blocks:b=b.copy();b[:2*X]*=u;b[-2*X:]*=d;i=(np.arange(len(b))+p-X)%n;o[i]+=b;p+=len(b)-2*X
    return o
soft=(pb.LowShelfFilter(95,-3.,.7),pb.HighShelfFilter(7000,-1.5,.7))
b7=block(5,6,(.6,0));t7=block(7,8,1);L=min(len(b7),len(t7));b7=b7[:L]+t7[:L]*np.linspace(0,1,L)[:,None]   # the riff goes on where only the voice was, with the finger snaps of that bar
c=block(64,72);n=len(c);ramp=np.clip((np.arange(n)/BAR-5.5)/2.4,0,1);fc=15000*(750/15000)**(ramp**1.15);cl=lp(c,fc,.72,True);cl=cl-flt(cl,None,90)*(ramp*.6)[:,None];w=np.clip((np.arange(n)/BAR-5.4)/.2,0,1)[:,None];c=c*(1-w)+cl*w   # the sound closes over the last two and a half bars, to meet the soft start
o=join([block(0,7,(2.5,.6)),b7,block(8,16,-1,*soft),block(104,108,-2.6,*soft),block(106,108,-2.6,*soft),block(110,111,-2.6,*soft),block(55,56,-2.2,*soft),c]);N=len(o)
rv=smp('drum_cymbal_open',-3,1200,9000,None,None,1.,True);cr=smp('drum_splash_soft',-2,700,9000,.5)
def put(x,bar,g):
    i=(int(bar*BAR)+np.arange(len(x)))%N;o[i]+=x*g
for b in (8,16,24):put(rv,b-len(rv)/BAR,.055)
for b in (8,24):put(cr,b,.05)
o*=10**((-14.-lufs_of(o))/20);o=np.where(np.abs(o)>.8,np.sign(o)*(.8+.16*np.tanh((np.abs(o)-.8)/.16)),o);report('A without voice',o);sf.write(S+'song/loopA2.wav',o.astype(np.float32),SR,subtype='PCM_16')
print('   loudness of every bar:',' '.join(f"{lufs_of(np.concatenate([o[int(i*BAR):int((i+1)*BAR)]]*2)):.0f}" for i in range(32)))
dd=np.abs(np.diff(np.concatenate([o,o]),axis=0)).max(1);print('   joins, biggest step against the usual one:',[round(float(dd[int(p*BAR)-400:int(p*BAR)+60].max()/np.percentile(dd[int(p*BAR)-20000:int(p*BAR)+20000],99.9)),2) for p in (7,8,16,23,24,32)])
