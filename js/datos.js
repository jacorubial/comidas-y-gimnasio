// Guardado: primero en el dispositivo; si la página tiene base de datos, también en la cuenta (se queda con lo más nuevo).
const CLAVE='gym-datos-1';
let D={};try{D=JSON.parse(localStorage.getItem(CLAVE))||{}}catch(e){}
let nube=null,estadoNube='local';const espera={},cola={};
const local=()=>{try{localStorage.setItem(CLAVE,JSON.stringify(D))}catch(e){}};
// Si hay dos ventanas abiertas, o la app vuelve de estar suspendida, toma lo último guardado.
const releer=()=>{try{const t=localStorage.getItem(CLAVE);if(t&&t!==JSON.stringify(D)){D=JSON.parse(t);self.alSincronizar?.()}}catch(e){}};
addEventListener('storage',e=>e.key===CLAVE&&releer());document.addEventListener('visibilitychange',()=>document.hidden||releer());
const nuevoId=p=>p+Date.now().toString(36)+Math.random().toString(36).slice(2,6);
const lista=k=>Object.values(D).filter(x=>x.k===k&&!x.del);
const uno=id=>D[id]&&!D[id].del?D[id]:null;
function guardar(o,ya){o.u=Date.now();D[o.id]=o;local();self.alGuardar?.(o);clearTimeout(espera[o.id]);if(nube)espera[o.id]=setTimeout(()=>subir(o.id),ya?0:1200)}
function borrar(id){const k=D[id]?.k;if(k)guardar({id,k,del:1},1)}
function subir(id){cola[id]=(cola[id]||Promise.resolve()).then(()=>nube.doc(nube.ruta+'/'+id).set(JSON.parse(JSON.stringify(D[id])))).then(()=>{estadoNube='nube'},()=>{estadoNube='error'})}
async function traer(){
  const s=await nube.col.get();let cambio=false;const r={};
  for(const d of s.docs){const x=d.data();r[d.id]=x.u||0;if(!D[d.id]||(D[d.id].u||0)<x.u){D[d.id]=JSON.parse(JSON.stringify(x));cambio=true}}
  if(!s.metadata?.fromCache)for(const id in D)if((D[id].u||0)>(r[id]??-1))subir(id);
  estadoNube='nube';if(cambio){local();alSincronizar()}
}
async function conectar(){
  if(!self.claude?.use)return;
  try{const [db,us]=await Promise.all([claude.use('db'),claude.use('user')]);const id=await us?.id();if(!db||!id)return;
    const ruta='data/users/'+id;nube={ruta,col:db.collection(ruta),doc:p=>db.doc(p)};await traer();
    document.addEventListener('visibilitychange',()=>{if(!document.hidden)traer().catch(()=>{})})
  }catch(e){estadoNube='error'}
}
