{
const $=i=>document.getElementById(i),v=Vila($('mundo'));
const cargas=['40 kg × 10','60 kg × 8','80 kg × 8','80 kg × 8','82,5 kg × 6','82,5 kg × 6'];
let feitas=0;
v.ir(3);
$('pts').innerHTML='<i></i>'.repeat(6);
const botao=$('ok');botao.classList.add('pede');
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
  $('msg').textContent=fim?'Dois treinos depois, um reino inteiro. O próximo pode ter o seu nome.':b.dataset.t;
  $('mais').hidden=fim;$('fim').hidden=!fim;
  $('aviso').textContent='Demonstração acelerada: no jogo, as obras levam tempo de verdade.';
  (fim?$('fim'):$('mais')).focus({preventScroll:true});
};
$('mais').onclick=()=>{v.obra(true);premio()};

const px=[52,60,84,92,100];
$('castelos').innerHTML=['Nível 1','Nível 5','Nível 9','Nível 13','Nível 17'].map((n,i)=>`<li><img src="img/castelo-${i+1}.webp" alt="Castelo no ${n.toLowerCase()}" loading="lazy" style="width:${px[i]}%">${n}</li>`).join('');
$('grade').innerHTML=Array.from({length:54},(_,i)=>i===0?'<i class="r"><img src="img/crown.png" alt=""></i>':`<i${i<24?' class="s"':''}></i>`).join('');

const aba=q=>['android','iphone'].forEach(s=>{$('p-'+s).hidden=s!==q;$('b-'+s).setAttribute('aria-pressed',s===q)});
$('b-android').onclick=()=>aba('android');$('b-iphone').onclick=()=>aba('iphone');
if(/iphone|ipad|ipod/i.test(navigator.userAgent))aba('iphone');
}
