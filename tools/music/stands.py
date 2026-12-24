# does the tune stand out of the band? at every note of it: is its pitch the strongest one between C4 and C7, or at least among the first two or three
import os,sys,re;sys.path.insert(0,os.path.dirname(os.path.abspath(__file__)))
from fun import *
n,bpm,sw=sys.argv[1],float(sys.argv[2]),float(sys.argv[3]);src=open(os.path.join(os.path.dirname(os.path.abspath(__file__)),n+'.py')).read();ns={}
exec('\n'.join(l for l in re.split(r'\n(?=\S)',src) if re.match(r"(E4|F4|G4|b1_|RF|MB)",l)),globals(),ns);y,_=sf.read(S+f'music/out/{n}.wav');x=flt(y.mean(1),200,5000);spb=60/bpm*SR
for nm,bars,M in (('riff, first time',range(0,8),ns['RF']),('middle tune',range(8,16),ns['MB']),('riff, last time',range(16,24),ns['RF'])):
    R=[]
    for b in bars:
        for st,m,ln,v in M[b%8]:
            i=int((b*16+st+(0 if int(st)%2==0 else (sw-.5)*2))*spb/4)+int(.02*SR);L=max(int(ln*spb/4*.8),4096);z=x[i:i+L];P=np.abs(np.fft.rfft(z*np.hanning(len(z)),65536))**2;f=np.fft.rfftfreq(65536,1/SR)
            E=[max(P[(f>hz(k-.35))&(f<hz(k+.35))])+.5*max(P[(f>hz(k+12-.3))&(f<hz(k+12+.3))]) for k in range(60,96)];R.append(1+sum(e>E[m-60] for e in E))
    R=np.array(R);print(f'{n} {nm}: strongest pitch for {np.mean(R==1)*100:.0f}% of its notes, among the top three for {np.mean(R<=3)*100:.0f}% ({len(R)} notes)')
