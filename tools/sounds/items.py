"""Which sound every item of the three worlds makes when it breaks.

usage: python3 tools/sounds/items.py [index.html]     prints the list; with a page it also writes the table SNDK into it

The models' own material tags are about the colour and shape of their pieces, and often say something else than what the thing is (a sugar cube
tagged chocolate). So the sound goes by what the item IS: by its name, and by hand where the name does not tell. The part after + is a little
extra on top: coins in a bank, the bell of a bicycle, the plates of a tea house.
"""
import json, re, sys, os
R = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', '..', 'assets')
RULES = dict(
 candy=[('fizz', r'soda|fizz|juice(?! slice)|lemonade|milk|pop machine|cocoa cup|bubble tea|syrup|shakes|tanker|in a cup|teacup|citrus press|nectar.*barrel|fruit barrel'),
        ('choc', r'choc|cocoa|fudge|truffle|ganache|praline|caramel(?! hay)|moonpie|nougat|toffee|honeycomb|honey bear|kingdom'),
        ('gummy', r'gumm|jelly(?! postbox)|jellies|juice slice|citrus (springs|tree)|taffy|licorice|sour|toadstool|bean sprout|pudding|melon|strawberry (planter|burrow)|raspberry|blueberry thicket|berry bush|fruit|cherry|pumpkin (field|pie)'),
        ('puff', r'floss|marshmallow|mallow|cloud(?! crois)|snow(?! cone)|balloon|circus|banner|flag|parasol|hay|popcorn|willow|spruce|fir\b|coconut snow|feather|rocketsicle'),
        ('cake', r'cake(?!ry)|doughnut|puff pastry|macaron|meringue|shortcake|croissant|choux|patisserie|sundae|gelato|scoop|battenberg|panna cotta|jam roll|marzipan|neapolitan|bakery|bakehouse|sorbet|fairy cap|celebration|shortstack|picnic|pin?a colada|ring a ding|matcha|moonlit'),
        ('crisp', r'biscuit|wafer|waffle|gingerbread|cookie|pretzel|cereal|cone\b|barn|basket|rack|ladder|trellis|fence|table|hamper|bookshop|pie\b|depot|cabana|windmill|treehouse|shoe|lodge|cottage|bungalow|caravan|carriage|pushcart|wagon|tractor|flatbed|van\b|kart|ticket|arrow|seat|stool|turnstile|skep|sugarcone|chalet|a-frame|maisonette|porch|duplex|village|daisy|bench'),
        ('hard', r'.')],
 toybox=[('plush', r'pillow|laundry|backpack|sneaker|sock|teddy|bunny(?! surprise)|sloth|giraffe|elephant|cloud dragon|panda|shark|frog(?!.*origami)|kitten|ears|octopus(?! jumble)|monkey|penguin|puppet|blanket|glove|gorilla|unicorn'),
        ('card', r'card pav|playhouse|shoebox|cardboard|juice|gift shop|pop-up|foldout|sticker|trading|paper|origami|puzzle tab|puzzle|storybook|book|kite|jumble$'),
        ('wax', r'crayon'),
        ('rub', r'ball(?! pit)|squish|piglet|duck|doughnut|slime|disc|bubble popper|squeaker|bath|googly|floatie'),
        ('marb', r'marble|gem ring|glow star|beads|gumball|snow globe|lighthouse globe|key chain'),
        ('tin', r'alarm clock|tin mascot|harmonica|magnet|toy coin|trophy|spinner|wind-up|rainbow spring|jack\b|trumpet|whistle|cap gun|dart|dragster|racer|locomotive|fire engine|coupe|bell'),
        ('blk', r'wood|skywheel|reading lamp|galleon|sunday|zigzag|rocking|letter block|spinning top|board pawn|maple|ring toss|rainbow keys|maracas|nesting|tumbling|puddle|arch blocks|domino|yo-yo|checker|drum|kazoo|music box|windmill|chomper|long-neck'),
        ('brk', r'brick|block fort|castle|citadel|titan|chomper|dino|triceratops|mech\b|knight|crane|excavator|captain|crew|orbital|moon explorer|fidget cube|twist cube|die\b|pizza|garage|loop|treehouse|jumble'),
        ('plast', r'.')])
HAND = dict(
 candy={'choc': 'home_05 home_15 spire_28 spire_29 spire_30 park_09 villa_46 villa_47 villa_48 prop_26 prop_53', 'hard': 'prop_35 prop_41 prop_47 prop_24 prop_14 prop_34 villa_10 villa_11 villa_12 shop_11 tree_07 park_08 drop_03 park_07 shop_13 home_02 home_11 villa_64 villa_65 villa_66 prop_23 car_12 car_05 car_15 sky_05 park_01 home_08',
        'crisp': 'spire_34 spire_35 spire_36 tree_15 villa_16 villa_17 villa_18 car_02 car_13 prop_56 tower_14 prop_28 prop_39 farm_01 farm_10 prop_50 farm_12 mill_01 home_14 home_10', 'cake': 'spire_22 spire_23 spire_24 shop_01 tree_12 prop_44 home_13 crown_01 villa_28 villa_29 villa_30 villa_70 villa_71 villa_72 car_07', 'gummy': 'car_04 spire_04 spire_05 spire_06 tower_15 tree_11 tree_16 tree_09 farm_02 prop_03 prop_04 shop_17 prop_50 prop_54 prop_30 park_04 tower_09 villa_19 villa_20 villa_21 prop_12',
        'puff': 'home_20 home_09 park_03 tree_06 tree_10 prop_33 villa_49 villa_50 villa_51 drop_04 prop_37 prop_49 prop_22 car_08 farm_06 shop_06', 'fizz': 'home_12 prop_10 prop_13 prop_42 prop_48 farm_08 car_10 car_11'},
 toybox={'plush': 'editions8_01 editions8_02 tower9_02 fort_01 fort_02 fort_03 duck_03 firbig_02 plane_03', 'brk': 'brick_01 checker10_01 fortress10_01 pencils9_01 ruler11_01 tower11_01 walker_02 star_01 pyramid11_01 castle_01 train_01', 'plast': 'domino11_01 cray_03 pinwheel_01', 'marb': 'checker8_02 pyramid8_02 yarn_01 sprout_01 bead_01', 'blk': 'tin8_01 station_01 pencils10_01 split_03 bridge_01 bridge_03 pip_02 chalk_02 whirl_03 drumshop_01 drumshop_02 drumshop_03 wagon_01 wagon_02 gem_01',
         'rub': 'tower9_02 checker8_01 cups_03 cap_01 bell_01 bell_02 bell_03 duck_01 duck_02 star_03 gem_02 flower_01 marble_01', 'card': 'home_01 home_02 home_03 snap_02 bead_02 button_01 paint_03', 'tin': 'train_03 loco_01 car_01 car_02 car_03 pull_01 pull_03 rabbit_01 rabbit_02 rabbit_03 fan_03 star_02 wind_01'},
 suburban={'card': 'prop_23 prop_16 prop_51', 'plast': 'prop_06 prop_33 prop_05', 'hay': 'farm_06 farm_10', 'cloth': 'lm_08 prop_42', 'splash': 'prop_04 prop_40'})
PLUS = [('coin', r'\bbank\b|cookie bank|ticket|pop machine|gumball|arcade(?! bot)|pinball|toy coin|parking meter|vending|prize crane|market stall|exchange$'),
        ('ring', r'bicycle|scooter|alarm clock|clock hall|belfry|cycle rack|telephone|trike'),
        ('note', r'music|jukebox|rainbow keys|harmonica|kazoo|carousel|karaoke'),
        ('drm', r'\bdrum\b(?!.*steel)'),
        ('dish', r'coffee|sundae bar|bakery|pizzeria|burgers|diner|grocer|seafood|café|tea house|cup and saucer|kettle|tea for two|teacup|tea-party|sunday kitchen|patisserie|bistro|picnic table'),
        ('card', r'bookshop|storybook'),
        ('splash', r'fountain(?!.*soda)|water tower|motorboat|sailboat|yacht|fishing boat|marina'),
        ('glass', r'greenhouse|electronics|telephone booth|lantern|streetlight')]
PRE = dict(candy='ck_', toybox='tt_', suburban='hs_')
def table():
    T, N = {}, {}
    for w in ('suburban', 'candy', 'toybox'):
        A = json.load(open(f'{R}/{w}/kit.json'))['assets']; hand = {PRE[w] + i: k for k, l in HAND[w].items() for i in l.split()}
        for i in hand: assert i in A, i
        for i, a in A.items():
            n = a['n'].lower(); base = re.sub(r'_[bc]$', '', i)
            if w != 'suburban' and not re.match(r'(ck|tt)_', i): continue
            if w != 'suburban' and (a.get('m') is None): continue
            k = hand.get(i) or next((k for k, p in RULES.get(w, []) if re.search(p, n)), '')
            if a['cat'] == 'Terrain' or (w == 'suburban' and a.get('c') is None): continue
            p = next((k2 for k2, q in PLUS if re.search(q, n) and k2 != k), '')
            if p in ('note', 'drm') and w != 'toybox': p = ''   # those two are in the toys' file only
            if k or p: T[i] = (k, p); N[i] = a['n']
    return T, N
def text(T):   # kind+extra:ids without what they share
    G = {}
    for i, (k, p) in T.items(): G.setdefault(k + ('+' + p if p else ''), []).append(i)
    return ';'.join(g + ':' + ' '.join(re.sub('^(hs|ck|tt)_', lambda m: m[1][0], i) for i in l) for g, l in sorted(G.items()))
if __name__ == '__main__':
    T, N = table(); G = {}
    for i, (k, p) in T.items(): G.setdefault((i[:2], k + ('+' + p if p else '')), []).append(re.sub(r'^[^•]*• (?=Mac|Jel|Bon|Twi|Sug|Soda|Lan|Sun|Cer|Hon|Ice|Fer|Pep|Tow|Pra|Sky|Sho|Gin|Sor|Poc|Mel|Toa|Cot|Fro|Cho|Rain|Pin|Fru|Bis|Gla|Fost|Fort)', '', N[i]))
    for g, l in sorted(G.items()): print(*g, len(l), '|', ', '.join(sorted(set(l))))
    s = text(T); print(len(T), 'items', len(s), 'characters')
    if len(sys.argv) > 1:
        t = open(sys.argv[1]).read(); assert len(re.findall(r"const SNDK='[^']*'", t)) == 1; open(sys.argv[1], 'w').write(re.sub(r"const SNDK='[^']*'", lambda m: "const SNDK='" + s + "'", t))
