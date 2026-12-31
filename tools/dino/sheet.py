"""python3 sheet.py <tiles.png with a clear background, 2 columns> <out.jpg> <font.ttf> <title> <line under it> names..."""
import sys;from PIL import Image,ImageDraw,ImageFont,ImageFilter
t,out,font,title,sub=sys.argv[1:6];N=sys.argv[6:];T=Image.open(t).convert('RGBA');w=T.width//2;h=T.height//(len(N)//2);M=30;top=250;W=w*2+M*3;H=top+(h+M)*(len(N)//2)+10
im=Image.new('RGB',(W,H));d=ImageDraw.Draw(im)
for y in range(H):k=y/H;d.line((0,y,W,y),fill=tuple(int(a+(b-a)*k) for a,b in zip((38,132,214),(17,66,130))))
F=lambda s:ImageFont.truetype(font,s)
def txt(x,y,s,f,fill,st=0,sf=(18,38,84)):d.text((x,y),s,font=F(f),fill=fill,anchor='mm',stroke_width=st,stroke_fill=sf)
txt(W/2,98,title,110,(255,214,51),9);txt(W/2,195,sub,46,(255,255,255),4)
BG=[(255,214,120),(168,222,255),(188,236,160),(255,196,190),(214,196,255),(255,226,150),(160,232,214),(255,206,232),(196,226,255),(255,190,150)]
for i,n in enumerate(N):
    x=M+(i%2)*(w+M);y=top+i//2*(h+M);d.rounded_rectangle((x,y+8,x+w,y+h+8),40,fill=(10,38,84));c=Image.new('RGB',(w,h));e=ImageDraw.Draw(c);a=BG[i%len(BG)]
    for k in range(h):q=k/h;e.line((0,k,w,k),fill=tuple(int(v+(255-v)*(.55-.55*q)) for v in a))
    c.paste(T.crop(((i%2)*w,i//2*h,(i%2+1)*w,(i//2+1)*h)),(0,0),T.crop(((i%2)*w,i//2*h,(i%2+1)*w,(i//2+1)*h)));m=Image.new('L',(w*2,h*2));ImageDraw.Draw(m).rounded_rectangle((0,0,w*2-1,h*2-1),80,fill=255);im.paste(c,(x,y),m.resize((w,h)))
    txt(x+w/2,y+h-42,n,50,(255,255,255),6)
im.save(out,quality=92)
