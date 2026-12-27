# all.py out.jpg "Title 1" id … -- "Title 2" id … : every character in one picture, sections with a title; a section whose title starts with * gets gold frames
import sys,json,os
from PIL import Image,ImageDraw,ImageFont
d=os.path.dirname(os.path.abspath(__file__));out=sys.argv[1];N=json.load(open(d+'/names.json'));N.update({k:v[3] for k,v in json.load(open(d+'/auras.json')).items()});cols=int(os.environ.get('COLS','5'));W=int(os.environ.get('CW','400'));H=int(W*1.12);G=int(W*.04);FN=os.environ.get('FONT',d+'/../tr/fonts/f0.ttf')
secs=[];cur=[]
for a in sys.argv[2:]+['--']:
    if a=='--':
        if cur:secs.append((cur[0],cur[1:]));cur=[]
    else:cur.append(a)
B0=[('#8a63ff','#4a22b8'),('#4fb4ff','#1660c4'),('#ff7db5','#c22a72'),('#3fd0ac','#0f7d6a'),('#ffb04d','#cf6012'),('#ff7a6b','#b52a34')];B1=[('#5a2fd0','#12083f'),('#1d4fb8','#06123f'),('#b8257e','#2a0636'),('#c2491a','#30082a')]
def grad(a,b):
    g=Image.new('L',(48,48));p=g.load()
    for i in range(48):
        for j in range(48):p[i,j]=int(min(1,(((i-24)/26)**2+((j-19)/32)**2)**.5)*255)
    g=g.resize((W,H),Image.BICUBIC);return Image.composite(Image.new('RGB',(W,H),b),Image.new('RGB',(W,H),a),g)
TH=int(W*.36);hh=G;L=[]
for t,ids in secs:
    L.append(hh);hh+=TH+((len(ids)+cols-1)//cols)*(H+G)
s=Image.new('RGB',(cols*W+G*(cols+1),hh+G),'#1d1150');gs=ImageDraw.Draw(s);mk=Image.new('L',(W,H),0);ImageDraw.Draw(mk).rounded_rectangle((0,0,W-1,H-1),int(W*.05),fill=255)
for (t,ids),y in zip(secs,L):
    rare=t.startswith('*');t=t.lstrip('*');gs.text((s.width/2,y+TH*.46),t,font=ImageFont.truetype(FN,int(W*.24)),fill='#ffd84a' if rare else 'white',anchor='mm',stroke_width=int(W*.016),stroke_fill='#0f0636')
    im={};bb={}
    for k in ids:
        a=Image.open(d+'/out/f_'+k+'.png').convert('RGBA');a=a.resize((a.width//2,a.height//2),Image.LANCZOS);im[k]=a;bb[k]=a.getchannel('A').point(lambda v:255 if v>200 else 0).getbbox()
    cx=im[ids[0]].width/2;hw=max(max(cx-b[0],b[2]-cx) for b in bb.values());y0=min(b[1] for b in bb.values());y1=max(b[3] for b in bb.values());k0=min((W-2*G)/(2*hw),(H*.83)/(y1-y0))*1.02
    for i,k in enumerate(ids):
        B=B1 if rare else B0;r,c=i//cols,i%cols;q=grad(*B[(i+r)%len(B)]);a=im[k];a=a.resize((int(a.width*k0),int(a.height*k0)),Image.LANCZOS);q.paste(a,(int(W/2-cx*k0),int(H*.862-y1*k0)),a);g=ImageDraw.Draw(q);n=N.get(k,k);fs=int(W*.1)
        while ImageFont.truetype(FN,fs).getlength(n)>W*.92:fs-=1
        g.text((W/2,H*.94),n,font=ImageFont.truetype(FN,fs),fill='#ffd84a' if rare else 'white',anchor='mm',stroke_width=int(W*.012),stroke_fill='#1b0b52')
        if rare:g.rounded_rectangle((2,2,W-3,H-3),int(W*.047),outline='#ffc23a',width=int(W*.014))
        s.paste(q,(G+c*(W+G),y+TH+r*(H+G)),mk)
s.save(out,quality=92);print(s.size,os.path.getsize(out)//1024,'KB')
