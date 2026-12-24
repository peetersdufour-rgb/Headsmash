# extra ears: what a public sound recogniser (YAMNet) thinks it hears. hear.py file[:from:to] ... prints the strongest classes and the moods
import os,sys,zipfile,subprocess;S=os.environ['HS_WORK'].rstrip('/')+'/';sys.path.insert(0,S+'pylib_ears')
import numpy as np;from ai_edge_litert.interpreter import Interpreter
P=S+'ears/yamnet2.tflite';z=zipfile.ZipFile(P);L=z.read([n for n in z.namelist() if n.endswith('.txt')][0]).decode().split('\n');I=Interpreter(P,num_threads=1);I.allocate_tensors();a=I.get_input_details()[0];o=I.get_output_details()[0];n=int(a['shape'][-1])
M=['Happy music','Funny music','Tender music','Exciting music','Sad music','Scary music','Angry music','Video game music','Jingle (music)','Lullaby','Chant','Ambient music','New-age music','Electronic music','House music','Jazz','Soul music','Funk','Pop music','Hip hop music','Whistling','Whistle','Toot','Quack','Beep, bleep','Alarm','Telephone','Kazoo','Theremin']
def hear(p,top=9):
    q=p.split(':');x=np.frombuffer(subprocess.run(['ffmpeg','-v','error']+(['-ss',q[1],'-to',q[2]] if len(q)>2 else [])+['-i',q[0],'-ac','1','-ar','16000','-f','f32le','-'],capture_output=True).stdout,dtype=np.float32);x=x/(np.sqrt((x**2).mean())+1e-9)*.08;R=[]
    for i in range(0,max(1,len(x)-n),n//2):
        y=np.zeros(n,np.float32);c=x[i:i+n];y[:len(c)]=c;I.set_tensor(a['index'],y.reshape(a['shape']));I.invoke();R.append(I.get_tensor(o['index']).reshape(-1))
    m=np.mean(R,0);k=np.argsort(-m)[:top];print(q[0].split('/')[-1][:44],*q[1:]);print('   hears:',', '.join(f'{L[j]} {m[j]:.2f}' for j in k));print('   moods:',', '.join(f'{w} {m[L.index(w)]*100:.1f}' for w in M if w in L and m[L.index(w)]>.003))
if __name__=='__main__':[hear(p) for p in sys.argv[1:]]
