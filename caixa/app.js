{
const $=s=>document.querySelector(s);
const esc=v=>String(v??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const R=v=>"R$ "+(Math.round(v*100)/100).toLocaleString("pt-BR",{minimumFractionDigits:2,maximumFractionDigits:2});
const pad=n=>String(n).padStart(2,"0");
const ymd=d=>d.getFullYear()+"-"+pad(d.getMonth()+1)+"-"+pad(d.getDate());
const hoje=()=>ymd(new Date());
const hora=t=>{const d=new Date(t);return pad(d.getHours())+":"+pad(d.getMinutes())};
const num=s=>{const v=parseFloat(String(s).replace(/\./g,"").replace(",","."));return isFinite(v)?v:0};
const uid=()=>Date.now().toString(36)+Math.random().toString(36).slice(2,7);
const norm=s=>String(s).normalize("NFD").replace(/\p{M}/gu,"").toLowerCase().replace(/[^a-z0-9]+/g," ").trim();
let toastT,toastFn=null;function toast(t,acao,fn){const e=$("#toast");e.innerHTML="";const s=document.createElement("span");s.textContent=t;e.appendChild(s);toastFn=fn||null;
  if(acao){const b=document.createElement("button");b.textContent=acao;b.className="tb";e.appendChild(b)}e.classList.toggle("acao",!!acao);e.classList.add("on");clearTimeout(toastT);toastT=setTimeout(()=>{e.classList.remove("on");toastFn=null},acao?4500:1800)}
document.getElementById("toast").addEventListener("click",e=>{if(e.target.closest(".tb")&&toastFn){const f=toastFn;toastFn=null;f();$("#toast").classList.remove("on")}});

/* ---------- cardápio: lido dos arquivos do cardápio digital (data/menu.js, data/config.js) e do site dos gelados (data/gelados.js) ---------- */
const OPC=Object.assign({},OPCOES);
const pausadas=new Set(CONFIG.categoriasPausadas||[]);
const NATAL=!!(CONFIG.natal&&CONFIG.natal.ativo);
CATEGORIAS.forEach(c=>{if(c.natal&&!NATAL)pausadas.add(c.id);if(c.sazonal&&!(CONFIG.temporada&&CONFIG.temporada.ativa&&c.sazonal===CONFIG.temporada.id))pausadas.add(c.id)});
const itPaus=new Set(CONFIG.itensPausados||[]);
const VIVO=MENU.filter(i=>!pausadas.has(i.categoria)&&!itPaus.has(i.id));
const NO_SITE=!(window.claude&&window.claude.use)&&/github\.io$/.test(location.hostname);
const TEMFOTO=new Set(typeof FOTOS!=="undefined"?FOTOS:[]);
const PREF={"chocolate-quente":"Chocolate quente "};
const CATS=[],ITENS=[];
CATEGORIAS.filter(c=>!pausadas.has(c.id)).forEach(c=>CATS.push({id:c.id,n:c.nome,s:c.grupo==="comidas"?"comidas":"quentes",natal:!!c.natal}));
VIVO.forEach(i=>{if(i.pedido===false||!i.tamanhos.length)return;
  ITENS.push({id:i.id,s:CATS.find(c=>c.id===i.categoria)?.s||"quentes",c:i.categoria,n:i.nome,
   f:i.nomeCompleto||(PREF[i.categoria]?PREF[i.categoria]+i.nome.toLowerCase():i.nome),
   tm:i.tamanhos.map(t=>({r:t.rotulo,ml:t.ml,p:t.preco})),og:(i.opcoes||[]).filter(g=>OPC[g]),
   im:TEMFOTO.has(i.id)?"img/"+i.id+".webp":(NO_SITE?"../assets/fotos/"+i.id+".jpg":""),sl:i.selo||"",d:i.descricaoCurta||""})});
{const G=window.TOSTES||{};const nm=n=>Array.isArray(n)?n.map(p=>p.t||"").join(" ").replace(/\s+/g," ").trim():String(n||"");
 (G.categorias||[]).forEach(c=>CATS.push({id:"g-"+c.id,n:c.nome,s:"gelados"}));
 (G.bebidas||[]).forEach(b=>{const n=nm(b.nome);const og=[];
  if(b.opcoes&&b.opcoes.valores){const g="g-op-"+b.id;OPC[g]={titulo:b.opcoes.nome||"Opção",tipo:"unica",obrigatoria:true,itens:b.opcoes.valores.map((v,k)=>({id:"v"+k,nome:v,valor:0,padrao:k===0}))};og.push(g)}
  if(["lattes","matchas","chai"].includes(b.categoria)&&OPC.leite)og.push("leite");
  if(b.categoria!=="coffees"&&OPC.extras)og.push("extras");
  const fx=(b.foto||"").split("/").pop().replace(/\.(webp|png)$/,"");
  ITENS.push({id:"g-"+b.id,s:"gelados",c:"g-"+b.categoria,n,f:/gelad|iced/i.test(n)?n:n+" gelado",tm:[{r:"Único",p:b.preco}],og,
   im:fx&&TEMFOTO.has("g-"+fx)?"img/g-"+fx+".webp":"",gl:1,sl:b.destaque?"favorito":""})})}
const TORTA={id:"torta",s:"comidas",c:"tortas",n:"Fatia de torta do dia",f:"Fatia de torta do dia",tm:[{r:"Único",p:0}],og:[],im:TEMFOTO.has("tortas-torta-do-dia")?"img/tortas-torta-do-dia.webp":""};
ITENS.push(TORTA);if(!CATS.find(c=>c.id==="tortas"))CATS.push({id:"tortas",n:"Torta do dia",s:"comidas"});
const BYID=Object.fromEntries(ITENS.map(i=>[i.id,i]));
const SUBT={natal:"Só em dezembro","espressos":"Café especial, extraído na hora","coados":"Confira o grão do dia","croissants-salgados":"Feitos todos os dias","croissants-doces":"Feitos todos os dias","g-lattes":"Com leite","g-coffees":"Sem leite"};
const SECS=[["quentes","Quentes"],["gelados","Gelados"],["comidas","Comidas"],["combos",NATAL?"Combos":"Combos de hoje"]];
const FORMAS=["Pix","Crédito","Débito","Voucher","Dinheiro"];
const DESTS=["Balcão","To go","Mesa 1","Mesa 2","Mesa 3","Mesa 4","Mesa 5","Mesa 6","WhatsApp"];
const phDe=i=>i&&(i.s==="comidas"?"ph-cro":i.s==="gelados"?"ph-cop":"ph-xic")||"ph-xic";
const foto=(i)=>i&&i.im?`<img src="${esc(i.im)}" alt="" loading="lazy" decoding="async"${i.gl?' class="gl"':""}>`:`<svg aria-hidden="true"><use href="#${phDe(i)}"/></svg>`;
document.addEventListener("error",e=>{const im=e.target;if(im.tagName!=="IMG"||im.dataset.f)return;im.dataset.f=1;
  const sv=document.createElementNS("http://www.w3.org/2000/svg","svg");const u=document.createElementNS("http://www.w3.org/2000/svg","use");u.setAttribute("href","#ph-xic");sv.appendChild(u);im.replaceWith(sv)},true);
/* regras das opções, iguais às do cardápio digital */
const minimo=g=>g.tipo==="multipla"?(g.min!=null?g.min:g.obrigatoria?1:0):g.obrigatoria?1:0;
const maximo=g=>g.tipo==="multipla"?(g.max!=null?g.max:99):1;
const padroes=it=>{const s={};it.og.forEach(g=>{const G=OPC[g];s[g]=G.tipo==="unica"?G.itens.filter(o=>o.padrao).map(o=>o.id):[]});return s};
const falta=(it,sel)=>it.og.filter(g=>(sel[g]||[]).length<minimo(OPC[g]));
const tamRec=it=>{const k=it.tm.findIndex(t=>t.r===CONFIG.tamanhoRecomendado);return k>=0?k:0};
const r2=v=>Math.round((v+Number.EPSILON)*100)/100;
const precoUnit=(it,t,sel)=>{let v=it.tm[t].p;it.og.forEach(g=>(sel[g]||[]).forEach(id=>{const o=OPC[g].itens.find(x=>x.id===id);if(o)v+=o.valor}));return r2(v)};
const nomeTam=(it,t)=>it.tm.length>1?`${it.f} (${it.tm[t].r})`:it.f;

/* ---------- armazenamento: banco do Claude quando aberto lá; no app instalado, o próprio tablet ---------- */
let db=null,modo="?",pedidos={},cfg={esg:[],torta:0,sabor:""},unsub=null,diaSub=null;
const LK="tostes-pdv-";
const lsGet=k=>{try{return JSON.parse(localStorage.getItem(LK+k)||"null")}catch(e){return null}};
const lsSet=(k,v)=>{try{localStorage.setItem(LK+k,JSON.stringify(v))}catch(e){toast("Memória do tablet cheia — faça um backup")}};
let pronto;const dbReady=new Promise(r=>pronto=r);
function status(ok,t){$("#st").classList.toggle("ok",ok);$("#stTxt").textContent=t}
function usarLocal(){modo="local";status(true,"salvo no tablet");$("#boxBk").hidden=false;
  const c=lsGet("cfg");if(c)cfg=Object.assign(cfg,c);carregarDia();pronto();repintar();
  try{navigator.storage&&navigator.storage.persist&&navigator.storage.persist()}catch(e){}}
function iniciar(){if(!(window.claude&&window.claude.use)){usarLocal();return}
{const tm=setTimeout(()=>{if(modo==="?")usarLocal()},10000);
 (async()=>{try{const d=await window.claude.use("db");if(modo!=="?")return;clearTimeout(tm);if(!d){usarLocal();return}
  db=d;modo="db";status(true,"salvo na nuvem");$("#boxBk").hidden=true;
  db.doc("config/loja").onSnapshot(s=>{if(s.exists){cfg=Object.assign({esg:[],torta:0,sabor:""},s.data());pintarAjustes();repintar()}},()=>{});
  carregarDia();pronto()}catch(e){if(modo==="?"){clearTimeout(tm);usarLocal()}}})()}}
function carregarDia(){const d=hoje();diaSub=d;
  if(modo==="db"){unsub&&unsub();unsub=db.collection("pedidos").where("dia","==",d).onSnapshot(s=>{const m={};s.docs.forEach(x=>{const v=x.data();m[v.id]=v});pedidos=m;status(true,"salvo na nuvem");render()},()=>status(false,"sem conexão"))}
  else pedidos=lsGet("dia-"+d)||{}}
async function salvar(p){pedidos[p.id]=p;render();await dbReady;
  if(modo==="db"){try{await db.doc("pedidos/"+p.id).set(JSON.parse(JSON.stringify(p)))}catch(e){status(false,"não salvou");toast("Não consegui salvar o pedido #"+p.num)}}
  else{const all=lsGet("dia-"+p.dia)||{};all[p.id]=p;lsSet("dia-"+p.dia,all);const dias=lsGet("dias")||[];if(!dias.includes(p.dia)){dias.push(p.dia);lsSet("dias",dias)}}}
async function salvarCfg(){render();await dbReady;if(modo==="db"){try{await db.doc("config/loja").set(JSON.parse(JSON.stringify(cfg)))}catch(e){}}else lsSet("cfg",cfg)}
async function pedidosDoDia(d){if(d===diaSub)return Object.values(pedidos);await dbReady;
  if(modo==="db"){const s=await db.collection("pedidos").where("dia","==",d).get();return s.docs.map(x=>x.data())}
  return Object.values(lsGet("dia-"+d)||{})}
setInterval(()=>{if(diaSub&&diaSub!==hoje()){carregarDia();COMBOS=combosHoje();render.feito=0;render()}},60000);

/* ---------- combos do dia: o mesmo sorteio do cardápio digital (js/promo.js) ---------- */
function _xmur3(str){let h=1779033703^str.length;for(let i=0;i<str.length;i++){h=Math.imul(h^str.charCodeAt(i),3432918353);h=(h<<13)|(h>>>19)}
  return function(){h=Math.imul(h^(h>>>16),2246822507);h=Math.imul(h^(h>>>13),3266489909);return(h^=h>>>16)>>>0}}
function _mulberry32(a){return function(){a|=0;a=(a+0x6d2b79f5)|0;let t=Math.imul(a^(a>>>15),1|a);t=(t+Math.imul(t^(t>>>7),61|t))^t;return((t^(t>>>14))>>>0)/4294967296}}
function _emb(l,rnd){const a=l.slice();for(let i=a.length-1;i>0;i--){const j=Math.floor(rnd()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a}
function chaveSP(){const p={};new Intl.DateTimeFormat("en-CA",{timeZone:"America/Sao_Paulo",year:"numeric",month:"2-digit",day:"2-digit"}).formatToParts(new Date()).forEach(x=>p[x.type]=x.value);return p.year+"-"+p.month+"-"+p.day}
function combosHoje(){const cfgP=CONFIG.promocao||{};if(cfgP.ativa===false)return[];
  const ok=i=>{if(!i.promocaoElegivel||i.pedido===false||!i.tamanhos.length)return false;const it=BYID[i.id];return it&&!falta(it,padroes(it)).length};
  const b0=VIVO.filter(i=>i.grupo==="bebidas"&&ok(i)),c0=VIVO.filter(i=>i.grupo==="comidas"&&ok(i));
  const rnd=_mulberry32(_xmur3(chaveSP())());const b=_emb(b0,rnd),c=_emb(c0,rnd);const n=Math.min(cfgP.combos||2,b.length,c.length);const out=[];
  for(let k=0;k<n;k++){const ps=[b[k],c[k]].map(x=>{const it=BYID[x.id],t=tamRec(it),sel=padroes(it);return{it,t,preco:precoUnit(it,t,sel)}});
    const original=r2(ps[0].preco+ps[1].preco);out.push({ps,original,preco:r2(original*(1-(cfgP.desconto||0.1)))})}
  return out}
let COMBOS=combosHoje();

/* ---------- comandas: várias abertas ao mesmo tempo ---------- */
let sec="quentes",busca="",filtroP="ativos",view="caixa";
const nova=()=>({id:null,destino:"Balcão",cliente:"",itens:[],desc:null});
let rasc=lsGet("rascunhos")||[];            // comandas ainda não enviadas, guardadas neste aparelho
let atual=null,C=null;                       // atual: "r:<k>" (rascunho) ou "p:<id>" (pedido aberto)
const guardarRasc=()=>lsSet("rascunhos",rasc);
const snap=x=>JSON.stringify({d:x.destino,c:(x.cliente||"").trim(),i:x.itens,ds:x.desc||null});
function abrirRasc(k){atual="r:"+k;C=rasc.find(r=>r.k===k).C}
function novoRasc(){const vazio=rasc.find(r=>!r.C.itens.length&&!r.C.cliente);if(vazio){abrirRasc(vazio.k);return}
  const k=uid();rasc.push({k,C:nova()});guardarRasc();abrirRasc(k)}
function salvarAtual(){if(!atual)return;
  if(atual.startsWith("r:"))guardarRasc();
  else{const p=pedidos[atual.slice(2)];if(p&&p.status==="aberto"&&snap(C)!==snap(p)){const novos=C.itens.reduce((s,l)=>s+l.q,0)>p.itens.reduce((s,l)=>s+l.q,0);const n=montar("aberto");if(novos)n.preparo="fila";salvar(n)}}}
function trocar(key){salvarAtual();
  if(key==="nova")novoRasc();
  else if(key.startsWith("r:")&&rasc.find(r=>"r:"+r.k===key))abrirRasc(key.slice(2));
  else if(key.startsWith("p:")&&pedidos[key.slice(2)]){const p=pedidos[key.slice(2)];atual=key;C={id:p.id,destino:p.destino,cliente:p.cliente||"",itens:JSON.parse(JSON.stringify(p.itens)),desc:p.desc||null}}
  else novoRasc();
  pintarCmd();marcarQtd()}
function fecharAtual(){if(atual&&atual.startsWith("r:")){rasc=rasc.filter(r=>"r:"+r.k!==atual);guardarRasc()}atual=null;
  const prox=rasc.find(r=>r.C.itens.length);if(prox)abrirRasc(prox.k);else novoRasc();pintarCmd();marcarQtd()}
function abasLista(){const abs=Object.values(pedidos).filter(p=>p.status==="aberto").sort((a,b)=>a.num-b.num).map(p=>({key:"p:"+p.id,t:p.destino+(p.cliente?" · "+p.cliente.split(" ")[0]:""),v:atual==="p:"+p.id?totalDe(C):p.total,num:p.num}));
  const rs=rasc.filter(r=>r.C.itens.length||r.C.cliente).map(r=>({key:"r:"+r.k,t:r.C.destino+(r.C.cliente?" · "+r.C.cliente.split(" ")[0]:""),v:totalDe(r.C),novo:1}));
  return rs.concat(abs)}
novoRasc();

const precoLn=l=>l.cortesia?0:(l.p+(l.extras||[]).reduce((s,e)=>s+e.p,0))*l.q;
const subtotal=()=>C.itens.reduce((s,l)=>s+precoLn(l),0);
const descV=(sub,d)=>!d?0:Math.min(sub,d.tipo==="%"?sub*d.v/100:d.v);
const totalDe=p=>{const s=p.itens.reduce((a,l)=>a+precoLn(l),0);return Math.round((s-descV(s,p.desc))*100)/100};
const chave=l=>[l.id,l.nome,l.p,JSON.stringify(l.extras||[]),JSON.stringify(l.esc||{}),l.obs||"",!!l.cortesia].join("|");
function addLinha(l){l.q=l.q||1;const k=chave(l);const ex=C.itens.find(x=>chave(x)===k);if(ex)ex.q+=l.q;else C.itens.push(l);if(atual&&atual.startsWith("r:"))guardarRasc();pintarCmd();marcarQtd()}
/* uma linha da comanda a partir do item, tamanho e opções escolhidas */
function linhaDe(it,t,sel,extra){t=t??tamRec(it);sel=sel||padroes(it);const esc={},extras=[];
  it.og.forEach(g=>{const G=OPC[g];const ids=sel[g]||[];const ops=ids.map(id=>G.itens.find(o=>o.id===id)).filter(Boolean);
    const pad=G.tipo==="unica"&&ops.length===1&&ops[0].padrao;
    const gratis=ops.filter(o=>!o.valor).map(o=>o.nome);if(gratis.length&&!pad)esc[G.titulo.replace(/\s*\(.*\)/,"")]=gratis.join(", ");
    ops.filter(o=>o.valor).forEach(o=>extras.push({id:g+":"+o.id,n:o.nome,p:o.valor}))});
  return Object.assign({id:it.id,nome:nomeTam(it,t),p:it.tm[t].p,q:1,t,sel,esc,extras,obs:""},extra||{})}
function tocarItem(it,el){
  if(cfg.esg.includes(it.id)){toast("Esgotado hoje");return}
  if(el){el.classList.remove("pop");void el.offsetWidth;el.classList.add("pop")}
  if(it.id==="torta"){const nm="Fatia de torta"+(cfg.sabor?" ("+cfg.sabor+")":"");if(!(cfg.torta>0)){dlgAvulso(nm);return}addLinha({id:"torta",nome:nm,p:cfg.torta,q:1});return}
  if(it.tm.length>1||falta(it,padroes(it)).length)dlgItem(it);else addLinha(linhaDe(it))}
const qtdNaComanda=id=>C.itens.filter(l=>l.id===id).reduce((s,l)=>s+l.q,0);

/* ---------- cardápio ---------- */
function card(i){const e=cfg.esg.includes(i.id),q=qtdNaComanda(i.id),tor=i.id==="torta";
  const nome=tor&&cfg.sabor?"Torta: "+cfg.sabor:i.n,t=tamRec(i);
  const meta=i.tm.length>1?i.tm.map(x=>x.r).join(" · "):(i.tm[0].ml?i.tm[0].ml+" ml":"");
  return `<button class="card${e?" esg":""}${i.c==="natal"?" natal":""}" data-id="${esc(i.id)}"><div class="ft${i.gl?" gl":""}">${foto(i)}</div>
  ${e?'<span class="sl">Esgotado</span>':i.sl==="natal"?'<span class="sl">Só em dezembro</span>':i.sl==="favorito"?'<span class="sl">Favorito</span>':""}
  <span class="qt n" ${q?"":"hidden"}>${q}</span>
  <div class="tx"><b>${esc(nome)}</b><div class="mt"><span>${esc(meta)}</span><span class="n">${tor?(cfg.torta>0?R(cfg.torta):"definir"):(i.tm.length>1?"<small>"+esc(i.tm[t].r)+"</small> ":"")+R(i.tm[t].p)}</span></div></div></button>`}
function marcarQtd(){document.querySelectorAll("#lista .card[data-id]").forEach(b=>{const q=qtdNaComanda(b.dataset.id);const s=b.querySelector(".qt");if(s){s.hidden=!q;s.textContent=q}})}
let io=null;
function pintarCardapio(){
  $("#secs").innerHTML=SECS.map(([k,n])=>`<button role="tab" data-s="${k}" class="${!busca&&sec===k?"on":""}" aria-selected="${!busca&&sec===k}">${n}</button>`).join("");
  $("#limBusca").hidden=!busca;
  const L=$("#lista");io&&io.disconnect();
  if(busca){const q=norm(busca);const r=ITENS.filter(i=>norm(i.f+" "+i.n).includes(q));
    $("#cats").innerHTML=`<span class="chip on">${r.length} resultado${r.length===1?"":"s"} para “${esc(busca)}”</span>`;
    L.innerHTML=r.length?`<div class="cat"><div class="grid" style="margin-top:16px">${r.map(card).join("")}</div></div>`:`<p class="vazio">Nada encontrado. Tente outro nome.</p>`;return}
  if(sec==="combos"){const nat=ITENS.filter(i=>i.c==="natal");
    $("#cats").innerHTML=(nat.length?`<button class="chip" data-c="natal-x">Combo de Natal</button>`:"")+`<button class="chip" data-c="dia-x">Combos do dia · 10% off</button>`;
    L.innerHTML=(nat.length?`<div class="cat" id="c-natal-x"><h2>Combo de Natal <small>só em dezembro</small></h2><p class="sub">${esc(nat[0].d||"")}</p><div class="grid">${nat.map(card).join("")}</div></div>`:"")+
     `<div class="cat" id="c-dia-x"><h2>Combos do dia</h2><p class="sub">Os mesmos que o cardápio digital está mostrando hoje, com 10% de desconto.</p><div class="grid">${COMBOS.map((c,k)=>
      `<button class="card combo" data-combo="${k}"><div class="ft">${foto(c.ps[1].it)}</div><div class="tx"><span class="mt" style="padding:0;margin:0"><span>Combo ${k+1}</span></span><b>${esc(nomeTam(c.ps[0].it,c.ps[0].t))}</b><b>+ ${esc(nomeTam(c.ps[1].it,c.ps[1].t))}</b><div class="mt"><span></span><span class="n"><s>${R(c.original)}</s>${R(c.preco)}</span></div></div></button>`).join("")||'<p class="nota">Sem combos hoje.</p>'}</div></div>`;
    ligarObs(L);return}
  const cats=CATS.filter(c=>c.s===sec&&ITENS.some(i=>i.c===c.id));
  const cont=lsGet("contagem")||{};const top=ITENS.filter(i=>i.s===sec&&cont[i.id]&&!cfg.esg.includes(i.id)).sort((a,b)=>cont[b.id]-cont[a.id]).slice(0,6);
  $("#cats").innerHTML=(top.length>=3?`<button class="chip" data-c="rapidos">★ Mais pedidos</button>`:"")+cats.map((c,k)=>`<button class="chip${k?"":" on"}${c.natal?" natal":""}" data-c="${c.id}">${c.natal?"✦ ":""}${esc(c.n)}</button>`).join("");
  L.innerHTML=(top.length>=3?`<div class="cat" id="c-rapidos"><h2>Mais pedidos</h2><div class="rap">${top.map(i=>`<button class="rp" data-id="${esc(i.id)}"><span class="th${i.gl?" gl":""}">${foto(i)}</span><b>${esc(i.n)}</b><span class="n">${R(i.tm[tamRec(i)].p)}</span></button>`).join("")}</div></div>`:"")+cats.map(c=>{const its=ITENS.filter(i=>i.c===c.id);
    return `<div class="cat${c.natal?" natalc":""}" id="c-${c.id}"><h2>${esc(c.n)} <small>${its.length} ${its.length===1?"item":"itens"}</small></h2>${SUBT[c.id]?`<p class="sub">${SUBT[c.id]}</p>`:""}<div class="grid">${its.map(card).join("")}</div></div>`}).join("");
  ligarObs(L)}
function ligarObs(L){L.scrollTop=0;
  io=new IntersectionObserver(es=>{for(const e of es)if(e.isIntersecting){const id=e.target.id.slice(2);
    document.querySelectorAll("#cats .chip").forEach(b=>{const on=b.dataset.c===id;b.classList.toggle("on",on);if(on)b.scrollIntoView({block:"nearest",inline:"nearest"})})}},{root:L,rootMargin:"0px 0px -70% 0px"});
  L.querySelectorAll(".cat[id]").forEach(x=>io.observe(x))}

/* ---------- comanda (painel) ---------- */
function detalhe(l){return[...(l.esc?Object.values(l.esc):[]),...(l.extras||[]).map(e=>"+ "+e.n),l.obs,l.cortesia?"Cortesia fidelidade":""].filter(Boolean).join(" · ")}
function pintarAbas(){const ab=abasLista();const vazia=!ab.some(a=>a.key===atual);
  $("#abas").innerHTML=ab.map(a=>`<button class="aba${a.key===atual?" on":""}" data-k="${a.key}"><b>${a.novo?"":"#"+a.num+" "}${esc(a.t)}</b><span class="n">${a.novo?"não enviada · ":""}${R(a.v)}</span></button>`).join("")+`<button class="aba nova${vazia?" on":""}" data-k="nova" aria-label="Nova comanda"><svg class="i"><use href="#i-mais"/></svg>Nova</button>`;
  const on=$("#abas .aba.on");if(on)on.scrollIntoView({block:"nearest",inline:"nearest"});return ab}
function pintarCmd(){
  const ab=pintarAbas();
  const ped=C.id&&pedidos[C.id];
  $("#cmdTit").textContent=ped?"Pedido #"+ped.num:"Nova comanda";
  $("#cmdNum").textContent=ped?(ped.preparo==="fila"?"na fila":ped.preparo==="pronto"?"pronto":"entregue")+" · a cobrar":"";
  $("#dest").innerHTML=["Balcão","To go","WhatsApp"].map(d=>`<button class="chip${C.destino===d?" on":""}" data-d="${d}">${d}</button>`).join("")+`<span class="mesas"><span>Mesa</span>${[1,2,3,4,5,6].map(n=>`<button class="mz${C.destino==="Mesa "+n?" on":""}" data-d="Mesa ${n}" aria-label="Mesa ${n}">${n}</button>`).join("")}</span>`;
  if(document.activeElement!==$("#cliente"))$("#cliente").value=C.cliente;
  $("#linhas").innerHTML=C.itens.length?C.itens.map((l,k)=>{const it=BYID[l.id];const det=detalhe(l);
    return `<div class="ln"><div class="th">${it?foto(it):`<svg aria-hidden="true"><use href="#ph-xic"/></svg>`}</div>
    <button class="d" data-e="${k}"><b>${esc(l.nome)}</b>${det?`<small>${esc(det)}</small>`:""}<span class="pr n">${R(precoLn(l))}</span></button>
    <div class="q"><button data-m="${k}" aria-label="Menos um">−</button><span class="n">${l.q}</span><button data-p="${k}" aria-label="Mais um">+</button></div></div>`}).join("")
    :`<div class="cvazio"><svg viewBox="0 0 120 80" aria-hidden="true"><use href="#hat"/></svg>Toque nos itens do cardápio para montar a comanda.<br>Toque numa linha para tamanho, adicionais, observação ou fidelidade.</div>`;
  const s=subtotal(),d=descV(s,C.desc);$("#tSub").textContent=R(s);$("#rowDesc").hidden=!d;
  $("#tDescL").textContent=C.desc?"Desconto"+(C.desc.tipo==="%"?" "+String(C.desc.v).replace(".",",")+"%":""):"";$("#tDesc").textContent="− "+R(d);$("#tTot").textContent=R(s-d);
  const q=C.itens.reduce((a,l)=>a+l.q,0);$("#fabQ").textContent=ab.length>1?ab.length:q;$("#fabL").textContent=ab.length>1?"comandas":"Comanda";$("#fabT").textContent=R(s-d);
  $("#bEnviar").textContent=ped?"Salvar pedido":"Cobrar depois";
  $("#bLimparT").textContent=ped?"Cancelar":"Descartar";
  $("#bCobrar").disabled=$("#bEnviar").disabled=!q}
function gaveta(on){$("#cmd").classList.toggle("aberta",on);$("#veu").hidden=!on}

/* ---------- diálogos ---------- */
const dlg=$("#dlg"),dIn=$("#dlgIn");let dOk=null,dMudou=null,dClique=null;
function abrir(html,ok){dIn.innerHTML=html;dOk=ok;dMudou=null;dClique=null;dlg.classList.add("on");dIn.scrollTop=0}
function fechar(){dlg.classList.remove("on");dOk=null}
dlg.addEventListener("click",e=>{if(e.target===dlg){fechar();return}const b=e.target.closest("button");if(!b)return;if(dClique&&dClique(b))return;
  if(b.dataset.x)fechar();else if(b.dataset.ok&&dOk)dOk(b.dataset.ok);
  else if(b.dataset.g){const multi=b.dataset.multi;if(multi&&!b.classList.contains("on")&&b.dataset.max&&dIn.querySelectorAll(`[data-g="${b.dataset.g}"].on`).length>=+b.dataset.max){toast("No máximo "+b.dataset.max);return}if(!multi)dIn.querySelectorAll(`[data-g="${b.dataset.g}"]`).forEach(x=>x.classList.remove("on"));b.classList.toggle("on",multi?!b.classList.contains("on"):true);dMudou&&dMudou()}});
document.addEventListener("keydown",e=>{if(e.key==="Escape"){if(dlg.classList.contains("on"))fechar();else gaveta(false)}
  else if(e.key==="/"&&!/INPUT|TEXTAREA/.test(document.activeElement.tagName)&&!dlg.classList.contains("on")&&view==="caixa"){e.preventDefault();$("#busca").focus()}});
const cab=(t,it,sub)=>`<div class="dh">${it&&it.im?`<img src="${esc(it.im)}" alt=""${it.gl?' class="gl"':""}>`:""}<div><h2>${esc(t)}</h2>${sub?`<p class="nota" style="margin:2px 0 0">${sub}</p>`:""}</div></div>`;
const grupo=(t,id,ops,sel,multi,max)=>`<div><h4>${esc(t)}</h4><div class="opt">${ops.map(o=>`<button class="chip${sel.includes(o.v)?" on":""}" data-g="${id}" data-v="${esc(o.v)}"${multi?' data-multi="1"':""}${max?` data-max="${max}"`:""}>${esc(o.l)}</button>`).join("")}</div></div>`;
const rodape=b=>`<div class="row">${b}</div>`;
const lidos=id=>[...dIn.querySelectorAll(`[data-g="${id}"].on`)].map(b=>b.dataset.v);
function dlgItem(it,k){const l=k!=null?C.itens[k]:null;
  if(!it||!it.tm){/* item avulso, combo ou torta: só observação e fidelidade */
    abrir(cab(l.nome,null,R(l.p))+`<div class="db"><div><h4>Observação</h4><input id="dObs" value="${esc(l.obs||"")}"></div>${grupo("Fidelidade","fid",[{v:"1",l:"Resgate do cartão (cortesia)"}],l.cortesia?["1"]:[],1)}</div>`
     +rodape(`<button class="btn b-linha" data-ok="del">Remover</button><button class="btn b-linha" data-x="1">Cancelar</button><button class="btn b-verde" data-ok="ok">Salvar</button>`),
     a=>{fechar();if(a==="del"){removerLinha(k);return}Object.assign(l,{obs:$("#dObs").value.trim(),cortesia:lidos("fid").length>0});mudou()});return}
  const t0=l?(l.t??tamRec(it)):tamRec(it),sel0=l&&l.sel?l.sel:padroes(it);
  let h=cab(it.f,it,esc(it.d||""))+`<div class="db">`;
  if(it.tm.length>1)h+=grupo("Tamanho","tm",it.tm.map((x,j)=>({v:String(j),l:x.r+(x.ml?" · "+x.ml+" ml":"")+" · "+R(x.p)})),[String(t0)]);
  it.og.forEach(g=>{const G=OPC[g];const mx=maximo(G);h+=grupo(G.titulo+(minimo(G)&&G.tipo==="multipla"?"":""),"o-"+g,G.itens.map(o=>({v:o.id,l:o.nome+(o.valor?" + "+R(o.valor):"")})),sel0[g]||[],G.tipo==="multipla",G.tipo==="multipla"&&mx<99?mx:0)});
  h+=`<div><h4>Observação</h4><input id="dObs" value="${esc(l?.obs||"")}" placeholder="Ex.: bem quente, pouco gelo, para viagem"></div>`;
  h+=grupo("Fidelidade","fid",[{v:"1",l:"Resgate do cartão (cortesia)"}],l?.cortesia?["1"]:[],1)+`<p class="nota" id="dFalta"></p></div>`;
  h+=rodape(`${l?'<button class="btn b-linha" data-ok="del">Remover</button>':""}<button class="btn b-linha" data-x="1">Cancelar</button><button class="btn b-verde" data-ok="ok" id="dOkB"></button>`);
  abrir(h,a=>{if(a==="del"){fechar();removerLinha(k);return}
    const t=it.tm.length>1?+lidos("tm")[0]:0,sel={};it.og.forEach(g=>sel[g]=lidos("o-"+g));const f=falta(it,sel);
    if(f.length){$("#dFalta").textContent="Escolha: "+f.map(g=>OPC[g].titulo.replace(/\s*\(.*\)/,"")).join(", ");return}
    const n=linhaDe(it,t,sel,{obs:$("#dObs").value.trim(),cortesia:lidos("fid").length>0,q:l?l.q:1});
    if(l){C.itens[k]=n;mudou()}else addLinha(n);fechar()});
  const upd=()=>{const t=it.tm.length>1?+(lidos("tm")[0]??t0):0,sel={};it.og.forEach(g=>sel[g]=lidos("o-"+g));$("#dOkB").textContent=(l?"Salvar · ":"Adicionar · ")+R(precoUnit(it,t,sel));$("#dFalta").textContent=""};
  dMudou=upd;upd()}
function removerLinha(k){const l=C.itens.splice(k,1)[0];const alvo=C;mudou();toast(l.nome+" removido","Desfazer",()=>{alvo.itens.splice(Math.min(k,alvo.itens.length),0,l);if(alvo===C)mudou();else guardarRasc()})}
function mudou(){if(atual&&atual.startsWith("r:"))guardarRasc();pintarCmd();marcarQtd()}
function dlgAvulso(nome){abrir(cab("Item avulso")+`<div class="db"><div><h4>Descrição</h4><input id="aN" value="${esc(nome||"")}" placeholder="Ex.: pacote de café 250 g"></div>
  <div><h4>Preço (R$)</h4><input id="aP" inputmode="decimal" placeholder="0,00"></div></div>`+rodape(`<button class="btn b-linha" data-x="1">Cancelar</button><button class="btn b-verde" data-ok="ok">Adicionar</button>`),
  ()=>{const n=$("#aN").value.trim(),p=num($("#aP").value);if(!n){$("#aN").focus();return}if(!(p>0)){$("#aP").focus();return}addLinha({id:"avulso",nome:n,p,q:1});fechar()})}
function dlgDesc(){abrir(cab("Desconto")+`<div class="db">${grupo("Tipo","dt",[{v:"%",l:"Porcentagem"},{v:"R$",l:"Valor em R$"}],[C.desc?.tipo||"%"])}<input id="dV" inputmode="decimal" value="${C.desc?String(C.desc.v).replace(".",","):""}" placeholder="Ex.: 10"></div>`
  +rodape(`<button class="btn b-linha" data-ok="tirar">Sem desconto</button><button class="btn b-verde" data-ok="ok">Aplicar</button>`),a=>{
  if(a==="tirar")C.desc=null;else{const v=num($("#dV").value);C.desc=v>0?{tipo:lidos("dt")[0],v}:null}fechar();mudou()})}
function proxNum(){return Object.values(pedidos).reduce((m,p)=>Math.max(m,p.num||0),0)+1}
function montar(status){const old=C.id&&pedidos[C.id];const p=old?{...old}:{id:uid(),num:proxNum(),dia:hoje(),criado:Date.now(),preparo:"fila"};
  Object.assign(p,{destino:C.destino,cliente:C.cliente.trim(),itens:C.itens,desc:C.desc,status,total:totalDe(C),atualizado:Date.now()});return p}
function contar(p){const c=lsGet("contagem")||{};p.itens.forEach(l=>{if(BYID[l.id]&&l.id!=="torta")c[l.id]=(c[l.id]||0)+l.q});lsSet("contagem",c)}
function concluir(p,msg){if(p.status==="pago")contar(p);salvar(p);fecharAtual();gaveta(false);toast(msg)}
function dlgCobrar(){if(!C.itens.length)return;const tot=totalDe(C);let partes=[];
  const atalhos=[...new Set([tot,Math.ceil(tot/5)*5,Math.ceil(tot/10)*10,20,50,100].filter(v=>v>=tot))].slice(0,4);
  abrir(cab("Cobrar "+R(tot),null,esc(C.destino)+(C.cliente?" · "+esc(C.cliente):""))+`<div class="db">${grupo("Forma de pagamento","fp",FORMAS.map(v=>({v,l:v})),["Pix"])}
  <div id="dinh" hidden><h4>Valor recebido</h4><div class="opt" id="atal">${atalhos.map(v=>`<button class="chip" data-r="${v}">${v===tot?"Exato · ":""}${R(v)}</button>`).join("")}</div><input id="rec" inputmode="decimal" placeholder="Outro valor" style="margin-top:8px"><p class="troco n" id="troco"></p></div>
  <div id="divBox" hidden><h4>Pagamento dividido</h4><div id="partes"></div>
   <div class="pl"><input id="pv" inputmode="decimal" placeholder="Valor"><button class="btn b-verde" data-ok="parte">Lançar parte</button></div>
   <div class="opt" style="margin-top:8px">${[2,3,4].map(n=>`<button class="chip" data-pp="${n}">÷ ${n} pessoas · ${R(r2(tot/n))}</button>`).join("")}</div></div>
  <button class="lnk" id="bDiv" type="button">Dividir o pagamento</button>
  <p class="nota">Pix, cartão e voucher são passados na maquininha; aqui fica o registro.</p></div>`+rodape(`<button class="btn b-linha" data-x="1">Voltar</button><button class="btn b-vinho" data-ok="ok" id="bConf">Confirmar pagamento</button>`),a=>{
    const f=lidos("fp")[0];
    if(a==="parte"){const v=num($("#pv").value)||r2(tot-soma());if(v>0){partes.push({forma:f,valor:Math.min(v,r2(tot-soma()))});$("#pv").value="";upd()}return}
    const p=montar("pago");p.pago=Date.now();
    if(partes.length){if(soma()<tot-0.009){$("#pv").focus();return}p.pagamento={forma:"Dividido",partes};}
    else{p.pagamento={forma:f};if(f==="Dinheiro"){const r=num($("#rec").value);if(r&&r<tot){$("#rec").focus();return}if(r)Object.assign(p.pagamento,{recebido:r,troco:r2(r-tot)})}}
    fechar();concluir(p,"Pedido #"+p.num+" pago · "+(partes.length?"dividido":f))});
  const soma=()=>r2(partes.reduce((s,x)=>s+x.valor,0));
  const upd=()=>{const div=!$("#divBox").hidden,din=!div&&lidos("fp")[0]==="Dinheiro";$("#dinh").hidden=!din;const r=num($("#rec").value);
    $("#troco").textContent=din&&r?(r>=tot?"Troco: "+R(r-tot):"Faltam "+R(tot-r)):"";
    if(div){const falta=r2(tot-soma());$("#partes").innerHTML=partes.map((x,k)=>`<div class="pt"><span>${esc(x.forma)}</span><b class="n">${R(x.valor)}</b><button data-rm="${k}" aria-label="Tirar">×</button></div>`).join("")+`<p class="troco n" style="font-size:17px">${falta>0?"Falta "+R(falta):"Tudo certo ✓"}</p>`;
      $("#pv").placeholder=falta>0?R(falta):"—";$("#bConf").disabled=falta>0.009}};
  dMudou=upd;$("#rec").addEventListener("input",upd);
  dClique=b=>{
    if(b.dataset.r){$("#rec").value=String(b.dataset.r).replace(".",",");upd();return 1}
    if(b.dataset.pp){$("#pv").value=String(r2(tot/+b.dataset.pp)).replace(".",",");return 1}
    if(b.dataset.rm!=null){partes.splice(+b.dataset.rm,1);upd();return 1}
    if(b.id==="bDiv"){const on=$("#divBox").hidden;$("#divBox").hidden=!on;b.textContent=on?"Pagar de uma vez só":"Dividir o pagamento";if(!on){partes=[];$("#bConf").disabled=false}upd();return 1}};
  upd()}
const formaTxt=p=>p.pagamento?.partes?p.pagamento.partes.map(x=>x.forma+" "+R(x.valor)).join(" + "):(p.pagamento?.forma||"");
/* texto da comanda para mandar ao cliente */
function textoCliente(){const L=["Olá! Segue o seu pedido na TOSTES&CO ☕",""];C.itens.forEach(l=>{const d=detalhe(l);L.push(`• ${l.q}x ${l.nome}${d?" ("+d+")":""} — ${R(precoLn(l))}`)});
  const s=subtotal(),d=descV(s,C.desc);if(d)L.push("","Subtotal: "+R(s),"Desconto: − "+R(d));L.push("","*Total: "+R(s-d)+"*","","Pagamento: Pix, crédito, débito, voucher ou dinheiro.");return L.join("\n")}
async function copiarCliente(){if(!C.itens.length){toast("A comanda está vazia");return}const t=textoCliente();
  try{await navigator.clipboard.writeText(t);toast("Mensagem copiada — cole no WhatsApp")}catch(e){abrir(cab("Copie a mensagem")+`<div class="db"><textarea>${esc(t)}</textarea></div>`+rodape(`<button class="btn b-verde" data-x="1">Fechar</button>`))}}

/* ---------- colar pedido do WhatsApp (cardápio digital e cardápio gelado) ---------- */
function acharItem(nome){const n=norm(nome);
  return ITENS.find(i=>i.s==="gelados"&&norm(i.n)===n)||ITENS.find(i=>norm(i.f)===n)||ITENS.find(i=>norm(i.n)===n)||null}
function lerZap(txt){const r={itens:[],cliente:"",destino:"WhatsApp",obs:"",total:0,naoAchei:[]};
  for(const raw of txt.split(/\r?\n/)){const t=raw.trim().replace(/^\[[^\]]*\][^:]*:\s*/,"").replace(/\*/g,"").trim();if(!t)continue;let m;
    if(m=t.match(/^[•\-·]?\s*(\d+)\s*x\s+(.+?)\s+[—–-]\s+R\$\s*([\d.,]+)\s*$/i)){const q=+m[1];const partes=m[2].split(/\s+[—–]\s+/);let nome=partes[0].trim(),par="",it=null,resto="";
      const unit=r2(num(m[3])/q);
      if(!/^combo/i.test(nome))for(let k=partes.length;k>=1&&!it;k--){let cand=partes.slice(0,k).join(" — ").trim(),pp="";const po=cand.match(/^(.*?)\s*\(([^)]*)\)\s*$/);if(po){cand=po[1];pp=po[2]}
        const f=acharItem(cand);if(f){it=f;nome=cand;par=pp;resto=partes.slice(k).join(", ")}}
      if(it){let t=tamRec(it);const k=par?it.tm.findIndex(x=>norm(x.r)===norm(par)):-1;if(k>=0)t=k;
        const l=linhaDe(it,t);l.q=q;
        if(par&&k<0){const g=it.og.find(g=>OPC[g].itens.some(o=>norm(o.nome)===norm(par)));if(g){const sel=padroes(it);sel[g]=[OPC[g].itens.find(o=>norm(o.nome)===norm(par)).id];Object.assign(l,linhaDe(it,t,sel),{q})}else l.obs=par}
        if(resto)l.obs=[l.obs,resto].filter(Boolean).join(" · ");
        if(Math.abs(precoLn(l)-num(m[3]))>0.01){l.p=r2(unit-(l.extras||[]).reduce((s,e)=>s+e.p,0))}
        r.itens.push(l)}
      else{r.itens.push({id:"avulso",nome:m[2].trim(),p:unit,q,esc:{},extras:[],obs:""});if(!/^combo/i.test(nome))r.naoAchei.push(m[2].trim())}continue}
    if(m=t.match(/^nome:\s*(.+)$/i)){r.cliente=m[1].trim();continue}
    if(m=t.match(/^mesa\s*(\d)/i)||t.match(/mesa\s*(\d)\b/i)){r.destino="Mesa "+m[1];continue}
    if(/para viagem|to go/i.test(t)){r.destino="To go";continue}
    if(/retirar|balc[aã]o/i.test(t)&&!/pagamento/i.test(t)){r.destino="Balcão";continue}
    if(m=t.match(/^obs\.?:\s*(.+)$/i)){r.obs=m[1].trim();continue}
    if(m=t.match(/^total:\s*R\$\s*([\d.,]+)/i)){r.total=num(m[1]);continue}
    if(m=t.match(/^desconto:\s*[−-]\s*R\$\s*([\d.,]+)/i)){r.desc=num(m[1]);continue}}
  return r}
function dlgZap(){abrir(cab("Pedido do WhatsApp",null,"No WhatsApp, segure a mensagem do cliente › Copiar, e cole aqui.")+`<div class="db"><textarea id="zTxt" placeholder="*Pedido — TOSTES café*…"></textarea><p class="nota" id="zPrev"></p></div>`
  +rodape(`<button class="btn b-linha" data-x="1">Cancelar</button><button class="btn b-verde" data-ok="ok">Criar comanda</button>`),()=>{
    const r=lerZap($("#zTxt").value);if(!r.itens.length){$("#zPrev").textContent="Não encontrei itens nessa mensagem. Confira se copiou o pedido inteiro.";return}
    salvarAtual();const k=uid();rasc.push({k,C:nova()});abrirRasc(k);
    C.destino=r.destino;C.cliente=r.cliente+(r.obs?" — obs.: "+r.obs:"");if(r.desc)C.desc={tipo:"R$",v:r.desc};r.itens.forEach(l=>addLinha(l));
    const dif=r.total&&Math.abs(r.total-totalDe(C))>0.01;fechar();ir("caixa");gaveta(true);
    if(r.naoAchei.length||dif)abrir(cab("Confira a comanda")+`<div class="db">${r.naoAchei.length?`<p>Entraram como item avulso (não achei no cardápio): <b>${esc(r.naoAchei.join(", "))}</b>.</p>`:""}${dif?`<p>O total da mensagem era <b>${R(r.total)}</b> e a comanda deu <b>${R(totalDe(C))}</b>.</p>`:""}</div>`+rodape(`<button class="btn b-verde" data-x="1">Ok</button>`))});
  const z=$("#zTxt");z.focus();z.addEventListener("input",()=>{const r=lerZap(z.value);$("#zPrev").textContent=r.itens.length?`${r.itens.reduce((s,l)=>s+l.q,0)} itens · ${r.destino}${r.cliente?" · "+r.cliente:""}`:""})}

/* ---------- pedidos ---------- */
const destTag=p=>esc(p.destino)+(p.cliente?" · "+esc(p.cliente):"");
function pintarPedidos(){const all=Object.values(pedidos).sort((a,b)=>b.criado-a.criado);
  const ativos=all.filter(p=>p.status!=="cancelado"&&(p.preparo!=="entregue"||p.status==="aberto"));
  const nb=$("#nAbertos");nb.textContent=ativos.length;nb.hidden=!ativos.length;
  const F=[["ativos","Em andamento",ativos],["abertos","A cobrar",all.filter(p=>p.status==="aberto")],["todos","Todos de hoje",all]];
  $("#filtroP").innerHTML=F.map(([k,n,l])=>`<button class="chip${filtroP===k?" on":""}" data-f="${k}">${n} · ${l.length}</button>`).join("");
  const l=F.find(f=>f[0]===filtroP)[2];
  $("#listaP").innerHTML=l.length?l.map(p=>{const min=Math.round((Date.now()-p.criado)/60000);const canc=p.status==="cancelado";
    return `<article class="pd${p.preparo==="pronto"?" pronto":""}${canc?" canc":""}"><div class="hd"><b class="n">#${p.num}</b><span>${destTag(p)}</span></div>
    <div class="tags"><span class="tag n${p.preparo==="fila"&&min>=10&&!canc?" al":""}">${hora(p.criado)} · ${min} min</span><span class="tag${p.preparo==="pronto"?" ok":""}">${{fila:"Na fila",pronto:"Pronto",entregue:"Entregue"}[p.preparo]}</span><span class="tag${p.status==="pago"?" pg":""}">${p.status==="pago"?"Pago · "+esc(formaTxt(p)):canc?"Cancelado":"A cobrar"}</span></div>
    <ul>${p.itens.map(x=>{const d=detalhe(x);return `<li><b class="n">${x.q}×</b><span>${esc(x.nome)}${d?`<small>${esc(d)}</small>`:""}</span></li>`}).join("")}</ul>
    <div class="tt"><span>Total</span><span class="n">${R(p.total)}</span></div>
    ${canc?"":`<div class="bt">${p.preparo==="fila"?`<button class="btn b-verde" data-a="pronto" data-id="${p.id}">Pronto</button>`:p.preparo==="pronto"?`<button class="btn b-verde" data-a="entregue" data-id="${p.id}">Entregue</button>`:""}
    ${p.status==="aberto"?`<button class="btn b-vinho" data-a="abrir" data-id="${p.id}">Abrir e cobrar</button>`:""}<button class="btn b-linha" data-a="cancelar" data-id="${p.id}">Cancelar</button></div>`}</article>`}).join(""):`<p class="vazio">Nenhum pedido aqui ainda.</p>`}
$("#v-pedidos").addEventListener("click",e=>{const b=e.target.closest("button");if(!b)return;
  if(b.dataset.f){filtroP=b.dataset.f;pintarPedidos();return}
  const p=pedidos[b.dataset.id];if(!p)return;const a=b.dataset.a;
  if(a==="pronto"||a==="entregue"){salvar({...p,preparo:a,atualizado:Date.now()});toast("#"+p.num+(a==="pronto"?" pronto":" entregue"))}
  else if(a==="abrir"){ir("caixa");trocar("p:"+p.id);gaveta(true)}
  else if(a==="cancelar")abrir(cab("Cancelar o pedido #"+p.num+"?",null,destTag(p)+" · "+R(p.total))+`<div class="db"><p class="nota">Ele sai do fechamento do caixa.${p.status==="pago"?" Se já foi pago, faça o estorno na maquininha.":""}</p></div>`
    +rodape(`<button class="btn b-linha" data-x="1">Voltar</button><button class="btn b-vinho" data-ok="ok">Cancelar pedido</button>`),
    ()=>{salvar({...p,status:"cancelado",atualizado:Date.now()});if(atual==="p:"+p.id)fecharAtual();fechar()})});

/* ---------- fechamento ---------- */
let ultimoCsv="";
async function pintarFech(){const d=$("#dia").value||hoje();let l;try{l=await pedidosDoDia(d)}catch(e){l=[]}
  const pagos=l.filter(p=>p.status==="pago").sort((a,b)=>a.num-b.num),abertos=l.filter(p=>p.status==="aberto"),canc=l.filter(p=>p.status==="cancelado");
  const tot=pagos.reduce((s,p)=>s+p.total,0);const por={};FORMAS.forEach(f=>por[f]=0);pagos.forEach(p=>{if(p.pagamento?.partes)p.pagamento.partes.forEach(x=>por[x.forma]=(por[x.forma]||0)+x.valor);else{const f=p.pagamento?.forma||"Pix";por[f]=(por[f]||0)+p.total}});
  const fundo=num(lsGet("fundo-"+d)||0);if(document.activeElement!==$("#fundo"))$("#fundo").value=fundo?String(fundo).replace(".",","):"";
  const cort=pagos.reduce((s,p)=>s+p.itens.filter(x=>x.cortesia).reduce((a,x)=>a+x.q,0),0);
  $("#kpis").innerHTML=`<div class="kpi main"><span>Faturamento</span><b>${R(tot)}</b></div><div class="kpi"><span>Pedidos pagos</span><b>${pagos.length}</b></div>
   <div class="kpi"><span>Ticket médio</span><b>${R(pagos.length?tot/pagos.length:0)}</b></div><div class="kpi"><span>A cobrar ainda</span><b>${R(abertos.reduce((s,p)=>s+p.total,0))}</b></div>
   <div class="kpi"><span>Cancelados · cortesias</span><b>${canc.length} · ${cort}</b></div><div class="kpi"><span>Dinheiro na gaveta</span><b>${R(fundo+(por.Dinheiro||0))}</b><span>fundo + vendas em dinheiro</span></div>`;
  const mx=Math.max(1,...Object.values(por));
  $("#porForma").innerHTML=Object.entries(por).map(([f,v])=>`<div class="bar"><span>${esc(f)}</span><i style="width:${v/mx*100}%"></i><span class="n">${R(v)}</span></div>`).join("");
  const cnt={};pagos.forEach(p=>p.itens.forEach(x=>cnt[x.nome]=(cnt[x.nome]||0)+x.q));const top=Object.entries(cnt).sort((a,b)=>b[1]-a[1]).slice(0,8);const mt=top[0]?.[1]||1;
  $("#topItens").innerHTML=top.length?top.map(([n,q])=>`<div class="bar"><span>${esc(n)}</span><i style="width:${q/mt*100}%;background:var(--verde)"></i><span class="n">${q}</span></div>`).join(""):`<p class="nota">Sem vendas neste dia.</p>`;
  $("#tabP").innerHTML=pagos.map(p=>`<tr><td class="n">#${p.num}</td><td class="n">${hora(p.pago||p.criado)}</td><td>${destTag(p)}</td><td>${p.itens.map(x=>x.q+"× "+esc(x.nome)).join(", ")}</td><td>${esc(formaTxt(p))}</td><td class="r n">${R(p.total)}</td></tr>`).join("")||`<tr><td colspan="6" class="nota">Nenhum pedido pago neste dia.</td></tr>`;
  const [a,m,dd]=d.split("-");const br=dd+"/"+m+"/"+a;const f2=v=>v.toFixed(2).replace(".",",");
  ultimoCsv=["Data\tNº\tHora\tDestino\tItens\tForma\tTotal"].concat(pagos.map(p=>[br,p.num,hora(p.pago||p.criado),p.destino,p.itens.map(x=>x.q+"x "+x.nome).join(", "),formaTxt(p),f2(p.total)].join("\t")))
   .concat(["","Resumo "+br].concat(Object.entries(por).map(([f,v])=>f+"\t"+f2(v))).concat(["Total\t"+f2(tot)])).join("\n")}
$("#dia").addEventListener("change",pintarFech);
$("#fundo").addEventListener("change",e=>{lsSet("fundo-"+($("#dia").value||hoje()),num(e.target.value));pintarFech()});
$("#bCsv").addEventListener("click",async()=>{try{await navigator.clipboard.writeText(ultimoCsv);toast("Copiado — cole na planilha")}catch(e){abrir(cab("Copie manualmente")+`<div class="db"><textarea>${esc(ultimoCsv)}</textarea></div>`+rodape(`<button class="btn b-verde" data-x="1">Fechar</button>`))}});

/* ---------- ajustes e backup ---------- */
let esgBusca="";
function pintarAjustes(){if(document.activeElement!==$("#tPreco"))$("#tPreco").value=cfg.torta?String(cfg.torta).replace(".",","):"";
  if(document.activeElement!==$("#tSabor"))$("#tSabor").value=cfg.sabor||"";
  const q=norm(esgBusca);const l=ITENS.filter(i=>!i.h&&(!q||norm(i.f).includes(q)));
  $("#esgl").innerHTML=l.map(i=>`<label><span>${esc(i.f)}</span><input class="sw" type="checkbox" data-esg="${esc(i.id)}"${cfg.esg.includes(i.id)?" checked":""} aria-label="Esgotado"></label>`).join("")}
$("#tPreco").addEventListener("change",e=>{cfg.torta=num(e.target.value);salvarCfg()});
$("#tSabor").addEventListener("change",e=>{cfg.sabor=e.target.value.trim();salvarCfg()});
$("#esgBusca").addEventListener("input",e=>{esgBusca=e.target.value;pintarAjustes()});
$("#esgl").addEventListener("change",e=>{const id=e.target.dataset.esg;if(!id)return;cfg.esg=e.target.checked?[...new Set([...cfg.esg,id])]:cfg.esg.filter(x=>x!==id);salvarCfg()});
$("#bBk").addEventListener("click",()=>{const dias=lsGet("dias")||[];const out={app:"tostes-pdv",v:1,gerado:new Date().toISOString(),cfg,dias:Object.fromEntries(dias.map(d=>[d,lsGet("dia-"+d)||{}]))};
  try{const a=document.createElement("a");a.href=URL.createObjectURL(new Blob([JSON.stringify(out)],{type:"application/json"}));a.download="backup-caixa-tostes-"+hoje()+".json";document.body.appendChild(a);a.click();a.remove();toast("Backup baixado")}catch(e){toast("Não foi possível baixar aqui")}});
$("#fBk").addEventListener("change",async e=>{const f=e.target.files[0];if(!f)return;try{const j=JSON.parse(await f.text());if(j.app!=="tostes-pdv")throw 0;
  const dias=new Set(lsGet("dias")||[]);for(const[d,m]of Object.entries(j.dias||{})){const cur=lsGet("dia-"+d)||{};lsSet("dia-"+d,Object.assign(cur,m));dias.add(d)}lsSet("dias",[...dias]);
  if(modo==="local"){carregarDia();render()}toast("Backup restaurado")}catch(err){toast("Esse arquivo não é um backup do caixa")}e.target.value=""});

/* ---------- navegação e eventos ---------- */
function ir(v){view=v;document.querySelectorAll(".view").forEach(x=>x.classList.toggle("on",x.id==="v-"+v));
  document.querySelectorAll("#tabs button").forEach(b=>b.classList.toggle("on",b.dataset.v===v));gaveta(false);render()}
$("#tabs").addEventListener("click",e=>{const b=e.target.closest("button");if(b)ir(b.dataset.v)});
$("#secs").addEventListener("click",e=>{const b=e.target.closest("button");if(!b)return;sec=b.dataset.s;busca="";$("#busca").value="";pintarCardapio()});
$("#cats").addEventListener("click",e=>{const b=e.target.closest("button[data-c]");if(!b)return;const t=$("#c-"+b.dataset.c);if(t)$("#lista").scrollTo({top:t.offsetTop-8,behavior:"smooth"})});
let bT;$("#busca").addEventListener("input",e=>{clearTimeout(bT);bT=setTimeout(()=>{busca=e.target.value.trim();pintarCardapio()},120)});
$("#busca").addEventListener("keydown",e=>{if(e.key==="Enter"){e.preventDefault();clearTimeout(bT);busca=e.target.value.trim();pintarCardapio();const b=$("#lista .card[data-id]");if(b){tocarItem(BYID[b.dataset.id],b);busca="";e.target.value="";pintarCardapio()}}});
$("#limBusca").addEventListener("click",e=>{e.preventDefault();busca="";$("#busca").value="";pintarCardapio()});
$("#lista").addEventListener("click",e=>{const b=e.target.closest("button");if(!b)return;
  if(b.dataset.combo!=null){const c=COMBOS[+b.dataset.combo];addLinha({id:"combo",nome:"Combo do dia: "+c.ps.map(x=>nomeTam(x.it,x.t)).join(" + "),p:c.preco,q:1});toast("Combo adicionado");return}
  const it=BYID[b.dataset.id];if(it)tocarItem(it,b)});
$("#dest").addEventListener("click",e=>{const b=e.target.closest("button");if(!b)return;C.destino=b.dataset.d;if(atual&&atual.startsWith("r:"))guardarRasc();pintarCmd()});
$("#cliente").addEventListener("input",e=>{C.cliente=e.target.value;if(atual&&atual.startsWith("r:"))guardarRasc();pintarAbas()});
$("#linhas").addEventListener("click",e=>{const b=e.target.closest("button");if(!b)return;
  if(b.dataset.p){C.itens[+b.dataset.p].q++;mudou()}
  else if(b.dataset.m){const k=+b.dataset.m;if(C.itens[k].q<=1)removerLinha(k);else{C.itens[k].q--;mudou()}}
  else if(b.dataset.e){const k=+b.dataset.e;const l=C.itens[k];dlgItem(l.id!=="torta"&&l.t!=null?BYID[l.id]||null:null,k)}});
$("#bZap").addEventListener("click",dlgZap);
$("#bCopiar").addEventListener("click",copiarCliente);
$("#bAvulso").addEventListener("click",()=>dlgAvulso(""));
$("#bDesc").addEventListener("click",dlgDesc);
$("#bLimpar").addEventListener("click",()=>{const ped=C.id&&pedidos[C.id];if(!ped&&!C.itens.length&&!C.cliente)return;
  if(ped)abrir(cab("Cancelar o pedido #"+ped.num+"?",null,destTag(ped)+" · "+R(ped.total))+`<div class="db"><p class="nota">Ele sai da fila e do fechamento do caixa.</p></div>`+rodape(`<button class="btn b-linha" data-x="1">Voltar</button><button class="btn b-vinho" data-ok="ok">Cancelar pedido</button>`),()=>{salvar({...ped,status:"cancelado",atualizado:Date.now()});fechar();fecharAtual()});
  else abrir(cab("Descartar esta comanda?",null,"Os itens ainda não enviados serão apagados.")+rodape(`<button class="btn b-linha" data-x="1">Voltar</button><button class="btn b-vinho" data-ok="ok">Descartar</button>`),()=>{fechar();fecharAtual()})});
$("#bEnviar").addEventListener("click",()=>{if(!C.itens.length)return;if(C.id&&pedidos[C.id]){salvarAtual();toast("Pedido #"+pedidos[C.id].num+" salvo");pintarCmd();return}
  const p=montar("aberto");concluir(p,"Pedido #"+p.num+" enviado · cobrar depois")});
$("#abas").addEventListener("click",e=>{const b=e.target.closest("button[data-k]");if(!b||b.dataset.k===atual)return;if(b.dataset.k==="nova"&&b.classList.contains("on"))return;trocar(b.dataset.k)});
$("#bCobrar").addEventListener("click",dlgCobrar);
$("#fab").addEventListener("click",()=>gaveta(true));
$("#fechaG").addEventListener("click",()=>gaveta(false));
$("#veu").addEventListener("click",()=>gaveta(false));

function render(){if(atual&&atual.startsWith("p:")){const p=pedidos[atual.slice(2)];if(p&&p.status!=="aberto"){atual=null;fecharAtual()}}if(view==="caixa"&&!render.feito){pintarCardapio();render.feito=1}else if(view==="caixa")marcarQtd();pintarCmd();pintarPedidos();if(view==="fech")pintarFech();if(view==="ajustes")pintarAjustes()}
const repintar=()=>{render.feito=0;render()};
$("#dia").value=hoje();
setInterval(()=>{if(view==="pedidos")pintarPedidos()},30000);
repintar();iniciar();
/* esgotados / torta mudaram: redesenha o cardápio mantendo a rolagem */
const _sc=salvarCfg;salvarCfg=async function(){COMBOS=combosHoje();const L=$("#lista"),t=L.scrollTop;render.feito=0;await _sc();L.scrollTop=t};
/* app instalável (fora do Claude) */
if("serviceWorker" in navigator&&location.protocol==="https:"&&!(window.claude&&window.claude.use)){try{navigator.serviceWorker.register("sw.js").catch(()=>{})}catch(e){}}
}
