"""The trailer's sound: the game's own smash sounds, as every clip wrote them down (sound.json), put where the cut puts them, plus a few made here
(a deep boom under the big hits, a whoosh at fast cuts, a rewind). No music: that is added afterwards. Used by edit.py: mix(cuts, folder, end, out.wav)."""
import json,os,subprocess
import numpy as np
SR=48000;AUDIO=os.path.join(os.path.dirname(os.path.abspath(__file__)),'..','..','audio');_S={}
def sprite(f):   # one sound file of the game, cut into its sounds; the click at 'mark' seconds shows how far the decoder moved it
    if f not in _S:
        j=json.load(open(f'{AUDIO}/{f}.json'));raw=subprocess.run(['ffmpeg','-v','error','-i',f'{AUDIO}/{f}.mp3','-f','f32le','-ac','2','-ar',str(SR),'-'],capture_output=True).stdout
        x=np.frombuffer(raw,np.float32).reshape(-1,2);m=np.abs(x[:int(.16*SR)]).max(1);p=np.argmax(m>m.max()*.5)/SR if m.max()>.02 else j['mark'];_S[f]=(x,j['clips'],p-j['mark'])
    return _S[f]
def take(f,k,off=0,r=1):
    x,c,d=sprite(f);q=c[k];a=x[int((q['o']+d+off)*SR):int((q['o']+d+q['d'])*SR)]
    if abs(r-1)>.004:n=int(len(a)/r);i=np.arange(n)*r;i0=np.minimum(i.astype(int),len(a)-2);w=(i-i0)[:,None];a=a[i0]*(1-w)+a[i0+1]*w
    return a
def env(n,a,k):t=np.arange(n)/SR;return np.minimum(1,t/a)*np.exp(-t*k)
def boom(s):   # a deep falling thump
    n=int(1.1*SR);t=np.arange(n)/SR;f=36+74*np.exp(-t*17);x=np.sin(2*np.pi*np.cumsum(f)/SR)*env(n,.002,4.2);x=np.tanh(x*1.8)*.8+np.random.RandomState(3).randn(n)*env(n,.001,38)*.22;return np.stack([x,x],1)*s
def band(n,lo,hi,seed):   # noise whose colour moves from lo to hi
    R=np.random.RandomState(seed);x=R.randn(n);f=np.geomspace(lo,hi,n)/SR;y=np.zeros(n);l=b=0.
    for i in range(n):g=min(.9,2*np.pi*f[i]);b+=g*l;h=x[i]-b-.7*l;l+=g*h;y[i]=l
    return y/np.abs(y).max()
_W={}
def whoosh(d=.34,seed=1,lo=500,hi=3800):
    if (d,seed) not in _W:n=int(d*SR);u=np.arange(n)/n;y=band(n,lo,hi,seed)*np.sin(np.pi*u**1.6)**2;p=.5+.4*np.cos(np.pi*u);_W[(d,seed)]=np.stack([y*p,y*(1-p)],1)*1.5
    return _W[(d,seed)]
def rewind(d=.5):   # a tape running back
    n=int(d*SR);t=np.arange(n)/SR;y=band(n,2600,900,9)*.5+np.sign(np.sin(2*np.pi*np.cumsum(900+700*np.sin(2*np.pi*11*t))/SR))*.10;return np.stack([y,y],1)*np.minimum(1,t/.02)[:,None]*np.minimum(1,(d-t)/.05)[:,None]
def mix(cuts,src,end,out,frm=0,sub={}):
    M=np.zeros((int((end+3)*SR),2),np.float64)
    def put(x,t,v=1):
        i=int(t*SR)
        if i<0:x=x[-i:];i=0
        n=min(len(x),len(M)-i)
        if n>0:M[i:i+n]+=x[:n]*v
    n=0
    for i,c in enumerate(cuts):
        e=cuts[i+1].t if i+1<len(cuts) else end;p=f"{src}/{c.k}/sound.json"
        if os.path.exists(p):
            for q in json.load(open(p)):
                t=c.t+q['t']-c.a
                if c.t-.02<=t<e-.03:put(take(q['f'],q['k'],q.get('off',0) if q['f']!='sfx' else 0,q.get('r',1)),t,q['v']*c.o.get('vol',1));n+=1
        for t,s in c.hits:
            if s>=.55:put(boom(1),t-.004,.34+.42*min(1.5,s))
        if c.o.get('whip'):put(whoosh(),c.t-.2,.55)
        if c.o.get('pop'):
            for t,s in c.hits:put(whoosh(.2,4,900,5200),t-.09,.4);put(take('sfx','pop%d'%(int(t*4)%4)),t,.7)
        if c.k=='rewind':put(rewind(e-c.t),c.t,.4)
    M=M[:int(end*SR)];k=.89/np.percentile(np.abs(M),99.97);M=np.tanh(M*k*1.05);M*=.89/np.abs(M).max();f=int(.35*SR);M[-f:]*=np.linspace(1,0,f)[:,None]**1.5
    M=M[int(frm*SR):];pcm=(M*32767).astype('<i2').tobytes();subprocess.run(['ffmpeg','-v','error','-y','-f','s16le','-ar',str(SR),'-ac','2','-i','-',out],input=pcm,check=True);return n
