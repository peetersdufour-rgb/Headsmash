# does the tune stand out: lead.py name bpm swing "0-8:RF,8-16:MB,..."
import os,sys,re;sys.path.insert(0,os.path.dirname(os.path.abspath(__file__)))
from engine import *
n,bpm,sw=sys.argv[1],float(sys.argv[2]),float(sys.argv[3]);src=open(sys.argv[5] if len(sys.argv)>5 else S+f'music/{n}.py').read();ns={}
exec('\n'.join(l for l in re.split(r'\n(?=\S)',src) if re.match(r"([A-G][bs]?4s?,|r1, r2|r = |up = |sk = |RF|RD|RE|MB)",l)),globals(),ns);y,_=sf.read(S+f'music/out/{n}.wav');x=flt(y.mean(1),200,5000);spb=60/bpm*SR
for sec in sys.argv[4].split(','):
    ab,k=sec.split(':');a,b_=map(int,ab.split('-'));M=ns[k];Q=[]
    for b in range(a,b_):
        for st,m,ln,v in M[b%len(M)]:
            i=int((b*16+st+(0 if int(st)%2==0 else (sw-.5)*2))*spb/4)+int(.02*SR);L=max(int(ln*spb/4*.8),4096);z=x[i:i+L]
            if len(z)<3000: continue
            P=np.abs(np.fft.rfft(z*np.hanning(len(z)),65536))**2;f=np.fft.rfftfreq(65536,1/SR);E=[max(P[(f>hz(q-.35))&(f<hz(q+.35))])+.5*max(P[(f>hz(q+12-.3))&(f<hz(q+12+.3))]) for q in range(55,96)];Q.append(1+sum(e>E[m-55] for e in E))
    Q=np.array(Q);print(f'{n} bars {ab} {k}: strongest pitch for {np.mean(Q==1)*100:.0f}% of the notes, among the top three for {np.mean(Q<=3)*100:.0f}% ({len(Q)})')
