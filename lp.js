{
const $=i=>document.getElementById(i),calma=matchMedia('(prefers-reduced-motion:reduce)').matches;
const leve=innerWidth<900,arq=n=>`img/m/${n}${leve?'-p':''}.webp`,pega=n=>{const i=new Image();i.src=arq(n);return i};
// Troca o mapa de uma ilha abrindo um círculo a partir da praça.
const troca=async(el,n,alt)=>{
  el.dataset.v=n;const i=pega(n);i.alt=alt||'';try{await i.decode()}catch{return}
  if(el.dataset.v!==n)return;
  const velhos=[...el.children];i.className='entra';el.append(i);setTimeout(()=>velhos.forEach(v=>v.remove()),calma?0:1300);
};

// Repete uma animação curta: o pulo do rei, o salto de um cartão.
const anima=(e,c)=>{e.classList.remove(c);void e.offsetWidth;e.classList.add(c)};
const castelo=(t,p)=>{$('nv').textContent=t;$('tr').style.width=p+'%';anima(document.querySelector('.s1'),'pula')};

// Demonstração: três séries, uma bênção, um nome.
const topo=$('topo'),mundo=$('mundo'),cargas=['60 kg × 10','80 kg × 8','85 kg × 6'];let f=0;
const mostra=q=>['serie','premio','batismo','fim'].forEach(i=>$(i).hidden=i!==q);
$('ok').onclick=()=>{
  if(f>2)return;
  $('ok').classList.remove('pede');$('pts').children[++f].className='k';$('linhas').children[f].className='k';if(f<3)$('linhas').children[f+1].className='v';anima($('rei'),'pulo');castelo('Subindo para o 13',[0,34,67,96][f]);
  if(f===1){['verao-dia-3o','verao-dia-4','verao-dia','verao-noite'].forEach(pega);troca(mundo,'verao-dia-3o','Vila com o castelo em obra')}
  if(f===3){setTimeout(()=>{mostra('premio');$('aviso').textContent='No app, você escolhe uma dessas a cada treino que vale bênção.';$('premio').querySelector('button').focus({preventScroll:true})},350);return}
  $('carga').textContent=`Série ${f+1} de 3: ${cargas[f]}`.replace(/(\d) kg × /,'$1\u00a0kg\u00a0×\u00a0');
  $('ok').setAttribute('aria-label',`Concluir série ${f+1}`);
  $('aviso').textContent=f===1?'Os pedreiros começaram no castelo. Faltam 2.':'Falta 1.';
};
$('premio').onclick=e=>{if(!e.target.closest('button'))return;troca(mundo,'verao-dia','Vila com o castelo ampliado e mais prédios');mostra('batismo');anima($('rei'),'pulo');castelo('Nível 17',78);$('aviso').textContent='No app, as obras continuam mesmo com ele fechado.';if(!leve)$('nome').focus({preventScroll:true})};
$('batismo').onsubmit=e=>{e.preventDefault();
  const n=$('nome').value.trim()||'Pedra Alta';
  document.querySelector('.reino-nome').textContent=n;topo.classList.add('noite');troca(mundo,'verao-noite','Vila à noite, com as janelas acesas');mostra('fim');anima($('rei'),'pulo');
  $('h-carta').textContent=`Leve ${n} para o app`;$('p-carta').textContent='Entre no teste, que é grátis, e use esse nome quando criar o seu reino.';
  $('aviso').textContent='No app, a vila também muda de dia para noite.';$('fim').querySelector('a').focus({preventScroll:true})};

// O celular fica parado e troca de tela conforme o texto no meio da janela.
const telas=[...$('ap').children],passos=[...document.querySelectorAll('.passos article')];
const soltas=[...document.querySelector('.soltas').children];
const passo=n=>[telas,soltas].forEach(l=>l.forEach((t,i)=>t.classList.toggle('on',i===n)));
const olho=new IntersectionObserver(es=>es.forEach(e=>e.isIntersecting&&passo(passos.indexOf(e.target))),{rootMargin:'-50% 0px -50% 0px'});
passos.forEach(p=>olho.observe(p));
// O menu some ao descer e volta ao subir ou quando o teclado chega nele.
let antes=scrollY,quadro=0;const nav=$('nav');
const barra=()=>{quadro=0;const y=scrollY;nav.classList.toggle('sol',y>30);
  if(y<140||y<antes-4)nav.classList.remove('some');else if(y>antes+4&&!nav.classList.contains('aberto')&&!nav.querySelector(':focus-visible'))nav.classList.add('some');
  antes=y;$('lido').style.setProperty('--lido',(y/Math.max(1,document.documentElement.scrollHeight-innerHeight)).toFixed(4))};
addEventListener('scroll',()=>{quadro||=requestAnimationFrame(barra)},{passive:true});barra();nav.addEventListener('focusin',()=>nav.classList.remove('some'));

// A barra pega a cor da seção e a muralha desliza até o item atual, ou até o que está sob o mouse.
const links=[...$('menu').querySelectorAll('a')],ameia=$('ameia');let atual;
const marca=a=>{ameia.classList.toggle('on',!!a);if(!a)return;ameia.style.translate=a.offsetLeft+15+'px';ameia.style.width=a.offsetWidth-30+'px'};
const cores={verao:['#12301B'],outono:['#4A2208',0],atlas:['#20160D',0],inverno:['#1B3048',1],primavera:['#54242E',1],hoje:['#3A0D0D',2],duv:['#2E2015',3],convite:['#4A2A08']};
const lugar=new IntersectionObserver(es=>es.forEach(e=>{if(!e.isIntersecting)return;const c=cores[[...e.target.classList].find(k=>cores[k])];nav.style.setProperty('--cor',c[0]);atual=links[c[1]];links.forEach(l=>l===atual?l.setAttribute('aria-current','true'):l.removeAttribute('aria-current'));marca(atual)}),{rootMargin:'-30% 0px -70% 0px'});
document.querySelectorAll('#topo,main>section').forEach(e=>lugar.observe(e));
links.forEach(l=>l.addEventListener('pointerenter',()=>marca(l)));$('menu').addEventListener('pointerleave',()=>marca(atual));

// Menu do celular: abre, fecha no Esc, no toque fora e ao escolher.
const menu=v=>{nav.classList.toggle('aberto',v);$('abre').setAttribute('aria-expanded',v);$('abre').setAttribute('aria-label',v?'Fechar menu':'Abrir menu')};
$('abre').onclick=()=>menu(!nav.classList.contains('aberto'));links.forEach(l=>l.addEventListener('click',()=>menu(false)));
addEventListener('keydown',e=>{if(e.key==='Escape'&&nav.classList.contains('aberto')){menu(false);$('abre').focus()}});
document.addEventListener('pointerdown',e=>{if(!nav.contains(e.target))menu(false)});

// Com mouse: o botão é puxado pelo ponteiro, a cena da abertura ganha profundidade e o rei se anima.
if(!calma&&matchMedia('(hover:hover)').matches){
  document.querySelectorAll('.bt').forEach(b=>{b.addEventListener('pointermove',e=>{const q=b.getBoundingClientRect();b.style.translate=`${((e.clientX-q.left)/q.width-.5)*12}px ${((e.clientY-q.top)/q.height-.5)*8}px`});b.addEventListener('pointerleave',()=>b.style.translate='')});
  const cena=document.querySelector('.cena');topo.addEventListener('pointermove',e=>{cena.style.setProperty('--px',(e.clientX/innerWidth*2-1).toFixed(3));cena.style.setProperty('--py',(e.clientY/innerHeight*2-1).toFixed(3))},{passive:true});
  $('ok').addEventListener('pointerenter',()=>anima($('rei'),'pulo'));
}

// O mapa de hoje, pelo mesmo calendário do jogo.
const nomes={verao:'verão',outono:'outono',inverno:'inverno',primavera:'primavera',natal:'Natal'},d=new Date(),md=(d.getMonth()+1)*100+d.getDate();
let est=md>=1220||md<=106?'natal':md>=1201||md<=320?'verao':md<=531?'outono':md<=831?'inverno':'primavera',hora='dia',mexeu=false;
const pinta=()=>{
  const seca=est==='primavera';if(seca)hora='dia';
  $('estacoes').dataset.e=est;$('estacoes').dataset.hora=hora;
  $('est').querySelectorAll('button').forEach(b=>b.setAttribute('aria-pressed',b.dataset.e===est));
  $('hora').querySelectorAll('button').forEach(b=>{b.setAttribute('aria-pressed',b.dataset.h===hora);b.disabled=seca&&b.dataset.h==='noite'});
};
const mapa=()=>{pinta();troca($('mapa'),`${est}-${hora}`,`A vila do LiftCrown: ${nomes[est]}, de ${hora}`)};
$('h-hoje').textContent=`Agora é ${nomes[est]} no reino`;pinta();
$('est').onclick=e=>{const b=e.target.closest('button');if(b){mexeu=true;est=b.dataset.e;mapa()}};
$('hora').onclick=e=>{const b=e.target.closest('button');if(b){mexeu=true;hora=b.dataset.h;mapa()}};
new IntersectionObserver((es,o)=>{if(es.some(e=>e.isIntersecting)){o.disconnect();if(est!=='natal')mapa()}},{rootMargin:'500px'}).observe($('mapa'));
// A seção começa de dia e anoitece sozinha, uma vez.
new IntersectionObserver((es,o)=>{if(!es.some(e=>e.isIntersecting))return;o.disconnect();if(est!=='primavera')setTimeout(()=>{if(!mexeu){hora='noite';mapa()}},1500)},{threshold:.55}).observe($('mapa'));

// Onda no toque e check que se desenha.
if(!calma)document.addEventListener('click',e=>{const b=e.target.closest('.bt,.check');if(!b)return;b.animate([{outline:'0 solid rgba(255,214,130,.8)',outlineOffset:'0px'},{outline:'3px solid rgba(255,214,130,0)',outlineOffset:'18px'}],{duration:520,easing:'ease-out'});b.querySelector('path')?.animate([{strokeDasharray:'1',strokeDashoffset:1},{strokeDasharray:'1',strokeDashoffset:0}],{duration:380,easing:'ease-out'})});

// Números que sobem quando aparecem.
if(!calma){const conta=new IntersectionObserver(es=>es.forEach(e=>{if(!e.isIntersecting)return;conta.unobserve(e.target);const n=+e.target.dataset.sobe,t0=performance.now();const q=t=>{const k=Math.min(1,(t-t0)/1100);e.target.textContent=Math.round(n*(1-(1-k)**4));if(k<1)requestAnimationFrame(q)};requestAnimationFrame(q)}),{threshold:.6});document.querySelectorAll('[data-sobe]').forEach(e=>conta.observe(e))}

// Cartões inclinam e pegam luz perto do ponteiro.
if(!calma&&matchMedia('(hover:hover)').matches)document.querySelectorAll('.cartas article,.quadro article').forEach(c=>c.addEventListener('pointermove',e=>{const q=c.getBoundingClientRect(),x=(e.clientX-q.left)/q.width,y=(e.clientY-q.top)/q.height;c.style.setProperty('--mx',x*100+'%');c.style.setProperty('--my',y*100+'%');c.style.setProperty('--ry',(x-.5)*5+'deg');c.style.setProperty('--rx',(.5-y)*5+'deg')}));

// Neve, pétalas e vaga-lumes: poucos, e só quando a seção está na tela.
if(!calma)document.querySelectorAll('canvas').forEach(c=>{
  const x=c.getContext('2d'),t=c.dataset.cai;let ps=[],on=false;
  const mede=()=>{c.width=c.clientWidth;c.height=c.clientHeight;ps=Array.from({length:Math.min(70,Math.round(c.width*c.height/26000))},()=>({x:Math.random()*c.width,y:Math.random()*c.height,r:1.2+Math.random()*2.4,v:.25+Math.random()*.6,f:Math.random()*6.3}))};
  const roda=q=>{if(!on)return;x.clearRect(0,0,c.width,c.height);
    ps.forEach(p=>{const s=Math.sin(q/1300+p.f);
      if(t==='vagalume'){p.x+=s*.25;p.y-=p.v*.25;x.fillStyle=`rgba(255,214,130,${.35+.35*s})`}else{p.y+=p.v;p.x+=s*.4;x.fillStyle=t==='neve'?'rgba(255,255,255,.8)':'rgba(232,140,150,.6)'}
      if(p.y>c.height)p.y=0;if(p.y<0)p.y=c.height;
      x.beginPath();t==='petala'?x.ellipse(p.x,p.y,p.r*2,p.r,s+p.f,0,7):x.arc(p.x,p.y,p.r,0,7);x.fill()});
    requestAnimationFrame(roda)};
  new IntersectionObserver(es=>{const v=es.at(-1).isIntersecting;if(v&&!on){on=true;mede();requestAnimationFrame(roda)}else on=v}).observe(c);
});

const aba=q=>['android','iphone'].forEach(s=>{$('p-'+s).hidden=s!==q;$('b-'+s).setAttribute('aria-pressed',s===q)});
document.querySelectorAll('[data-aba]').forEach(a=>a.addEventListener('click',()=>aba(a.dataset.aba)));
$('b-android').onclick=()=>aba('android');$('b-iphone').onclick=()=>aba('iphone');
if(/iphone|ipad|ipod/i.test(navigator.userAgent))aba('iphone');
}
