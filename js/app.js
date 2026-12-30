const $=s=>document.querySelector(s),esc=t=>String(t??'').replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';');
const fold=t=>t.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'');
const nf=(n,d=0)=>Number(n||0).toLocaleString('es-AR',{maximumFractionDigits:d});
const reloj=s=>{s=Math.max(0,Math.round(s));const h=s/3600|0,m=(s%3600)/60|0,x=String(s%60).padStart(2,'0');return h?`${h}:${String(m).padStart(2,'0')}:${x}`:`${m}:${x}`};
const durac=s=>{const m=Math.round(s/60);return m<60?`${m} min`:`${m/60|0} h ${m%60} min`};
const ic=(d)=>`<svg class="ic" viewBox="0 0 24 24" aria-hidden="true"><path d="${d}"/></svg>`;
const IC={x:'M6 6l12 12M18 6L6 18',mas:'M12 5v14M5 12h14',tic:'M6 12.5l4 4 8-9',pts:'M5 12h.01M12 12h.01M19 12h.01',est:'M12 4l2.500 5.100 5.500.8-4 3.900 1 5.500-5-2.600-5 2.600 1-5.500-4-3.900 5.500-.8z',baj:'M6 9l6 6 6-6'};

/* ---------- músculos ---------- */
const MUS={abd:['Abdominales','F','150 330 424 424'],ant:['Antebrazos','F','80 330 564 564'],bic:['Bíceps','F','130 240 464 464'],cue:['Cuello','F','180 90 364 364'],dor:['Dorsales','B','872 310 424 424'],baj:['Espalda baja','B','872 400 424 424'],sup:['Espalda superior','B','872 240 424 424'],hom:['Hombros','F','150 210 424 424'],pec:['Pecho','F','150 190 424 424'],tra:['Trapecio','B','872 210 424 424'],tri:['Tríceps','B','852 270 464 464'],
abu:['Abductores','B','872 540 424 424'],adu:['Aductores','F','150 600 424 424'],cua:['Cuádriceps','F','130 620 464 464'],glu:['Glúteos','B','872 540 424 424'],isq:['Isquiotibiales','B','872 690 424 424'],pan:['Pantorrillas','B','872 930 424 424'],car:['Cardio','F','-300 40 1324 1360'],ent:['Cuerpo entero','F','-300 40 1324 1360'],otr:['Otro','F','-300 40 1324 1360']};
const GRUPOS=[['Tren superior','abd ant bic cue dor baj sup hom pec tra tri'.split(' ')],['Tren inferior','abu adu cua glu isq pan'.split(' ')],['Otros',['car','ent','otr']]];
const figura=(m,caja,lado,sec=[])=>{const l=lado||MUS[m][1];const act=m==='ent'?null:m==='car'?['cua','pan']:[m];
  return `<svg viewBox="${caja||MUS[m][2]}" aria-hidden="true">${CUERPO[l].map(([k,d])=>`<path d="${d}" fill="${k&&(!act||act.includes(k))?'#0a0a0b':sec.includes(k)?'#7d7d84':'#d3d3d8'}"/>`).join('')}</svg>`};

/* ---------- ejercicios ---------- */
const BASE=Object.fromEntries(EJERCICIOS.map(e=>[e.id,e]));
const todos=()=>[...lista('ej'),...EJERCICIOS];
const ejer=id=>BASE[id]||D[id]||{id,n:'Ejercicio borrado',m:'otr',s:[],t:'p',e:'',d:''};
const fondo=(e,k)=>{const n=FILAS[e.m];return `background-image:url(img/ej-${e.m}.webp);background-size:200% ${n*100}%;background-position:${k*100}% ${n>1?e.f/(n-1)*100:0}%`};
const mini=e=>`<span class="mini">${e.f!=null?`<i style="${fondo(e,0)}"></i>`:figura(e.m)}</span>`;
const COL={p:[['kg','kg'],['r','reps']],r:[['kg','+ kg'],['r','reps']],t:[['s','seg']],c:[['m','min'],['km','km']]};
const serieNueva=t=>t==='t'?{s:30}:t==='c'?{m:20}:{r:10};
const textoSerie=(s,t)=>t==='t'?`${nf(s.s)} s`:t==='c'?`${nf(s.m,1)} min${s.km?` · ${nf(s.km,2)} km`:''}`:(s.kg?`${nf(s.kg,2)} kg × `:'')+`${nf(s.r)}${s.kg?'':' reps'}`;
const sesiones=()=>lista('ses').sort((a,b)=>b.ini-a.ini);
const anterior=id=>{for(const s of sesiones()){const e=s.ejs.find(x=>x.e===id);if(e)return e.sets}return[]};
const volumen=ejs=>ejs.reduce((a,x)=>a+(['p','r'].includes(ejer(x.e).t)?x.sets.reduce((b,s)=>b+(s.kg||0)*(s.r||0),0):0),0);
const nser=ejs=>ejs.reduce((a,x)=>a+x.sets.length,0);
const meta=()=>uno('meta')||{id:'meta',k:'meta',favs:[]};
const activa=()=>uno('activa');

/* ---------- movimiento: corto y solo al tocar algo ---------- */
const calma=matchMedia('(prefers-reduced-motion:reduce)'),SUAVE='cubic-bezier(.2,.8,.2,1)',CORTE='cubic-bezier(.6,0,.2,1)';
const animar=(el,k,duration,o)=>el&&!calma.matches&&el.animate?el.animate(k,{duration,easing:SUAVE,...o}):null;
const pop=el=>animar(el,[{transform:'scale(.7)'},{transform:'scale(1.14)',offset:.55},{transform:'none'}],260);
// Corte diagonal del logo entre Comidas y Gimnasio, con la franja blanca en el medio.
function corte(adelante,f){if(calma.matches||!document.startViewTransition||document.hidden)return f();document.documentElement.dataset.corte=adelante?'va':'vuelve';const t=document.startViewTransition(f);t.ready.catch(()=>{});t.finished.catch(()=>{})}
const diag=(s,der)=>der?`polygon(${s} 0,400vmax 0,400vmax 101vh,calc(${s} + 105vh) 101vh)`:`polygon(-400vmax 0,${s} 0,calc(${s} + 105vh) 101vh,-400vmax 101vh)`;
function entra(c){if(c.hoja){animar(c.el,[{backgroundColor:'#0000'},{backgroundColor:'#000a'}],240);animar(c.el.firstElementChild,[{transform:'translateY(100%)'},{transform:'none'}],300)}
  else if(c.ses){const k=[{clipPath:diag('-106vh')},{clipPath:diag('101vw')}],b=document.createElement('i');b.className='franja';const a=animar(b,k,360,{easing:CORTE,fill:'both'});if(!a)return;$('#sale').append(b);animar(c.el,k,360,{easing:CORTE,delay:50,fill:'backwards'}).onfinish=()=>b.remove()}
  else animar(c.el,[{transform:'translateX(100%)'},{transform:'none'}],280)}
// La pantalla que se cierra pasa a #sale mientras termina de irse, para no estorbar a la que queda.
function sale(c){const el=c.el,cu=c.hoja&&el.querySelector('.cu'),p=el.scrollTop,q=cu?.scrollTop;if(calma.matches||!el.animate)return el.remove();el.inert=true;el.removeAttribute('role');el.querySelectorAll('[id]').forEach(x=>x.removeAttribute('id'));$('#sale').append(el);el.scrollTop=p;if(cu)cu.scrollTop=q;
  const o={easing:'cubic-bezier(.4,0,.8,.4)',fill:'forwards'};if(c.hoja)animar(el.firstElementChild,[{transform:'none'},{transform:'translateY(100%)'}],180,o);
  animar(el,c.hoja?[{backgroundColor:'#000a'},{backgroundColor:'#0000'}]:c.ses?[{transform:'none'},{transform:'translateY(100%)'}]:[{transform:'none'},{transform:'translateX(100%)'}],c.ses?230:200,o).onfinish=()=>el.remove()}
function cambiar(antes,arriba){const f=()=>{vista();if(arriba)scrollTo(0,0)};if((antes==='comidas')!==(v==='comidas'))return corte(v!=='comidas',f);f();
  const d=VISTAS.indexOf(v)-VISTAS.indexOf(antes);if(!d)return;const s=$('.seg'),i=s.querySelector('i');animar(i,[{transform:`translateX(${(VISTAS.indexOf(antes)-1)*100}%)`},{transform:i.style.transform}],260);
  for(let n=s.nextElementSibling;n;n=n.nextElementSibling)if(n.getBoundingClientRect().top<innerHeight)animar(n,[{opacity:0,transform:`translateX(${d>0?44:-44}px)`},{opacity:1,transform:'none'}],240)}

/* ---------- capas ---------- */
const capas=[];
function abrir(pinta,o={}){const el=document.createElement('section');el.className=o.hoja?'hoja':'capa';el.setAttribute('role','dialog');el.setAttribute('aria-modal','true');el.tabIndex=-1;
  const c={el,pinta,...o,foco:document.activeElement};capas.push(c);$('#capas').append(el);repintar(c);el.focus({preventScroll:true});entra(c);return c}
function repintar(c=capas.at(-1)){if(!c)return;const p=c.hoja?c.el.querySelector('.cu')?.scrollTop:c.el.scrollTop;c.el.innerHTML=`<div class="in">${c.pinta(c)}</div>`;if(c.hoja){const u=c.el.querySelector('.cu');if(u&&p)u.scrollTop=p}else c.el.scrollTop=p||0}
function cerrar(n=1){let primera=1;while(n--&&capas.length){const c=capas.pop();primera?sale(c):c.el.remove();primera=0;c.alCerrar?.();c.foco?.isConnected&&c.foco.focus({preventScroll:true})}const t=capas.at(-1);t?repintar(t):vista()}
const cabeza=(t,der='')=>`<div class="top"><button class="ico" data-a="cerrar" aria-label="Cerrar">${ic(IC.x)}</button><h2>${esc(t)}</h2>${der||'<span></span>'}</div>`;
let tAviso;function aviso(t){const a=$('#aviso');a.textContent=t;a.classList.add('si');clearTimeout(tAviso);tAviso=setTimeout(()=>a.classList.remove('si'),2400)}
function opciones(titulo,ops,texto){abrir(()=>`<h2>${esc(titulo)}</h2><div class="cu">${texto?`<p class="sub">${esc(texto)}</p>`:''}${ops.map((o,i)=>`<button class="bt full ${o[2]||''}" data-a="opcion" data-i="${i}">${esc(o[0])}</button>`).join('')}<button class="bt full" data-a="cerrar">Cancelar</button></div>`,{hoja:1,ops})}

/* ---------- vistas ---------- */
let v='comidas';const F={q:'',t:'todas',orden:'lista'},E={q:'',mus:[],eq:'',max:40};
const VISTAS=['comidas','rutinas','ejercicios','calendario','historial'];
const leer=()=>{const h=location.hash.slice(1);v=VISTAS.includes(h)?h:'comidas'};
const LOGO='<svg class="logo" viewBox="119 180 657 500"><path d="M125.5 406V318Q126 298 142 284L237 207Q262 191 289 191Q319 191 348 213L650.5 493C656 498 664.5 494 664.5 485V294L770.5 197L769 487Q768 507 752 525L713 563Q693 580.5 665 580.5Q638 580.5 618 564L354 311Q327 289 293 289Q261 289 236 308Z"/><path d="M125.5 442L245 338Q266 322 291 322Q318 322 343 343L606 599Q631 608.5 682 607.5L623 659Q604 671.5 585 671.5Q564 671.5 544 655Q418 528 296 413.5C290 408 278 411 278 426V510L125 647Z"/></svg>',MARCA='<div class="marca" role="img" aria-label="Nexo">'+LOGO+'<svg class="nombre" viewBox="0 0 478 90"><path d="M9.4 80V5H19.1L94.5 68.4H94.6V5H104V80H94.2L18.8 16H18.8V80Z"/><path d="M144.7 80V5H218.3V12.8H154.1V37.8H215.7V45.6H154.1V72.2H219.7V80Z"/><path d="M248 80 290.6 40.4 251.1 5H264.4L297.1 34.4L328.8 5H342L303.9 40.4L348 80H334.7L297.3 46.5L261.2 80Z"/><path d="M415.6 81.6Q404.6 81.6 397.5 80.1Q390.5 78.6 386.5 74.6Q382.5 70.6 380.9 63.1Q379.3 55.5 379.3 43.5V41.5Q379.3 31.6 380.3 24.8Q381.3 18 383.7 13.8Q386.1 9.5 390.2 7.3Q394.3 5 400.6 4.2Q406.8 3.4 415.6 3.4H435.3Q444.1 3.4 450.3 4.2Q456.6 5 460.7 7.3Q464.8 9.5 467.2 13.8Q469.6 18 470.6 24.8Q471.6 31.6 471.6 41.5V43.5Q471.6 55.5 470 63.1Q468.4 70.6 464.4 74.6Q460.4 78.6 453.4 80.1Q446.3 81.6 435.3 81.6ZM415.6 73.5H435.3Q442.3 73.5 447.1 73Q451.8 72.5 454.8 70.9Q457.8 69.3 459.4 66Q461 62.7 461.6 57.2Q462.2 51.8 462.2 43.5V41.5Q462.2 32.9 461.6 27.4Q461 21.8 459.4 18.6Q457.8 15.4 454.8 13.9Q451.8 12.4 447.1 12Q442.3 11.5 435.3 11.5H415.6Q408.6 11.5 403.8 12Q399.1 12.4 396.1 13.9Q393.1 15.4 391.5 18.6Q389.9 21.8 389.3 27.4Q388.7 32.9 388.7 41.5V43.5Q388.7 51.8 389.3 57.2Q389.9 62.7 391.5 66Q393.1 69.3 396.1 70.9Q399.1 72.5 403.8 73Q408.6 73.5 415.6 73.5Z"/></svg></div>';
const FIRMA='<footer class="firma"><img src="img/firma.webp" width="480" height="352" alt="By Jaco"></footer>';
function vista(){
  $('#vista').innerHTML=MARCA+(v==='comidas'?vComidas():`<div class="cab"><h1>Gimnasio</h1></div><div class="seg"><i style="transform:translateX(${(VISTAS.indexOf(v)-1)*100}%)"></i>${VISTAS.slice(1).map(x=>`<button data-a="ir" data-v="${x}" ${x===v?'aria-current="page"':''}>${x[0].toUpperCase()+x.slice(1)}</button>`).join('')}</div>`+({rutinas:vRutinas,ejercicios:()=>buscadorEj(E),calendario:vCalendario,historial:vHistorial})[v]())+FIRMA;
  document.querySelectorAll('nav button').forEach((b,i)=>(i===0)===(v==='comidas')?b.setAttribute('aria-current','page'):b.removeAttribute('aria-current'));
  vMini()}
function alSincronizar(){if(document.activeElement?.matches('input'))return;capas.length?repintar():0;vista()}

/* comidas */
const nutri=c=>{const s=[0,0,0,0,0,0];for(const [a,g] of c.ing)ALIMENTOS[a].slice(1).forEach((x,i)=>s[i]+=x*g/100/c.p);return s};
COMIDAS.forEach(c=>c.nu=nutri(c));
const TIPOS={todas:'Todas',mias:'Mi lista',volumen:'Volumen',desayuno:'Desayunos',merienda:'Meriendas',comida:'Comidas',postre:'Postres',favs:'Favoritas'};
function lComidas(){const fv=meta().favs,q=fold(F.q);let l=COMIDAS.filter(c=>(F.t==='todas'||(F.t==='mias'?c.mia:F.t==='volumen'?c.vol:F.t==='favs'?fv.includes(c.id):c.t.includes(F.t)))&&(!q||fold(c.n+' '+c.ing.map(i=>ALIMENTOS[i[0]][0]).join(' ')).includes(q)));
  if(F.orden==='prot')l.sort((a,b)=>b.nu[1]-a.nu[1]);if(F.orden==='mas')l.sort((a,b)=>b.nu[0]-a.nu[0]);if(F.orden==='kcal')l.sort((a,b)=>a.nu[0]-b.nu[0]);
  return l.length?`<div class="rej">${l.map(c=>`<button class="comida" data-a="comida" data-id="${c.id}"><img src="img/c-${c.id}.webp" alt="" loading="lazy" width="900" height="600"><div><b>${c.n}</b><span class="sub">${nf(c.nu[1])} g de proteína · ${nf(c.nu[0])} kcal · ${c.min} min</span></div></button>`).join('')}</div>`:`<div class="vacio">${F.t==='favs'&&!q?'Todavía no marcaste ninguna comida como favorita.':'No hay comidas con esa búsqueda.'}</div>`}
const vComidas=()=>`<div class="cab"><h1>Comidas</h1><select id="orden" aria-label="Ordenar comidas"><option value="lista">Orden original</option><option value="prot" ${F.orden==='prot'?'selected':''}>Más proteína</option><option value="mas" ${F.orden==='mas'?'selected':''}>Más calorías</option><option value="kcal" ${F.orden==='kcal'?'selected':''}>Menos calorías</option></select></div>
<input class="campo" id="q-comida" type="search" placeholder="Buscar comida o ingrediente" aria-label="Buscar comida o ingrediente" value="${esc(F.q)}">
<div class="fila">${Object.entries(TIPOS).map(([k,n])=>`<button class="chip" data-a="tipo" data-t="${k}" aria-pressed="${F.t===k}">${n}</button>`).join('')}</div><div id="l-comidas">${lComidas()}</div>`;
const cantidad=g=>g>=1000?nf(g/1000,2)+' kg':nf(g,g<10?1:0)+' g';
function pComida(c){const r=c.c;c.per||=r.p;const n=r.nu,k=c.per/r.p,cr=CREDITOS[r.id];
  return cabeza('Comida',`<button class="ico" data-a="fav" data-id="${r.id}" aria-label="Favorita" aria-pressed="${meta().favs.includes(r.id)}" style="${meta().favs.includes(r.id)?'color:#fff':''}"><svg class="ic" viewBox="0 0 24 24" style="${meta().favs.includes(r.id)?'fill:#fff':''}"><path d="${IC.est}"/></svg></button>`)+
`<img class="foto" src="img/c-${r.id}.webp" alt="${esc(r.n)}" width="900" height="600">
<div class="bloque" style="margin-top:16px"><h1>${r.n}</h1><p class="sub">${r.min} min · rinde ${r.p===1?'1 porción':r.p+' porciones'}</p></div>
<div class="bloque"><h2>Por persona: ${r.por}</h2><div class="mac"><div><b>${nf(n[0])}</b><span>kcal</span></div><div><b>${nf(n[1])} g</b><span>Proteína</span></div><div><b>${nf(n[2])} g</b><span>Carbos</span></div><div><b>${nf(n[3])} g</b><span>Grasas</span></div></div><p class="sub">Fibra ${nf(n[4])} g · Azúcares ${nf(n[5])} g. Valores estimados: cambian según la marca.</p></div>
<div class="bloque"><div class="cab" style="margin:0"><h2>Ingredientes</h2><div class="cant"><button data-a="per" data-d="-1" aria-label="Menos porciones">−</button><output>${c.per} ${c.per===1?'porción':'porciones'}</output><button data-a="per" data-d="1" aria-label="Más porciones">+</button></div></div>
<ul class="ings">${r.ing.map(([a,g,m])=>`<li><span>${ALIMENTOS[a][0]}</span><span>${cantidad(g*k)}${k===1?' · '+m:''}</span></li>`).join('')}</ul>${k!==1&&r.p>1?`<p class="sub">La receta entera rinde ${r.p} porciones.</p>`:''}</div>
<div class="bloque"><h2>Preparación</h2><ol class="pasos">${r.pasos.map(p=>`<li>${p}</li>`).join('')}</ol></div>
<div class="bloque"><p class="sub">${r.nota}</p>${r.src?`<p class="sub">Basada en <a href="https://cookpad.com/ar/recetas/${r.src}" target="_blank" rel="noopener">esta receta de Cookpad</a>, con cantidades adaptadas.</p>`:''}<p class="sub">${r.ref?'Foto de referencia, no es el plato exacto. ':''}Foto: <a href="${esc(cr[2])}" target="_blank" rel="noopener">${esc(cr[0])}</a>, ${esc(cr[1])}.</p></div>`}

/* buscador de ejercicios (lo usan la pestaña y el selector) */
function filtrar(x,mus=x.mus){const q=fold(x.q).split(' ').filter(Boolean);return todos().filter(e=>(!mus.length||mus.includes(e.m))&&(!x.eq||e.e===x.eq)&&q.every(w=>fold(e.n+' '+MUS[e.m][0]+' '+e.e).includes(w)))}
function lEj(x){const l=filtrar(x);return `<p class="sub" style="margin:12px 0 4px">${l.length} ejercicios</p>`+(l.length?`<ul class="lej">${l.slice(0,x.max).map(e=>`<li class="ej" ${x.sel?.includes(e.id)?'data-on':''}><button class="dat" data-a="${x.sel?'marcar':'ejercicio'}" data-id="${e.id}" ${x.sel?`aria-pressed="${x.sel.includes(e.id)}"`:''}>${mini(e)}<span><span>${esc(e.n)}</span><span class="sub">${MUS[e.m][0]} · ${esc(e.e)}</span></span></button>${x.sel?`<button data-a="marcar" data-id="${e.id}" aria-hidden="true" tabindex="-1"><span class="sel"></span></button>`:`<button class="ico" data-a="agregar" data-id="${e.id}" aria-label="Agregar ${esc(e.n)} a una rutina">${ic(IC.mas)}</button>`}</li>`).join('')}</ul>${l.length>x.max?`<button class="bt full" style="margin-top:14px" data-a="mas-ej">Mostrar más</button>`:''}`:'<div class="vacio">No hay ejercicios con esos filtros.<button class="bt" data-a="crear-ej">Crear ejercicio</button></div>')}
const equipos=()=>[...new Set(EJERCICIOS.map(e=>e.e))].sort((a,b)=>a.localeCompare(b));
const buscadorEj=x=>`<div data-busca><input class="campo" data-q id="q-ej${x.sel?'-sel':''}" type="search" placeholder="Buscar ejercicio" aria-label="Buscar ejercicio" value="${esc(x.q)}"><div class="dos" style="margin-top:10px"><button class="bt" data-a="filtro">${x.mus.length===0?'Todos los músculos':x.mus.length===1?MUS[x.mus[0]][0]:x.mus.length+' músculos'}</button><select data-eq id="eq${x.sel?'-sel':''}" aria-label="Equipamiento" style="background:var(--card2);height:46px"><option value="">Todo el equipo</option>${equipos().map(q=>`<option ${q===x.eq?'selected':''}>${q}</option>`).join('')}</select></div>${x.sel?'':`<button class="link" data-a="crear-ej">Crear ejercicio propio</button>`}<div data-lista>${lEj(x)}</div></div>`;
const ctx=()=>capas.find(c=>c.x)?.x||E;
const pFiltro=c=>`<h2>Grupo muscular</h2><div class="cu">${GRUPOS.map(([t,l])=>`<p class="sub">${t}</p><div class="dos">${l.map(m=>`<button class="mus" data-a="musculo" data-m="${m}" aria-pressed="${c.mus.includes(m)}"><span class="mini">${m==='otr'?`<svg viewBox="0 0 48 48"><path d="M15 24h.01M24 24h.01M33 24h.01" stroke="#888" stroke-width="5" stroke-linecap="round"/></svg>`:figura(m)}</span>${MUS[m][0]}</button>`).join('')}</div>`).join('')}</div><div class="pie dos"><button class="bt" data-a="limpiar">Eliminar filtros</button><button class="bt pri" data-a="aplicar">Mostrar ${filtrar(ctx(),c.mus).length} resultados</button></div>`;
function pEjercicio(c){const e=ejer(c.id),h=sesiones().filter(s=>s.ejs.some(x=>x.e===e.id)).slice(0,5);const mejor=['p','r'].includes(e.t)?Math.max(0,...sesiones().flatMap(s=>s.ejs.filter(x=>x.e===e.id).flatMap(x=>x.sets.map(y=>y.kg||0)))):0;
  return cabeza('Ejercicio',D[e.id]?`<button class="ico" data-a="borrar-ej" data-id="${e.id}" aria-label="Opciones">${ic(IC.pts)}</button>`:'')+
`<div class="demo">${e.f!=null?`<i style="${fondo(e,0)}"></i><i style="${fondo(e,1)}"></i>`:figura(e.m)}</div>
<div class="bloque" style="margin-top:16px"><h1>${esc(e.n)}</h1><p class="sub">${esc(e.e)}</p>${c.solo?'':`<button class="bt pri full" data-a="agregar" data-id="${e.id}">Agregar a rutina</button>`}</div>
<div class="bloque"><div class="figs"><span class="mini" style="width:84px;height:84px">${figura(e.m,null,null,e.s)}</span><p>${MUS[e.m][0]}${e.s.length?`<br><span class="sub">También trabaja: ${e.s.map(s=>MUS[s][0].toLowerCase()).join(', ')}</span>`:''}</p></div></div>
${e.d?`<div class="bloque"><h2>Cómo se hace</h2><ol class="pasos">${e.d.split(/(?<=\.)\s+/).map(p=>`<li>${esc(p)}</li>`).join('')}</ol></div>`:''}
<div class="bloque"><h2>Tus registros</h2>${h.length?`${mejor?`<p class="sub">Mayor peso: ${nf(mejor,2)} kg</p>`:''}<ul class="ings">${h.map(s=>`<li><span>${fecha(s.ini)}</span><span>${s.ejs.find(x=>x.e===e.id).sets.map(y=>textoSerie(y,e.t)).join('<br>')}</span></li>`).join('')}</ul>`:'<p class="sub">Todavía no lo hiciste. Cuando termines un entrenamiento, tus pesos aparecen acá.</p>'}</div>`}

/* rutinas */
const EJEMPLOS=[['Pecho y tríceps','Barbell_Bench_Press_-_Medium_Grip Incline_Dumbbell_Press Cable_Crossover Triceps_Pushdown_-_Rope_Attachment EZ-Bar_Skullcrusher Bench_Dips'],['Espalda y bíceps','Wide-Grip_Lat_Pulldown Bent_Over_Barbell_Row Seated_Cable_Rows Straight-Arm_Pulldown Barbell_Curl Hammer_Curls'],['Piernas y glúteos','Barbell_Full_Squat Leg_Press Romanian_Deadlift Lying_Leg_Curls Barbell_Hip_Thrust Standing_Calf_Raises'],['Hombros y abdomen','Dumbbell_Shoulder_Press Side_Lateral_Raise Face_Pull Dumbbell_Shrug Plank Hanging_Leg_Raise']].map(([n,l])=>[n,l.split(' ')]);
// Rutinas propias: ejercicio, series "kg x reps" y nota
const PROPIAS=[
['Pecho / tríceps',[['Barbell_Bench_Press_-_Medium_Grip','50x12 60x10 70x8','Barra pesa 20 kg'],['Incline_Dumbbell_Press','12.5x12 15x10 17.5x8','30° y forma de flecha'],['Cable_Crossover','10x15 15x12 20x10'],['Triceps_Overhead_Extension_with_Rope','20x15 25x12 30x10'],['Triceps_Pushdown','30x15 35x12 40x10']]],
['Espalda / bíceps',[['Standing_Biceps_Cable_Curl','30x12 35x10 40x8'],['Seated_Cable_Rows','40x12 45x10 50x8','Agarre en V'],['Cable_Hammer_Curls_-_Rope_Attachment','35x12 40x10 45x8'],['Wide-Grip_Lat_Pulldown','45x12 50x10 55x8'],['x-curl-camarero','15x12 17.5x10 20x8'],['EZ-Bar_Curl','20x12 25x10 30x8']]],
['Piernas / hombro',[['Leg_Press','70x12 90x10 110x8'],['Standing_Low-Pulley_Deltoid_Raise','10x12 10x10 15x8'],['Leg_Extensions','45x15 50x12 55x10'],['Face_Pull','25x12 30x10 35x8'],['Seated_Leg_Curl','35x12 40x10 45x8'],['Dumbbell_Shoulder_Press','10x12 12.5x10 15x8']]],
['4to día (full body)',[['Smith_Machine_Incline_Bench_Press','40x12 50x10 55x8','Barra pesa 20 kg'],['Standing_Biceps_Cable_Curl','30x12 35x10 40x8'],['Wide-Grip_Lat_Pulldown','40x12 45x10 50x8'],['Triceps_Overhead_Extension_with_Rope','25x15 30x12 35x10'],['Standing_Low-Pulley_Deltoid_Raise','10x12 10x10 15x8']]]
].map(([n,l])=>[n,l.map(([e,s,nota])=>({e,desc:90,...(nota?{nota}:{}),sets:s.split(' ').map(x=>{const [kg,r]=x.split('x').map(Number);return{kg,r}})}))]);
const nuevoEj=id=>{const a=anterior(id),t=ejer(id).t;return{e:id,desc:t==='c'?0:90,sets:a.length?a.map(({ok,...s})=>s):t==='c'?[serieNueva(t)]:[1,2,3].map(()=>serieNueva(t))}};
const nombres=l=>l.map(x=>esc(ejer(x.e||x).n)).join(', ');
const GUARDADO={nube:'Tus rutinas e historial se guardan en tu cuenta.',local:'Tus rutinas e historial se guardan en este dispositivo.',error:'No se pudo sincronizar con tu cuenta. Los datos quedaron en este dispositivo.'};
function vRutinas(){const l=lista('rut').sort((a,b)=>(a.c||0)-(b.c||0)),falta=x=>x.filter(([n])=>!l.some(r=>r.n===n)),ejs=(t,x)=>x.length?`<div class="cab" style="margin-top:20px"><h2>${t}</h2></div>${x.map(([n,y])=>`<div class="tarj"><h3>${n}</h3><p class="sub">${nombres(y)}</p><button class="bt" data-a="copiar" data-n="${n}">Copiar a mis rutinas</button></div>`).join('')}`:'';
  return `<div class="dos" style="margin-bottom:20px"><button class="bt pri" data-a="nueva-rutina">Nueva rutina</button><button class="bt" data-a="vacio">Entrenar sin rutina</button></div>
<div class="cab"><h2>Mis rutinas</h2></div>${l.length?l.map(r=>`<div class="tarj"><div class="cab"><h3>${esc(r.n)}</h3><button class="ico" data-a="op-rutina" data-id="${r.id}" aria-label="Opciones de ${esc(r.n)}">${ic(IC.pts)}</button></div><p class="sub">${r.ejs.length?nombres(r.ejs):'Sin ejercicios'}</p><div class="dos"><button class="bt" data-a="editar" data-id="${r.id}">Editar</button><button class="bt pri" data-a="empezar" data-id="${r.id}" ${r.ejs.length?'':'disabled'}>Empezar</button></div></div>`).join(''):'<div class="vacio">Todavía no tenés rutinas. Creá una o copiá un ejemplo de abajo.</div>'}
${ejs('Tus rutinas para copiar',falta(PROPIAS))}${ejs('Otros ejemplos',falta(EJEMPLOS))}<p class="sub" style="margin-top:16px">${GUARDADO[estadoNube]} Versión 7.</p>${filaAvisos()}`}
const DESC=[0,30,45,60,75,90,120,150,180,240,300],tDesc=s=>s?reloj(s):'No';
const selDesc=(x,i)=>`<label class="sub" style="display:flex;align-items:center;gap:8px">Descanso entre series <select data-desc="${i}" id="desc-${i}">${DESC.map(d=>`<option value="${d}" ${d===x.desc?'selected':''}>${tDesc(d)}</option>`).join('')}</select></label>`;
const completo=x=>x.sets.length>0&&x.sets.every(s=>s.ok);
function bloqueEj(x,i,vivo){const e=ejer(x.e),cs=COL[e.t],ant=vivo?anterior(x.e):[];const est=`grid-template-columns:34px ${vivo?'minmax(0,1.200fr) ':''}${cs.map(()=>'minmax(0,1fr)').join(' ')} 44px`;
  const listo=vivo&&completo(x),nh=x.sets.filter(s=>s.ok).length,sub=vivo?(listo?'Completado · ':'')+`${nh} de ${x.sets.length} series`:MUS[e.m][0];
  const cab=`<div class="ej"><button class="dat" data-a="${listo?'ver-series':'ver-ej'}" data-id="${e.id}" ${listo?`aria-expanded="${!!x.ver}"`:''}><span class="conv">${mini(e)}${listo?`<span class="hecho">${ic(IC.tic)}</span>`:''}</span><span><span>${esc(e.n)}</span><span class="sub ${listo?'verde':''}">${sub}</span></span></button>`;
  if(listo&&!x.ver)return `<div class="eje listo" data-i="${i}">${cab}<button class="link" data-a="ver-series">Ver series</button></div></div>`;
  return `<div class="eje ${listo?'listo':''}" data-i="${i}">${cab}<button class="ico" data-a="op-ej" data-i="${i}" aria-label="Opciones de ${esc(e.n)}">${ic(IC.pts)}</button></div><input class="campo nota" data-nota id="nota-${i}" value="${esc(x.nota)}" placeholder="Agregar nota" aria-label="Nota de ${esc(e.n)}" maxlength="120">${selDesc(x,i)}
<div><div class="serie h" style="${est}"><span>Serie</span>${vivo?'<span>Anterior</span>':''}${cs.map(c=>`<span>${c[1]}</span>`).join('')}<span></span></div>${x.sets.map((s,j)=>`<div class="serie ${s.ok?'ok':''}" style="${est}" data-j="${j}"><span>${j+1}</span>${vivo?`<span class="sub">${ant[j]?textoSerie(ant[j],e.t):'–'}</span>`:''}${cs.map(c=>`<input class="num" inputmode="decimal" autocomplete="off" id="s-${i}-${j}-${c[0]}" data-c="${c[0]}" value="${s[c[0]]!=null?String(s[c[0]]).replace('.',','):''}" placeholder="${ant[j]?.[c[0]]??'–'}" aria-label="Serie ${j+1}, ${c[1]}">`).join('')}${vivo?`<button class="tic" data-a="tic" aria-pressed="${!!s.ok}" aria-label="Serie ${j+1} hecha">${ic(IC.tic)}</button>`:`<button class="ico" data-a="quitar-serie" aria-label="Quitar serie ${j+1}">${ic(IC.x)}</button>`}</div>`).join('')}</div>
<div class="${vivo&&x.sets.length?'dos':''}"><button class="bt ${vivo&&x.sets.length?'':'full'}" data-a="mas-serie">Agregar serie</button>${vivo&&x.sets.length?'<button class="bt" data-a="quitar-ultima">Quitar serie</button>':''}</div></div>`}
const pRutina=c=>{const r=D[c.id];return cabeza('Editar rutina','<button class="link" data-a="cerrar">Listo</button>')+`<div class="bloque" style="margin-top:16px"><label class="sub" for="n-rut">Nombre</label><input class="campo" id="n-rut" data-nombre value="${esc(r.n)}" placeholder="Por ejemplo, Pecho y tríceps" maxlength="60"></div>${r.ejs.map((x,i)=>bloqueEj(x,i)).join('')||'<p class="sub" style="padding:24px 0">Agregá los ejercicios y elegí series, repeticiones y peso.</p>'}<button class="bt full" style="margin-top:16px" data-a="elegir">Agregar ejercicios</button>${r.ejs.length?`<button class="bt pri full" style="margin-top:10px" data-a="empezar" data-id="${r.id}">Empezar entrenamiento</button>`:''}`};
const pElegir=c=>cabeza('Agregar ejercicios','<button class="link" data-a="crear-ej">Crear</button>')+`<div style="margin-top:14px">${buscadorEj(c.x)}</div>${c.x.sel.length?`<div class="pie-fijo"><div><button class="bt pri full" data-a="sumar">Agregar ${c.x.sel.length} ${c.x.sel.length===1?'ejercicio':'ejercicios'}</button></div></div>`:''}`;

/* entrenamiento */
const hechas=a=>a.ejs.map(x=>({...x,sets:x.sets.filter(s=>s.ok)})).filter(x=>x.sets.length);
const seg=a=>(Date.now()-a.ini)/1000;
const resumen=a=>{const h=hechas(a);return `<div><b data-reloj>${reloj(seg(a))}</b><span>Tiempo</span></div><div><b>${nf(volumen(h))} kg</b><span>Volumen</span></div><div><b>${nser(h)} de ${nser(a.ejs)}</b><span>Series</span></div>`};
const pieDesc=a=>{const q=a.rest?(a.rest.fin-Date.now())/1000:0;return q>0?`<div class="barra"><i style="width:${q/a.rest.tot*100}%"></i></div><div class="desc"><button class="bt" data-a="desc-mas" data-d="-15" aria-label="Restar 15 segundos">−15</button><div><b data-desc-reloj>${reloj(q)}</b></div><button class="bt" data-a="desc-mas" data-d="15" aria-label="Sumar 15 segundos">+15</button><button class="bt pri" data-a="desc-fin">Saltar</button></div>`:`<div class="dos"><button class="bt pri" data-a="descansar">Descanso ${reloj(a.dd||90)}</button><select id="dd" aria-label="Duración del descanso" style="background:var(--card2);height:46px">${DESC.slice(1).map(d=>`<option value="${d}" ${d===(a.dd||90)?'selected':''}>${reloj(d)}</option>`).join('')}</select></div>`};
const pSesion=()=>{const a=activa();if(!a)return cabeza('Entrenamiento')+'<div class="vacio" style="margin-top:20px">No hay un entrenamiento en curso.</div>';return `<div class="top"><button class="ico" data-a="cerrar" aria-label="Minimizar">${ic(IC.baj)}</button><h2>${esc(a.n)}</h2><button class="link" data-a="terminar">Terminar</button></div><div class="res" id="resumen">${resumen(a)}</div>${a.ejs.map((x,i)=>bloqueEj(x,i,1)).join('')}<div class="bloque"><button class="bt full" data-a="elegir">Agregar ejercicios</button><button class="bt full rojo" data-a="descartar">Descartar entrenamiento</button></div><div class="pie-fijo"><div id="pie-desc">${pieDesc(a)}</div></div>`};
function vMini(){const a=activa(),m=$('#mini');m.hidden=!a;if(a)m.innerHTML=`<div><button style="flex:1" data-a="volver"><span data-reloj>${reloj(seg(a))}</span><br><span class="sub">${esc(a.n)}<span data-mini-desc></span></span></button><button class="bt pri" data-a="volver">Continuar</button></div>`}
function empezar(n,ejs,rut){if(activa())return opciones('Ya tenés un entrenamiento en curso',[['Continuar el que está en curso',()=>verSesion(),'pri'],['Descartarlo y empezar este',()=>{borrar('activa');empezar(n,ejs,rut)},'rojo']]);
  guardar({id:'activa',k:'act',n,rut:rut||'',ini:Date.now(),dd:ejs[0]?.desc||90,ejs:JSON.parse(JSON.stringify(ejs))},1);verSesion()}
let pantalla;function verSesion(){if(capas.length)cerrar(capas.length);sonido();navigator.wakeLock?.request('screen').then(w=>pantalla=w,()=>{});abrir(pSesion,{ses:1,alCerrar:()=>{pantalla?.release?.();pantalla=null}})}
let au;function sonido(){try{au??=new AudioContext();au.resume()}catch(e){}}
function pitar(){try{[0,.25,.5].forEach(t=>{const o=au.createOscillator(),g=au.createGain();o.frequency.value=880;g.gain.setValueAtTime(.25,au.currentTime+t);g.gain.exponentialRampToValueAtTime(.001,au.currentTime+t+.18);o.connect(g).connect(au.destination);o.start(au.currentTime+t);o.stop(au.currentTime+t+.2)})}catch(e){}try{navigator.vibrate?.([200,100,200])}catch(e){}}
function descansar(s){const a=activa();a.rest={fin:Date.now()+s*1000,tot:s};guardar(a,1);sonido();pintaDesc()}
const pintaDesc=()=>{const p=$('#pie-desc'),a=activa();if(p&&a)p.innerHTML=pieDesc(a)};
setInterval(()=>{const a=activa();if(!a)return;document.querySelectorAll('[data-reloj]').forEach(e=>e.textContent=reloj(seg(a)));let q=a.rest?(a.rest.fin-Date.now())/1000:0;
  if(a.rest&&q<=0){const viejo=q<-5;a.rest=null;if(!viejo&&pend&&permiso()==='granted'){callado=1;const l=pend;navigator.serviceWorker.ready.then(g=>g.active.postMessage({t:'fin',luego:l}))}guardar(a);callado=0;pintaDesc();if(!viejo){pitar();aviso('Terminó el descanso')}q=0}
  document.querySelectorAll('[data-mini-desc]').forEach(e=>e.textContent=q>0?' · descanso '+reloj(q):'');
  const d=$('[data-desc-reloj]');if(d&&q>0){d.textContent=reloj(q);$('.barra i').style.width=Math.min(100,q/a.rest.tot*100)+'%'}},500);
const pFin=c=>{const a=activa(),h=hechas(a),falta=nser(a.ejs)-nser(h);return cabeza('Terminar entrenamiento')+`<div class="res" style="margin-top:8px"><div><b>${durac(c.dur)}</b><span>Duración</span></div><div><b>${nf(volumen(h))} kg</b><span>Volumen</span></div><div><b>${nser(h)}</b><span>Series</span></div></div>${falta?`<p class="sub" style="margin-top:14px">${falta===1?'Queda 1 serie sin marcar y no se va a guardar.':`Quedan ${falta} series sin marcar y no se van a guardar.`}</p>`:''}<div class="bloque"><label class="sub" for="n-ses">Nombre</label><input class="campo" id="n-ses" value="${esc(a.n)}" maxlength="60"></div>${uno(a.rut)?`<label class="tilde" style="margin-top:14px"><input type="checkbox" id="act-rut" checked>Actualizar la rutina con los pesos y repeticiones de hoy</label>`:''}<div class="bloque"><button class="bt pri full" data-a="guardar-ses">Guardar entrenamiento</button><button class="bt full" data-a="cerrar">Seguir entrenando</button></div>`};

// Marca o desmarca una serie. Con todas marcadas, el ejercicio queda completo y se pasa al siguiente.
function tildar(o,i,j){const x=o.ejs[i],s=x.sets[j],t=ejer(x.e).t;
  if(!s.ok){const a=anterior(x.e)[j];for(const[c]of COL[t])if(s[c]==null&&a?.[c]!=null)s[c]=a[c];const f=t==='t'?'s':t==='c'?'m':'r';if(!s[f]){aviso('Completá '+COL[t].find(c=>c[0]===f)[1]+' antes de marcar la serie');return}}
  s.ok=s.ok?0:1;o.en=i;const fin=completo(x);if(s.ok&&fin)x.ver=0;if(s.ok&&x.desc)o.dd=x.desc;const sig=siguiente(o);guardar(o);
  if(s.ok&&x.desc&&sig)descansar(x.desc);
  if(capas.at(-1)?.ses){repintar();if(s.ok)pop($(`#capas .eje[data-i="${i}"] `+(fin?'.hecho':`.serie[data-j="${j}"] .tic`)));if(s.ok&&fin&&sig)$(`.capa .eje[data-i="${sig.i}"]`)?.scrollIntoView({block:'start'})}
  if(s.ok&&!sig)aviso('Completaste todos los ejercicios');else if(s.ok&&fin)aviso('Ejercicio completado')}
// Próxima serie sin marcar: primero la del ejercicio en curso.
function siguiente(a){const b=i=>{const j=a.ejs[i]?a.ejs[i].sets.findIndex(s=>!s.ok):-1;return j<0?null:{i,j,x:a.ejs[i],s:a.ejs[i].sets[j]}};const p=b(a.en??0);if(p)return p;for(let i=0;i<a.ejs.length;i++){const q=b(i);if(q)return q}return null}

/* calendario */
const CAL={mes:null,dia:null};
const clave=t=>{const d=new Date(t);return d.getFullYear()*1e4+(d.getMonth()+1)*100+d.getDate()};
function vCalendario(){const hoy=new Date(),m=CAL.mes||new Date(hoy.getFullYear(),hoy.getMonth(),1),sel=CAL.dia||clave(hoy),por={};for(const s of sesiones())(por[clave(s.ini)]??=[]).push(s);
  const a=m.getFullYear(),n=m.getMonth(),dias=new Date(a,n+1,0).getDate(),hueco=(m.getDay()+6)%7,fut=a*12+n>=hoy.getFullYear()*12+hoy.getMonth(),nom=m.toLocaleDateString('es-AR',{month:'long',year:'numeric'});
  const cel=[...Array(dias)].map((_,i)=>{const k=a*1e4+(n+1)*100+i+1,l=por[k];return `<button class="dia ${l?'fue':''} ${k===clave(hoy)?'hoy':''}" data-a="dia" data-k="${k}" aria-pressed="${k===sel}" aria-label="${i+1}${l?', fuiste al gimnasio: '+esc(l.map(s=>s.n).join(', ')):''}"><span>${i+1}</span>${l?ic(IC.tic):''}</button>`}).join('');
  const total=Object.keys(por).filter(k=>Math.floor(k/100)===a*100+n+1).length,l=por[sel],f=new Date(Math.floor(sel/1e4),Math.floor(sel/100)%100-1,sel%100);
  return `<div class="cab"><button class="ico" data-a="mes" data-d="-1" aria-label="Mes anterior">${ic('M15 6l-6 6 6 6')}</button><h2>${nom[0].toUpperCase()+nom.slice(1)}</h2><button class="ico" data-a="mes" data-d="1" aria-label="Mes siguiente" ${fut?'disabled style="opacity:.3"':''}>${ic('M9 6l6 6-6 6')}</button></div>
<div class="cal">${['L','M','M','J','V','S','D'].map(d=>`<span class="sub">${d}</span>`).join('')}${'<i></i>'.repeat(hueco)}${cel}</div><p class="sub" style="margin:14px 0 22px;text-align:center">${total===1?'Fuiste 1 día':`Fuiste ${total} días`} este mes</p>
<div class="cab"><h2>${fecha(f)}</h2></div>${l?l.map(x=>`<button class="tarj" style="width:100%" data-a="ver-ses" data-id="${x.id}"><h3>Fuiste al gimnasio: ${esc(x.n)}</h3><span class="sub">${durac(x.dur)} · ${nf(volumen(x.ejs))} kg · ${nser(x.ejs)} series</span><span class="sub">${nombres(x.ejs)}</span></button>`).join(''):`<div class="vacio">${sel===clave(hoy)?'Hoy todavía no registraste un entrenamiento.':sel>clave(hoy)?'Este día todavía no llegó.':'Este día no registraste un entrenamiento.'}</div>`}`}

/* notificaciones: solo en la app instalada desde GitHub, que tiene service worker */
const PWA='serviceWorker'in navigator&&'Notification'in self&&/github\.io$|^localhost$/.test(location.hostname);
const permiso=()=>PWA?Notification.permission:'no';
function filaAvisos(){const p=permiso();return p==='no'?'':p==='granted'?'<p class="sub" style="margin-top:8px">Notificaciones activadas.</p>':p==='denied'?'<p class="sub" style="margin-top:8px">Notificaciones bloqueadas. Se activan en los ajustes de la app o de Chrome, en Notificaciones.</p>':'<button class="link" data-a="pedir-avisos">Activar notificaciones</button>'}
const pAvisos=()=>'<h2>Activar notificaciones</h2><div class="cu"><p>Al empezar una rutina vas a ver en la pantalla del celular qué ejercicio toca, con la serie, el peso y las repeticiones.</p><p class="sub">También te avisa cuando termina el descanso.</p></div><div class="pie dos"><button class="bt" data-a="cerrar">Ahora no</button><button class="bt pri" data-a="activar-avisos">Activar</button></div>';
const textoAviso=q=>{const t=ejer(q.x.e).t,s={...anterior(q.x.e)[q.j],...q.s},c=t==='t'||t==='c'?textoSerie(s,t):(s.kg?`${nf(s.kg,2)} kg x `:'')+`${nf(s.r)} reps`;return `Serie ${q.j+1}/${q.x.sets.length} - ${c}`};
const iconos={};async function iconoEj(e){if(e.f==null)return new URL('img/nexo-192.png',location.href).href;return iconos[e.id]??=await(async()=>{const im=new Image();im.src=`img/ej-${e.m}.webp`;await im.decode();const c=document.createElement('canvas');c.width=c.height=192;const g=c.getContext('2d');g.beginPath();g.arc(96,96,96,0,7);g.clip();g.filter='grayscale(1)';g.drawImage(im,60,e.f*240,240,240,0,0,192,192);return c.toDataURL('image/png')})().catch(()=>new URL('img/nexo-192.png',location.href).href)}
let ultimo='',tNot,pend=null,callado=0;
self.alGuardar=o=>{if(o.id==='activa'&&!callado){clearTimeout(tNot);tNot=setTimeout(()=>notificar().catch(()=>{}),120)}};
async function notificar(){if(permiso()!=='granted')return;const reg=await navigator.serviceWorker.ready,a=activa();
  if(!a){ultimo='';return reg.active.postMessage({t:'cerrar'})}
  const q=siguiente(a),e=q&&ejer(q.x.e),r=q&&a.rest?.fin>Date.now()?a.rest:null,txt=q?textoAviso(q):'';
  const titulo=q?e.n:a.ejs.length?'Entrenamiento completo':a.n,cuerpo=!q?(a.ejs.length?'Tocá para terminar y guardar':'Tocá para agregar ejercicios'):r?`Descanso hasta las ${new Date(r.fin).toLocaleTimeString('es-AR',{hour:'2-digit',minute:'2-digit',second:'2-digit',hour12:false})} · Sigue: ${txt}`:txt;
  const k=JSON.stringify([titulo,cuerpo,r?.fin]);if(k===ultimo)return;ultimo=k;
  const base={icon:q?await iconoEj(e):new URL('img/nexo-192.png',location.href).href,badge:new URL('img/nexo-aviso.png',location.href).href,tag:'entreno',timestamp:a.ini,requireInteraction:true,lang:'es-AR'};
  if(k!==ultimo)return;
  pend=r?{fin:r.fin,titulo,op:{...base,body:'Terminó el descanso · '+txt,actions:[{action:'hecha',title:'Serie hecha'}]}}:null;
  reg.active.postMessage({t:'mostrar',titulo,op:{...base,body:cuerpo,silent:true,actions:!q?[]:r?[{action:'saltar',title:'Saltar descanso'}]:[{action:'hecha',title:'Serie hecha'}]},
    luego:pend})}
function deAviso(a){const s=activa();if(!s)return;if(a==='hecha'){const q=siguiente(s);if(q)tildar(s,q.i,q.j)}else if(a==='saltar'){s.rest=null;guardar(s);pintaDesc()}else if(!capas.some(c=>c.ses))verSesion()}
if(PWA){navigator.serviceWorker.addEventListener('message',e=>{e.ports[0]?.postMessage(1);deAviso(e.data.a)})}

/* historial */
const fecha=t=>{const s=new Date(t).toLocaleDateString('es-AR',{weekday:'short',day:'numeric',month:'short'});return s[0].toUpperCase()+s.slice(1)};
function vHistorial(){const l=sesiones(),d=new Date();d.setHours(0,0,0,0);d.setDate(d.getDate()-(d.getDay()+6)%7);const s=l.filter(x=>x.ini>=d);
  return l.length?`<div class="cab"><h2>Esta semana</h2></div><div class="mac" style="grid-template-columns:repeat(3,1fr);margin-bottom:20px"><div><b>${s.length}</b><span>Entrenamientos</span></div><div><b>${durac(s.reduce((a,x)=>a+x.dur,0))}</b><span>Tiempo</span></div><div><b>${nf(s.reduce((a,x)=>a+volumen(x.ejs),0))} kg</b><span>Volumen</span></div></div>${l.map(x=>`<button class="tarj" style="width:100%" data-a="ver-ses" data-id="${x.id}"><h3>${esc(x.n)}</h3><span class="sub">${fecha(x.ini)} · ${durac(x.dur)} · ${nf(volumen(x.ejs))} kg · ${nser(x.ejs)} series</span><span class="sub">${nombres(x.ejs)}</span></button>`).join('')}`:'<div class="vacio">Cuando termines un entrenamiento, vas a ver acá el tiempo, los pesos y las repeticiones.<button class="bt" data-a="ir" data-v="rutinas">Ir a rutinas</button></div>'}
const pSes=c=>{const s=D[c.id];return cabeza(fecha(s.ini),`<button class="ico" data-a="op-ses" data-id="${s.id}" aria-label="Opciones">${ic(IC.pts)}</button>`)+`<div class="bloque" style="margin-top:16px"><h1>${esc(s.n)}</h1></div><div class="res"><div><b>${durac(s.dur)}</b><span>Duración</span></div><div><b>${nf(volumen(s.ejs))} kg</b><span>Volumen</span></div><div><b>${nser(s.ejs)}</b><span>Series</span></div></div>${s.ejs.map(x=>`<div class="bloque"><h2>${esc(ejer(x.e).n)}</h2><ul class="ings">${x.sets.map((y,j)=>`<li><span>Serie ${j+1}</span><span>${textoSerie(y,ejer(x.e).t)}</span></li>`).join('')}</ul></div>`).join('')}`};
const pCrear=()=>`<h2>Crear ejercicio</h2><div class="cu"><label class="sub" for="c-n">Nombre</label><input class="campo" id="c-n" maxlength="60" style="background:var(--card2)"><label class="sub" for="c-m">Músculo</label><select id="c-m" style="background:var(--card2)">${Object.entries(MUS).map(([k,m])=>`<option value="${k}">${m[0]}</option>`).join('')}</select><label class="sub" for="c-e">Equipamiento</label><select id="c-e" style="background:var(--card2)">${equipos().map(q=>`<option>${q}</option>`).join('')}</select><label class="sub" for="c-t">Qué se registra</label><select id="c-t" style="background:var(--card2)"><option value="p">Peso y repeticiones</option><option value="r">Repeticiones, con peso opcional</option><option value="t">Tiempo en segundos</option><option value="c">Minutos y kilómetros</option></select></div><div class="pie dos"><button class="bt" data-a="cerrar">Cancelar</button><button class="bt pri" data-a="guardar-ej">Crear</button></div>`;

/* ---------- acciones ---------- */
const docu=()=>{const c=capas.findLast(c=>c.ses||c.rut);return c?.ses?activa():c?.rut?D[c.id]:null};
const enSerie=el=>{const o=docu(),i=+el.closest('.eje').dataset.i,j=el.closest('.serie')?.dataset.j;return{o,x:o.ejs[i],i,j:+j,s:j!=null?o.ejs[i].sets[+j]:null}};
const crearRut=(n,ejs)=>{const r={id:nuevoId('r'),k:'rut',n,ejs,c:Date.now()};guardar(r,1);return r};
const editar=id=>abrir(pRutina,{rut:1,id,alCerrar:()=>{const r=D[id];if(r&&!r.del){if(!r.ejs.length&&!r.n.trim())borrar(id);else if(!r.n.trim()){r.n='Rutina sin nombre';guardar(r)}}}});
const mover=(o,i,d)=>{const [x]=o.ejs.splice(i,1);o.ejs.splice(i+d,0,x);guardar(o)};
const A={
 ir:e=>{const n=e.dataset.v;if(location.hash.slice(1)===n||(!location.hash&&n===v))return scrollTo(0,0);const a=v;location.hash=n;v=n;cambiar(a,1)},
 cerrar:()=>cerrar(),opcion:e=>{const f=capas.at(-1).ops[+e.dataset.i][1];cerrar();f()},
 tipo:e=>{F.t=e.dataset.t;document.querySelectorAll('.chip').forEach(b=>b.setAttribute('aria-pressed',b===e));$('#l-comidas').innerHTML=lComidas();animar($('#l-comidas'),[{opacity:0,transform:'translateY(14px)'},{opacity:1,transform:'none'}],220)},
 comida:e=>abrir(pComida,{c:COMIDAS.find(c=>c.id===e.dataset.id),per:0}),
 per:e=>{const c=capas.at(-1);c.per=Math.min(48,Math.max(1,c.per+ +e.dataset.d));repintar()},
 fav:e=>{const m=meta(),i=e.dataset.id;m.favs=m.favs.includes(i)?m.favs.filter(x=>x!==i):[...m.favs,i];guardar(m,1);repintar()},
 ejercicio:e=>abrir(pEjercicio,{id:e.dataset.id}),'ver-ej':e=>abrir(pEjercicio,{id:e.dataset.id,solo:1}),
 'mas-ej':e=>{const x=ctx();x.max+=60;e.closest('[data-lista]').innerHTML=lEj(x)},
 filtro:()=>abrir(pFiltro,{hoja:1,mus:[...ctx().mus]}),
 musculo:e=>{const c=capas.at(-1),m=e.dataset.m;c.mus=c.mus.includes(m)?c.mus.filter(x=>x!==m):[...c.mus,m];e.setAttribute('aria-pressed',c.mus.includes(m));c.el.querySelector('[data-a=aplicar]').textContent=`Mostrar ${filtrar(ctx(),c.mus).length} resultados`},
 limpiar:()=>{const x=ctx();x.mus=[];x.max=40;cerrar()},aplicar:()=>{const x=ctx();x.mus=capas.at(-1).mus;x.max=40;cerrar()},
 marcar:e=>{const x=ctx(),i=e.dataset.id;x.sel=x.sel.includes(i)?x.sel.filter(y=>y!==i):[...x.sel,i];repintar()},
 agregar:e=>{const id=e.dataset.id,l=lista('rut').sort((a,b)=>(a.c||0)-(b.c||0));opciones('Agregar a rutina',[...(activa()?[['Entrenamiento en curso',()=>{const a=activa();a.ejs.push(nuevoEj(id));guardar(a);aviso('Agregado al entrenamiento')}]]:[]),...l.map(r=>[r.n,()=>{if(r.ejs.some(x=>x.e===id))return aviso('Ya estaba en '+r.n);r.ejs.push(nuevoEj(id));guardar(r,1);aviso('Agregado a '+r.n)}]),['Nueva rutina',()=>{cerrar(capas.length);editar(crearRut('',[nuevoEj(id)]).id)},'pri']])},
 'crear-ej':()=>abrir(pCrear,{hoja:1}),
 'guardar-ej':()=>{const n=$('#c-n').value.trim();if(!n){aviso('Poné un nombre');return $('#c-n').focus()}const e={id:nuevoId('e'),k:'ej',n,m:$('#c-m').value,s:[],t:$('#c-t').value,e:$('#c-e').value,d:''};guardar(e,1);const x=ctx();if(x.sel)x.sel=[...x.sel,e.id];cerrar();aviso('Ejercicio creado')},
 'borrar-ej':e=>{const id=e.dataset.id;opciones('Ejercicio propio',[['Borrar ejercicio',()=>{for(const r of lista('rut'))if(r.ejs.some(x=>x.e===id)){r.ejs=r.ejs.filter(x=>x.e!==id);guardar(r)}borrar(id);cerrar()},'rojo']],'También se quita de tus rutinas.')},
 'nueva-rutina':()=>{editar(crearRut('',[]).id);$('#n-rut').focus()},
 editar:e=>editar(e.dataset.id),copiar:e=>{const [n,l]=[...PROPIAS,...EJEMPLOS].find(x=>x[0]===e.dataset.n);crearRut(n,l.map(x=>x.e?JSON.parse(JSON.stringify(x)):nuevoEj(x)));vista();aviso('Rutina copiada')},
 'op-rutina':e=>{const r=D[e.dataset.id];opciones(r.n,[['Editar',()=>editar(r.id)],['Duplicar',()=>{crearRut(r.n+' (copia)',JSON.parse(JSON.stringify(r.ejs)));vista()}],['Borrar rutina',()=>{borrar(r.id);vista();aviso('Rutina borrada')},'rojo']],'Si la borrás, los entrenamientos del historial no se pierden.')},
 empezar:e=>{const r=D[e.dataset.id];empezar(r.n.trim()||'Rutina sin nombre',r.ejs,r.id)},vacio:()=>empezar('Entrenamiento libre',[]),volver:()=>verSesion(),
 elegir:()=>abrir(pElegir,{x:{q:'',mus:[],eq:'',max:40,sel:[]}}),
 sumar:()=>{const s=capas.at(-1).x.sel,o=docu();o.ejs.push(...s.map(nuevoEj));guardar(o,1);cerrar()},
 'mas-serie':e=>{const{o,x}=enSerie(e),{ok,...u}=x.sets.at(-1)||serieNueva(ejer(x.e).t);x.sets.push(u);guardar(o);repintar()},
 'quitar-serie':e=>{const{o,x,j}=enSerie(e);x.sets.splice(j,1);guardar(o);repintar()},'quitar-ultima':e=>{const{o,x}=enSerie(e);x.sets.pop();guardar(o);repintar()},
 'op-ej':e=>{const o=docu(),i=+e.dataset.i;opciones(ejer(o.ejs[i].e).n,[...(i?[['Subir',()=>{mover(o,i,-1);repintar()}]]:[]),...(i<o.ejs.length-1?[['Bajar',()=>{mover(o,i,1);repintar()}]]:[]),['Quitar ejercicio',()=>{o.ejs.splice(i,1);guardar(o);repintar()},'rojo']])},
 'ver-series':e=>{const{o,x}=enSerie(e);x.ver=x.ver?0:1;guardar(o);repintar()},
 tic:e=>{const{o,i,j}=enSerie(e);tildar(o,i,j)},
 descansar:()=>descansar(activa().dd||90),'desc-fin':()=>{const a=activa();a.rest=null;guardar(a);pintaDesc()},
 'desc-mas':e=>{const a=activa();if(!a.rest)return;a.rest.fin+=e.dataset.d*1000;a.rest.tot=Math.max(a.rest.tot,(a.rest.fin-Date.now())/1000);if(a.rest.fin<=Date.now())a.rest=null;guardar(a);pintaDesc()},
 terminar:()=>{const a=activa();if(!hechas(a).length)return opciones('No marcaste ninguna serie',[['Descartar entrenamiento',()=>{borrar('activa');cerrar()},'rojo']],'Tocá la tilde de cada serie que hagas para que se guarde.');abrir(pFin,{dur:seg(a)})},
 descartar:()=>opciones('¿Descartar el entrenamiento?',[['Descartar',()=>{borrar('activa');cerrar()},'rojo']],'Se pierden las series de hoy.'),
 'guardar-ses':()=>{const a=activa(),h=hechas(a),n=$('#n-ses').value.trim()||a.n,limpia=h.map(x=>({e:x.e,sets:x.sets.map(({ok,...s})=>s)})),r=uno(a.rut);
   if(r&&$('#act-rut')?.checked){for(const x of r.ejs){const y=limpia.find(z=>z.e===x.e);if(y)x.sets=x.sets.map((s,j)=>y.sets[j]?{...y.sets[j]}:s).concat(y.sets.slice(x.sets.length).map(s=>({...s})))}guardar(r,1)}
   guardar({id:nuevoId('h'),k:'ses',n,ini:a.ini,dur:Math.round(capas.at(-1).dur),ejs:limpia},1);borrar('activa');CAL.mes=null;CAL.dia=clave(a.ini);location.hash='calendario';v='calendario';cerrar(capas.length);scrollTo(0,0);animar($(`.dia[data-k="${CAL.dia}"]`),[{transform:'scale(.4)',opacity:0},{transform:'scale(1.2)',opacity:1,offset:.6},{transform:'none'}],420,{delay:200,fill:'backwards'});aviso('Listo, quedó marcado en el calendario')},
 dia:e=>{CAL.dia=+e.dataset.k;vista();const c=$('.cal').nextElementSibling.nextElementSibling;for(let n=c;n&&!n.matches('.firma');n=n.nextElementSibling)animar(n,[{opacity:0,transform:'translateY(10px)'},{opacity:1,transform:'none'}],200)},mes:e=>{const h=new Date(),m=CAL.mes||new Date(h.getFullYear(),h.getMonth(),1);CAL.mes=new Date(m.getFullYear(),m.getMonth()+ +e.dataset.d,1);vista();animar($('.cal'),[{opacity:0,transform:`translateX(${e.dataset.d*44}px)`},{opacity:1,transform:'none'}],240)},
 'pedir-avisos':()=>abrir(pAvisos,{hoja:1}),
 'activar-avisos':async()=>{const p=await Notification.requestPermission();cerrar();aviso(p==='granted'?'Notificaciones activadas':'No se activaron las notificaciones');if(p==='granted')notificar().catch(()=>{})},
 'ver-ses':e=>abrir(pSes,{id:e.dataset.id}),'op-ses':e=>{const id=e.dataset.id;opciones('Entrenamiento',[['Guardar como rutina',()=>{const s=D[id];crearRut(s.n,s.ejs.map(x=>({e:x.e,desc:90,sets:x.sets.map(y=>({...y}))})));aviso('Rutina creada')}],['Borrar del historial',()=>{borrar(id);cerrar()},'rojo']])}
};
document.addEventListener('click',e=>{const h=capas.at(-1);if(h?.hoja&&e.target===h.el)return cerrar();const b=e.target.closest('[data-a]');if(b)A[b.dataset.a]?.(b)});
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&capas.length)cerrar()});
document.addEventListener('input',e=>{const t=e.target;
  if(t.id==='q-comida'){F.q=t.value;$('#l-comidas').innerHTML=lComidas()}
  else if('q'in t.dataset){const x=ctx();x.q=t.value;x.max=40;t.closest('[data-busca]').querySelector('[data-lista]').innerHTML=lEj(x)}
  else if('nombre'in t.dataset){const r=docu();r.n=t.value;guardar(r)}
  else if('nota'in t.dataset){const{o,x}=enSerie(t);x.nota=t.value;guardar(o)}
  else if(t.dataset.c){const{o,s}=enSerie(t),n=parseFloat(t.value.replace(',','.'));if(n>=0)s[t.dataset.c]=n;else delete s[t.dataset.c];guardar(o);const a=activa();if($('#resumen')&&a)$('#resumen').innerHTML=resumen(a)}});
document.addEventListener('change',e=>{const t=e.target;
  if(t.id==='orden'){F.orden=t.value;$('#l-comidas').innerHTML=lComidas()}
  else if('eq'in t.dataset){const x=ctx();x.eq=t.value;x.max=40;t.closest('[data-busca]').querySelector('[data-lista]').innerHTML=lEj(x)}
  else if(t.dataset.desc!=null){const o=docu();o.ejs[+t.dataset.desc].desc=+t.value;guardar(o)}
  else if(t.id==='dd'){const a=activa();a.dd=+t.value;guardar(a);pintaDesc()}});
document.addEventListener('focusin',e=>e.target.classList.contains('num')&&e.target.select());
addEventListener('hashchange',()=>{const a=v;leer();if(a!==v&&!capas.length)cambiar(a)});
const inicio=location.hash.slice(1);leer();if(activa()&&['entrenar','hecha','saltar'].includes(inicio)){v='rutinas';history.replaceState(null,'','#rutinas');vista();verSesion();deAviso(inicio)}else vista();
if(activa())notificar().catch(()=>{});
if(permiso()==='default'&&!capas.length)abrir(pAvisos,{hoja:1});
conectar().then(()=>{if(!capas.length&&v==='rutinas')vista()});
