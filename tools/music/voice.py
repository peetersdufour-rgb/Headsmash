# takes the voice out of one stretch of the song: python voice.py <from s> <to s> <name> ft <passes> <threads>  (writes vox/<name>_ft.npy: drums, bass, other, voice)
import os,sys;S=os.environ['HS_WORK'].rstrip('/')+'/';sys.path.insert(0,S+'vox/lib')
import torch,numpy as np,soundfile as sf,time
from demucs.states import load_model
from demucs.apply import apply_model
a,b,name,mod,sh=float(sys.argv[1]),float(sys.argv[2]),sys.argv[3],sys.argv[4],int(sys.argv[5]);torch.set_num_threads(int(sys.argv[6]) if len(sys.argv)>6 else 2);t=time.time()
F={'ft':'04573f0d-f3cf25b2.th','ht':'955717e8-8726e21a.th'}[mod]
import demucs.htdemucs,demucs.hdemucs
from fractions import Fraction
import omegaconf
pk=torch.load(S+'vox/w/'+F,map_location='cpu',weights_only=False);m=load_model(pk);m.eval();print('model',type(m).__name__,m.sources,m.samplerate)
y,sr=sf.read(S+'song/song.wav',dtype='float32',start=int(a*44100),stop=int(b*44100));x=torch.from_numpy(y.T);r=x.mean(0);mu,sd=r.mean(),r.std();x=(x-mu)/sd
with torch.no_grad():o=apply_model(m,x[None],shifts=sh,split=True,overlap=.5,progress=False,device='cpu')[0]
o=o*sd+mu;np.save(S+f'vox/{name}_{mod}.npy',o.numpy().astype(np.float32));print(name,'done in',round(time.time()-t),'s',{q:round(float(20*torch.log10(o[i].pow(2).mean().sqrt()+1e-9)),1) for i,q in enumerate(m.sources)})
