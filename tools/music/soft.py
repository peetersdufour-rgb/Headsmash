# how tiring is it: soft.py file[:from:to] ... Compares with the first part of the owner's song, which they like.
#   centre = where the weight of the sound lies for the ear, sharp = share of the loudness above 2.7 kHz (sharpness after Zwicker, acum), 2-5k = share of the ear-weighted energy where ears hurt first,
#   attacks = note beginnings a second, choppy = how much the sound breaks off between the notes (dB between the 90th and the 20th percentile of the level), swell = how the level of the bars differs
import os,sys,subprocess;S=os.environ['HS_WORK'].rstrip('/')+'/';sys.path.insert(0,S+'pylib')
import numpy as np;from scipy.signal import stft
SR=44100
def load(p):
    q=p.split(':');return q,np.frombuffer(subprocess.run(['ffmpeg','-v','error']+(['-ss',q[1],'-to',q[2]] if len(q)>2 else [])+['-i',q[0],'-ac','1','-ar',str(SR),'-f','f32le','-'],capture_output=True).stdout,dtype=np.float32).astype(float)
def soft(p):
    q,x=load(p);x=x/np.sqrt((x**2).mean())*.1;f,t,Z=stft(x,SR,nperseg=2048,noverlap=1536);P=np.abs(Z)**2;fk=f/1000+1e-9
    ear=10**((-(3.64*(np.maximum(fk,.05))**-.8-6.5*np.exp(-.6*(fk-3.3)**2)+1e-3*fk**4))/10);bark=13*np.arctan(.76*fk)+3.5*np.arctan((fk/7.5)**2);W=P*ear[:,None];N=np.stack([W[(bark>=b)&(bark<b+1)].sum(0)**.23 for b in range(24)]);N=np.maximum(0,N-N.max()*.05);zc=np.arange(24)+.5;g=np.where(zc<=15.8,1,.15*np.exp(.42*(zc-15.8))+.85)
    sh=.11*(N*(g*zc)[:,None]).sum(0)/(N.sum(0)+1e-9);tot=N.sum(0);k=tot>np.median(tot)*.3;m=P.mean(1);A=m*ear;cen=2**((np.log2(f[1:])*A[1:]).sum()/A[1:].sum());hi=A[(f>2000)&(f<5000)].sum()/A.sum()
    M=np.log(np.stack([W[(bark>=b)&(bark<b+1)].sum(0) for b in range(1,22)])+W.mean()*1e-3);fl=np.maximum(0,np.diff(M,axis=1)).mean(0);th=np.median(fl)+1.2*fl.std();pk=[i for i in range(2,len(fl)-2) if fl[i]>th and fl[i]==fl[i-2:i+3].max()];dt=t[1]-t[0]
    lv=10*np.log10(np.convolve(W.sum(0),np.ones(5)/5,'same')+1e-12);bal=[10*np.log10(m[(f>=a)&(f<b)].sum()+1e-12) for a,b in ((40,120),(120,400),(400,1200),(1200,3500),(3500,12000))];bal=np.array(bal)-max(bal)
    print(f"{q[0].split('/')[-1][:30]+' '+'-'.join(q[1:]):42s} centre {cen:5.0f} Hz  sharp {np.mean(sh[k]):.2f} (peaks {np.percentile(sh[k],95):.2f})  2-5k {hi*100:4.1f}%  attacks {len(pk)/(len(fl)*dt):.1f}/s  choppy {np.percentile(lv,90)-np.percentile(lv,20):4.1f} dB  low..high {' '.join(f'{v:.0f}' for v in bal)}")
if __name__=='__main__':[soft(p) for p in sys.argv[1:]]
