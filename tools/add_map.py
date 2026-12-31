#!/usr/bin/env python3
"""Put a finished world online, so every game gets it without an update (see "worlds from the internet" in index.html).

  python3 -I tools/add_map.py maps/<id>              adds it to maps/maps.json, or renews it
  python3 -I tools/add_map.py maps/<id> --off        takes it away from everybody again (their progress stays in their saves)
  python3 -I tools/add_map.py maps/demo --list demo.json   the trial world of the test copy (?newworld)

maps/<id>/ holds
  world.json     id, n (name), no (its place: 4 comes after the three worlds in the game), look (candy or toys: whose material, pieces and sounds),
                 T (colours of the sky and light; what is left out is the look's own), bar, stars {bld, score, objs}, rw (coins at 25, 50, 75, 100 %),
                 title (for three stars), load (the line under "Loading"), and dir if the pack is somewhere else than here
  kit.json, kit.bin.gz, solo, classic and royale .json and .bin.gz      from tools/candy_pack.py or tools/toy_pack.py
  isle.webp      the floating island on the Worlds page (see-through, about 640 x 600)
  thumb.webp     a picture for lists (360 x 234)        icon.webp   96 x 96
The version (rev) goes up by itself whenever a file changed. Nothing here may need new code: that is a new version of the game, and "api" in
world.json then names the MAPAPI of index.html it needs."""
import sys,os,json,hashlib,base64,re
LAY=['solo','classic','royale'];PACK=['kit.json','kit.bin.gz']+[k+e for k in LAY for e in('.json','.bin.gz')];PICS=['isle.webp','thumb.webp']
def die(t): sys.exit('NOT ADDED: '+t)
a=[x for x in sys.argv[1:] if not x.startswith('--')];off='--off' in sys.argv
lst='maps.json'
if '--list' in sys.argv: lst=sys.argv[sys.argv.index('--list')+1];a.remove(lst)
if len(a)!=1: sys.exit(__doc__)
d=a[0].rstrip('/');root=os.path.dirname(os.path.abspath(d));P=os.path.join(root,lst)
C=json.load(open(P)) if os.path.exists(P) else {'v':1,'off':[],'maps':[]}
def save():
    C['maps'].sort(key=lambda e:e['no']);json.dump(C,open(P,'w'),separators=(',',':'),ensure_ascii=True);open(P,'a').write('\n')
if off:
    i=os.path.basename(d);C['maps']=[e for e in C['maps'] if e['id']!=i];C['off']=sorted(set(C['off'])|{i});save();print(i,'is taken away');sys.exit()
W=json.load(open(d+'/world.json'));i=W['id']
if not re.fullmatch('[a-z][a-z0-9]{2,11}',i) or i!=os.path.basename(d): die('id: 3 to 12 small letters or digits, the same as the folder')
if i in('city','candy','toybox','tropical','frozen','neon','royal'): die('that id belongs to a world of the game itself')
if not re.fullmatch("[A-Za-z0-9][A-Za-z0-9 '!-]{1,21}",W['n']): die('name: 2 to 22 plain letters')
if W['look'] not in('candy','toys'): die('look')
rel=W.get('dir',i+'/');src=os.path.normpath(os.path.join(root,rel))
if not re.fullmatch(r'(\.\./assets/)?[a-z0-9_-]+/',rel): die('dir')
F={}
for f in PACK+PICS:
    p=os.path.join(d if f in PICS else src,f)
    if not os.path.exists(p): die(f+' is missing')
    b=open(p,'rb').read();F[f]=[len(b),hashlib.sha256(b).hexdigest()]
kit=json.load(open(src+'/kit.json'))
if kit.get('fmt')!=2: die('kit.json: format')
for k in LAY:
    L=json.load(open('%s/%s.json'%(src,k)))
    for q in('waterY','spawns','shore','roads','plazas','ids','districts','stride','rows','gsec','gnd'):
        if q not in L: die('%s.json has no %s'%(k,q))
    miss=[x for x in L['ids'] if x not in kit['assets']]
    if miss: die('%s.json uses models the kit does not have: %s'%(k,miss[:5]))
    if bool(L.get('train'))!=(W['look']=='toys'): die('%s.json: only a world with the look "toys" has a train'%k)
for k in('bar','no'): W[k]=int(W[k])
if len(W['rw'])!=4: die('rw: four amounts')
ic=base64.b64encode(open(d+'/icon.webp','rb').read()).decode()
if len(ic)>39000: die('icon.webp is too big')
e={'id':i,'rev':1,'api':W.get('api',1),'no':W['no'],'look':W['look'],'n':W['n'],'dir':rel,'T':W.get('T',{}),'bar':W['bar'],'stars':W['stars'],'rw':W['rw'],'title':W['title'],'load':W['load'],'ic':'data:image/webp;base64,'+ic,'files':F}
old=next((x for x in C['maps'] if x['id']==i),None)
if old: e['rev']=old['rev'] if {**old,'rev':0}=={**e,'rev':0} else old['rev']+1
C['maps']=[x for x in C['maps'] if x['id']!=i]+[e];C['off']=[x for x in C['off'] if x!=i];save()
print('%s "%s" version %d, %.1f MB, in %s'%(i,e['n'],e['rev'],sum(v[0] for v in F.values())/1e6,P))
