{
const $=i=>document.getElementById(i),v=Vila($('mundo'));
const cargas=['40 kg × 10','60 kg × 8','80 kg × 8','80 kg × 8','82,5 kg × 6','82,5 kg × 6'];
let feitas=0;
v.ir(3);
$('pts').innerHTML='<i></i>'.repeat(6);
const botao=$('ok');
const mostra=q=>['serie','premio','depois'].forEach(i=>$(i).hidden=i!==q);
const premio=()=>{mostra('premio');$('aviso').textContent='No app também é assim: um treino, uma escolha.';$('premio').querySelector('button').focus({preventScroll:true})};
botao.onclick=()=>{
  if(feitas>5)return;
  botao.classList.remove('pede');
  $('pts').children[feitas].className='k';feitas++;
  if(feitas===1)v.obra(true);
  if(feitas===6){setTimeout(premio,350);return}
  $('carga').textContent=`Série ${feitas+1} de 6: ${cargas[feitas].replaceAll(' ','\u00a0')}`;
  botao.setAttribute('aria-label',`Concluir série ${feitas+1}`);
  $('aviso').textContent=feitas===5?'Só mais uma.':'Os pedreiros começaram no castelo.';
};
$('premio').onclick=e=>{
  const b=e.target.closest('button');if(!b)return;
  v.ir(v.n+1);mostra('depois');
  const fim=v.n===5;
  $('msg').textContent=fim?'Dois treinos, um reino inteiro. O próximo pode ser seu.':b.dataset.t;
  $('mais').hidden=fim;$('fim').hidden=!fim;
  $('aviso').textContent='Demonstração acelerada: no jogo, as obras levam tempo de verdade.';
  (fim?$('fim'):$('mais')).focus({preventScroll:true});
};
$('mais').onclick=()=>{v.obra(true);premio()};

$('castelos').innerHTML=[1,5,9,13,17].map((n,i)=>`<li><div><img style="--h:${[.5,.66,.88,.95,1][i]}" src="img/c/${i+1}.webp" alt="Castelo no nível ${n}" loading="lazy"></div>Nível ${n}</li>`).join('');
$('barras').innerHTML=Array.from({length:54},(_,i)=>i?`<i${i<24?' class="s"':''}></i>`:'<i class="r"><img src="img/crown.png" alt=""></i>').join('');

// O celular fica parado e troca de tela conforme o texto que está no meio da janela.
const telas=[...$('ap').children],passos=[...document.querySelectorAll('.passos article')];
const olho=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting)telas.forEach((t,i)=>t.classList.toggle('on',i===passos.indexOf(e.target)))}),{rootMargin:'-50% 0px -50% 0px'});
passos.forEach(p=>olho.observe(p));
const barra=()=>$('nav').classList.toggle('sol',scrollY>40);addEventListener('scroll',barra,{passive:true});barra();

const aba=q=>['android','iphone'].forEach(s=>{$('p-'+s).hidden=s!==q;$('b-'+s).setAttribute('aria-pressed',s===q)});
$('b-android').onclick=()=>aba('android');$('b-iphone').onclick=()=>aba('iphone');
if(/iphone|ipad|ipod/i.test(navigator.userAgent))aba('iphone');
}
