# python3 labvid.py out.mp4 ex1 ex2 ...: one H.264 video of the examples labrec.js recorded (rec/<ex>, rec/<ex>_slow): for each a title
# card (the model, its pieces and the owner's target for its kind), its frames (a SLOW MOTION label from the blow on _slow clips) and a
# short hold. Needs Pillow, ffmpeg and the DejaVu fonts.
import sys,os,json,subprocess,shutil
from PIL import Image,ImageDraw,ImageFont
D=os.path.dirname(os.path.abspath(__file__));R=D+'/rec';out=sys.argv[1];exs=sys.argv[2:]
info=json.load(open(R+'/info.json'))
TARGET={'tree':'25-50','car':'30-60','house':'50-100','big':'150-250','sky':'200-400'}
NAMES={'tree':'Tree','car':'Car','house':'Small house','big':'Large building','sky':'Skyscraper','block':'Whole block'}
B=ImageFont.truetype('/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf',84);M=ImageFont.truetype('/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf',40);S=ImageFont.truetype('/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf',36)
tmp=R+'/_v';shutil.rmtree(tmp,ignore_errors=True);os.makedirs(tmp);n=0
def put(im):
  global n;im.convert('RGB').save(f'{tmp}/f{n:05d}.png');n+=1
for ex in exs:
  key=ex.replace('_slow',':slow');slow=ex.endswith('_slow');base=ex.replace('_slow','');I=info.get(key,{});inf=I.get('info') or {};nm=(inf.get('info') or {})
  fs=sorted(os.listdir(f'{R}/{ex}'));w,h=Image.open(f'{R}/{ex}/{fs[0]}').size
  card=Image.new('RGB',(w,h),(29,35,64));d=ImageDraw.Draw(card)
  def fit(y,tx,size,bold,fill):
    # centred, shrunk until it fits the frame with a margin
    while True:
      f=ImageFont.truetype('/usr/share/fonts/truetype/dejavu/DejaVuSans'+('-Bold' if bold else '')+'.ttf',size)
      bb=d.textbbox((0,0),tx,font=f)
      if bb[2]-bb[0]<=w-80 or size<=20:break
      size-=2
    d.text((w/2,y),tx,font=f,fill=fill,anchor='mm')
  t=NAMES.get(base,base);fit(h*.36,t,84,True,(255,255,255))
  model=(inf.get('n') or '').split(' • ')[-1];pcs=nm.get('n');parts=nm.get('parts')
  if base=='block':fit(h*.36+105,'a giant walks through a block',40,False,(205,214,255))
  else:
    fit(h*.36+105,model,44,False,(205,214,255))
    if pcs:fit(h*.36+165,f"{pcs} pieces from {parts} parts",40,True,(255,255,255))
    if base in TARGET:fit(h*.36+215,'your target: '+TARGET[base],34,False,(160,170,210))
  fit(h*.36+285,'slow motion from the blow (0.3×)' if slow else 'real time',38,False,(255,200,90) if slow else (160,170,210))
  for i in range(24):put(card)
  bf=I.get('bf',0)
  for k,f in enumerate(fs):
    im=Image.open(f'{R}/{ex}/{f}')
    if slow and k>=bf:
      dd=ImageDraw.Draw(im);tx='SLOW MOTION 0.3×';bb=dd.textbbox((0,0),tx,font=S);pw=bb[2]+44;dd.rounded_rectangle((w/2-pw/2,200,w/2+pw/2,262),radius=31,fill=(32,24,74));dd.text((w/2,231),tx,font=S,fill=(255,210,100),anchor='mm')
    put(im)
  for i in range(8):put(Image.open(f'{R}/{ex}/{fs[-1]}'))
subprocess.run(['ffmpeg','-y','-loglevel','error','-framerate','30','-i',f'{tmp}/f%05d.png','-c:v','libx264','-preset','slow','-pix_fmt','yuv420p','-crf','24','-movflags','+faststart',out],check=True)
shutil.rmtree(tmp);print(out,n,'frames',round(n/30,1),'s',os.path.getsize(out)//1024,'KB')
