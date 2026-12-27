# sheet.py out prefix id … : one picture with every character at the same size, two in a row, name underneath
import sys,json,os
from PIL import Image,ImageDraw,ImageFont,ImageFilter
d=os.path.dirname(os.path.abspath(__file__));out,pre,ids=sys.argv[1],sys.argv[2],sys.argv[3:];N=json.load(open(d+'/names.json'));N.update({k:v[3] for k,v in json.load(open(d+'/auras.json')).items()});cols=int(os.environ.get('COLS','2'));W=int(os.environ.get('CW','720'));H=int(W*float(os.environ.get('AR','1.12')));F=ImageFont.truetype(os.environ.get('FONT',d+'/../tr/fonts/f0.ttf'),int(W*.092))
B=[('#8a63ff','#4a22b8'),('#4fb4ff','#1660c4'),('#ff7db5','#c22a72'),('#3fd0ac','#0f7d6a'),('#ffb04d','#cf6012'),('#ff7a6b','#b52a34')]
RARE=os.environ.get('RARE');B=[('#5a2fd0','#12083f'),('#1d4fb8','#06123f'),('#b8257e','#2a0636'),('#c2491a','#30082a')] if RARE else B
im={k:Image.open(d+'/out/'+pre+k+'.png').convert('RGBA') for k in ids};bb=[im[k].getchannel('A').point(lambda v:255 if v>200 else 0).getbbox() for k in ids];x0=min(b[0] for b in bb);y0=min(b[1] for b in bb);x1=max(b[2] for b in bb);y1=max(b[3] for b in bb);cx=im[ids[0]].width/2;hw=max(cx-x0,x1-cx)
G=int(W*.03);k0=min((W-2*G)/(2*hw),(H*.84)/(y1-y0));rows=(len(ids)+cols-1)//cols;s=Image.new('RGB',(cols*W+G*(cols+1),rows*H+G*(rows+1)),'#1d1150')
def grad(a,b):
    g=Image.new('L',(64,64));p=g.load()
    for i in range(64):
        for j in range(64):p[i,j]=int(min(1,(((i-32)/34)**2+((j-26)/42)**2)**.5)*255)
    g=g.resize((W,H),Image.BICUBIC);return Image.composite(Image.new('RGB',(W,H),b),Image.new('RGB',(W,H),a),g)
for i,k in enumerate(ids):
    r,c=i//cols,i%cols;t=grad(*B[i%len(B)]);a=im[k];a=a.resize((int(a.width*k0),int(a.height*k0)),Image.LANCZOS);t.paste(a,(int(W/2-cx*k0),int(H*.865-y1*k0)),a);g=ImageDraw.Draw(t);n=N.get(k,k);g.text((W/2,H*.945),n,font=F,fill='#ffd84a' if RARE else 'white',anchor='mm',stroke_width=int(W*.011),stroke_fill='#1b0b52')
    RARE and g.rounded_rectangle((W*.006,W*.006,W-1-W*.006,H-1-W*.006),int(W*.047),outline='#ffc23a',width=int(W*.012));m=Image.new('L',(W,H),0);ImageDraw.Draw(m).rounded_rectangle((0,0,W-1,H-1),int(W*.05),fill=255);s.paste(t,(G+c*(W+G),G+r*(H+G)),m)
s.save(out);print(s.size)
