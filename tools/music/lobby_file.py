# the lobby loop as one of the game's sound files: a click at .05 s (tells the game how late a phone's decoder starts), then the loop with a bit of itself before and after
import json,subprocess,os,sys
import numpy as np,soundfile as sf
S=os.environ['HS_WORK'].rstrip('/')+'/';OUT=sys.argv[1];KB=sys.argv[2];GAIN=float(sys.argv[3]);SR=44100;MARK=.05;O=.3;PAD=int(.12*SR)
x,sr=sf.read(S+'song/loopA2.wav');assert sr==SR;N=len(x);a=int(O*SR);w=np.zeros((a+N+PAD,2));w[a:a+N]=x;w[a+N:]=x[:PAD];w[a-PAD:a]=x[-PAD:]
f=int(.02*SR);w[a-PAD:a-PAD+f]*=np.linspace(0,1,f)[:,None];w[-f:]*=np.linspace(1,0,f)[:,None];m=int(round(MARK*SR));w[m-3:m+4]=(np.hanning(9)[1:-1]*.9)[:,None]
sf.write(S+'song/theme.wav',w,SR,subtype='FLOAT');subprocess.run(['ffmpeg','-v','error','-y','-i',S+'song/theme.wav','-map_metadata','-1','-c:a','libmp3lame','-b:a',KB+'k','-compression_level','0',OUT+'/theme.mp3'],check=True)
json.dump({'spr':{'file':'theme.mp3','mark':MARK,'sr':SR,'clips':{'loop':{'o':O,'d':round(N/SR,6)}},'bytes':os.path.getsize(OUT+'/theme.mp3'),'sec':round(len(w)/SR,2)},'song':{'loop':'loop','bpm':127,'bars':32,'gain':GAIN}},open(OUT+'/theme.json','w'),separators=(',',':'));print(open(OUT+'/theme.json').read())
# what comes back out of the file: the click, the sound against the original, the point where it goes round
subprocess.run(['ffmpeg','-v','error','-y','-i',OUT+'/theme.mp3','-c:a','pcm_f32le',S+'song/theme_back.wav'],check=True);y,_=sf.read(S+'song/theme_back.wav');k=int(np.argmax(np.abs(y[:int((MARK+.08)*SR),0])));off=k-m;L=y[a+off:a+off+N];e=L-x
print('click found',off,'samples off; coding noise',round(float(20*np.log10(np.sqrt((e**2).mean())/np.sqrt((x**2).mean()))),1),'dB under the music; peak',round(float(np.abs(y[a:]).max()),3))
J=np.concatenate([L[-2000:],L[:2000]]);d=np.abs(np.diff(J,axis=0)).max(1);print('step where it goes round',round(float(d[1999]),5),'usual steps there',round(float(np.percentile(d,50)),5),'to',round(float(np.percentile(d,99)),5));D=lambda z,o:np.abs(y[a+off+N+o:a+off+N+o+400]-y[a+off+o:a+off+o+400]).max();print('the end runs into the same music as the start: largest difference',round(float(D(y,-200)),4))
