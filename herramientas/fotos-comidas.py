# Recorta las fotos de comidas y escribe js/creditos.js. Uso: python3 fotos-comidas.py carpeta-json carpeta-que-cocino carpeta-cache
import sys,json,glob,os,re,subprocess
from PIL import Image,ImageOps
J,Q,C=sys.argv[1:];A=os.path.dirname(os.path.abspath(__file__))+'/..'
raw={}
for f in glob.glob(J+'/raw_*.json'): raw.update(json.load(open(f)))
cq=json.load(open(Q+'/img/creditos.json'));cr={}
for i,f in re.findall(r"^\{id:'([^']+)'.*?f:'([^']+)'",open(A+'/js/comidas.js').read(),re.M):
    if f[:2]=='q:': o=Q+'/img/platos/'+f[2:]+'.webp';c=cq[f[2:]]
    else:
        e=raw[f];s=e['_embedded'];md=s['wp:featuredmedia'][0]['media_details'];z=md['sizes']
        u='https://pd.w.org/'+os.path.dirname(md['file'])+'/'+(z.get('large') or z.get('1536x1536') or z['medium_large'])['file']
        o=f'{C}/{f}-g.jpg'
        if not os.path.exists(o): subprocess.run(['curl','-sf','-m','60','-o',o,u],check=True)
        c=dict(autor=s['author'][0]['name'],lic='CC0',url=e['link'])
    ImageOps.fit(ImageOps.exif_transpose(Image.open(o)).convert('RGB'),(900,600),centering=(.5,{'batido-mani':.12}.get(i,.5))).save(f'{A}/img/c-{i}.webp',quality=74,method=6)
    cr[i]=[c['autor'],c['lic'],c['url']]
open(A+'/js/creditos.js','w').write('const CREDITOS='+json.dumps(cr,ensure_ascii=False,indent=1)+';\n');print(len(cr))
