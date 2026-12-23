{
const $=i=>document.getElementById(i),calma=matchMedia('(prefers-reduced-motion:reduce)').matches;
const leve=innerWidth<900,arq=n=>`img/m/${n}${leve?'-p':''}.webp`,pega=n=>{const i=new Image();i.src=arq(n);return i};
// Troca o mapa de uma ilha abrindo um círculo a partir da praça.
const troca=async(el,n,alt)=>{
  el.dataset.v=n;const i=pega(n);i.alt=alt||'';try{await i.decode()}catch{return}
  if(el.dataset.v!==n)return;
  const velhos=[...el.children];i.className='entra';el.append(i);setTimeout(()=>velhos.forEach(v=>v.remove()),calma?0:1300);
};

// Demonstração: três séries, uma bênção, um nome.
const topo=$('topo'),mundo=$('mundo'),cargas=['60 kg × 10','80 kg × 8','85 kg × 6'];let f=0;
const mostra=q=>['serie','premio','batismo','fim'].forEach(i=>$(i).hidden=i!==q);
$('ok').onclick=()=>{
  if(f>2)return;
  $('ok').classList.remove('pede');$('pts').children[++f].className='k';
  if(f===1){['verao-dia-3o','verao-dia-4','verao-dia','verao-noite'].forEach(pega);troca(mundo,'verao-dia-3o','Vila com o castelo em obra')}
  if(f===3){setTimeout(()=>{mostra('premio');$('aviso').textContent='No app também é assim: um treino, uma escolha.';$('premio').querySelector('button').focus({preventScroll:true})},350);return}
  $('carga').textContent=`Série ${f+1} de 3: ${cargas[f]}`.replace(/(\d) kg × /,'$1\u00a0kg\u00a0×\u00a0');
  $('ok').setAttribute('aria-label',`Concluir série ${f+1}`);
  $('aviso').textContent=f===1?'Os pedreiros começaram no castelo. Faltam 2.':'Só mais uma.';
};
$('premio').onclick=e=>{if(!e.target.closest('button'))return;troca(mundo,'verao-dia','Vila com o castelo ampliado e mais prédios');mostra('batismo');$('aviso').textContent='Demonstração acelerada: no jogo, as obras levam tempo de verdade.';if(!leve)$('nome').focus({preventScroll:true})};
$('batismo').onsubmit=e=>{e.preventDefault();
  const n=$('nome').value.trim()||'Pedra Alta';
  document.querySelector('.reino-nome').textContent=n;topo.classList.add('noite');troca(mundo,'verao-noite','Vila à noite, com as janelas acesas');mostra('fim');
  $('h-carta').textContent=`${n} espera por você`;$('p-carta').textContent='Entre no teste, que é grátis, e use esse nome quando fundar o seu reino no app.';
  $('aviso').textContent='A noite caiu e as janelas acenderam. No app, o reino segue o seu horário.';$('fim').querySelector('a').focus({preventScroll:true})};

// O celular fica parado e troca de tela conforme o texto no meio da janela.
const telas=[...$('ap').children],passos=[...document.querySelectorAll('.passos article')];
const olho=new IntersectionObserver(es=>es.forEach(e=>e.isIntersecting&&telas.forEach((t,i)=>t.classList.toggle('on',i===passos.indexOf(e.target)))),{rootMargin:'-50% 0px -50% 0px'});
passos.forEach(p=>olho.observe(p));
const barra=()=>$('nav').classList.toggle('sol',scrollY>30);addEventListener('scroll',barra,{passive:true});barra();

// O mapa de hoje, pelo mesmo calendário do jogo.
const nomes={verao:'verão',outono:'outono',inverno:'inverno',primavera:'primavera',natal:'Natal'},d=new Date(),md=(d.getMonth()+1)*100+d.getDate();
let est=md>=1220||md<=106?'natal':md>=1201||md<=320?'verao':md<=531?'outono':md<=831?'inverno':'primavera',hora=d.getHours()>=18||d.getHours()<6?'noite':'dia';
const pinta=()=>{
  const seca=est==='primavera';if(seca)hora='dia';
  $('estacoes').dataset.e=est;$('estacoes').dataset.hora=hora;
  $('est').querySelectorAll('button').forEach(b=>b.setAttribute('aria-pressed',b.dataset.e===est));
  $('hora').querySelectorAll('button').forEach(b=>{b.setAttribute('aria-pressed',b.dataset.h===hora);b.disabled=seca&&b.dataset.h==='noite'});
};
const mapa=()=>{pinta();troca($('mapa'),`${est}-${hora}`,`A vila do LiftCrown: ${nomes[est]}, de ${hora}`)};
$('h-hoje').textContent=`Agora é ${nomes[est]} no reino`;pinta();
$('est').onclick=e=>{const b=e.target.closest('button');if(b){est=b.dataset.e;mapa()}};
$('hora').onclick=e=>{const b=e.target.closest('button');if(b){hora=b.dataset.h;mapa()}};
new IntersectionObserver((es,o)=>{if(es.some(e=>e.isIntersecting)){o.disconnect();if(`${est}-${hora}`!=='natal-noite')mapa()}},{rootMargin:'500px'}).observe($('mapa'));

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
$('b-android').onclick=()=>aba('android');$('b-iphone').onclick=()=>aba('iphone');
if(/iphone|ipad|ipod/i.test(navigator.userAgent))aba('iphone');
}
