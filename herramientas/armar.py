# Arma js/ejercicios.js y las láminas de fotos. Uso: python3 armar.py exercises.json carpeta-fotos
import json,sys,os,subprocess,concurrent.futures as cf
from PIL import Image,ImageOps
aqui=os.path.dirname(os.path.abspath(__file__)); db={e['id']:e for e in json.load(open(sys.argv[1]))}; cache=sys.argv[2]
EQ={'barbell':'Barra','dumbbell':'Mancuernas','cable':'Polea','machine':'Máquina','body only':'Peso corporal','kettlebells':'Pesa rusa','bands':'Banda','e-z curl bar':'Barra EZ','exercise ball':'Pelota','medicine ball':'Pelota','other':'Otro','foam roll':'Otro',None:'Otro'}
out=[];m=None;ids=set()
for l in open(aqui+'/ejercicios.txt'):
    l=l.strip()
    if not l: continue
    if l[0]=='@': m=l[1:];n=0;continue
    p=l.split('|'); i=p[0]; assert i not in ids,i; ids.add(i)
    foto=i in db and bool(db[i]['images']); assert i in db or i.startswith('x-'),i
    e=dict(id=i,n=p[1],m=m,s=[x for x in p[2].split(',') if x],t=p[3].strip() or 'p',d=p[4],e=EQ[db[i]['equipment']] if i in db else p[5])
    if foto: e['f']=n;n+=1
    out.append(e)
def baja(a):
    i,k=a;d=f'{cache}/{i}_{k}.jpg'
    if not os.path.exists(d): subprocess.run(['curl','-sf','-m','60','--retry','3','-o',d,f'https://raw.githubusercontent.com/yuhonas/free-exercise-db/main/exercises/{i}/{k}.jpg'])
os.makedirs(cache,exist_ok=True)
with cf.ThreadPoolExecutor(8) as x: list(x.map(baja,[(e['id'],k) for e in out if 'f' in e for k in(0,1)]))
W,H=360,240;filas={}
for g in dict.fromkeys(e['m'] for e in out):
    es=[e for e in out if e['m']==g and 'f' in e];filas[g]=len(es)
    S=Image.new('RGB',(W*2,H*len(es)),'white')
    for e in es:
        for k in(0,1):
            f=f"{cache}/{e['id']}_{k}.jpg"
            if not os.path.exists(f): print('sin foto',e['id'],k);f=f"{cache}/{e['id']}_0.jpg"
            S.paste(ImageOps.fit(Image.open(f).convert('RGB'),(W,H)),(k*W,e['f']*H))
    S.save(f'{aqui}/../img/ej-{g}.webp',quality=62,method=6)
    print(g,sum(e['m']==g for e in out),os.path.getsize(f'{aqui}/../img/ej-{g}.webp')//1024,'KB')
with open(aqui+'/../js/ejercicios.js','w') as f:
    f.write('// Generado por herramientas/armar.py\nconst FILAS='+json.dumps(filas)+';\nconst EJERCICIOS=[\n'+',\n'.join(json.dumps(e,ensure_ascii=False) for e in out)+'\n];\n')
print(len(out))
