/* A vila de verdade: as mesmas camadas e encaixes do app. Vila(el).ir(1..5) troca o estágio, .obra(true) põe andaime no castelo. */
const VILA={"b":[{"t":"mine","z":460,"s":[["mine-1",36.224,16.146,9.265],["mine-2",36.293,16.101,9.612],["mine-3",34.732,12.561,12.735],["mine-4",34.489,12.697,12.249],["mine-5",34.211,12.924,12.735]]},{"t":"farm","z":558,"s":[["farm-1-r300",62.803,19.87,10.965],["farm-2-r300",62.872,18.917,10.618],["farm-3-r300",64.434,18.054,9.126],["farm-4-r300",63.913,17.646,10.271],["farm-5-r300",62.005,17.283,12.805]]},{"t":"castle","z":705,"s":[["castle-1",49.791,24.684,10.202],["castle-2",48.889,22.324,12.527],["castle-3",47.536,16.017,18.53],["castle-4",48.022,17.877,16.309],["castle-5",47.918,17.832,16.656]]},{"t":"warehouse","z":802,"s":[["warehouse-1-r60",41.323,32.029,8.883],["warehouse-2-r60",39.969,28.943,11.451],["warehouse-3-r60",39.935,27.899,12.284],["warehouse-4-r60",39.622,28.172,12.596],["warehouse-5-r60",38.998,27.718,13.082]]},{"t":"blacksmith","z":802,"s":[["blacksmith-1-r300",59.296,32.026,8.953],["blacksmith-2-r300",59.539,30.71,8.745],["blacksmith-3-r300",59.157,30.029,9.335],["blacksmith-4-r300",58.047,29.848,10.549],["blacksmith-5-r300",58.151,29.303,11.59]]},{"t":"houses","z":851,"s":[["houses-1-r300",54.302,33.386,8.987],["houses-2-r300",55.516,32.75,8.467],["houses-3-r300",54.024,30.618,11.104],["houses-4-r300",53.296,30.618,11.798],["houses-5-r300",53.434,30.482,12.18]]},{"t":"church","z":949,"s":[["church-1-r60",46.077,36.702,8.779],["church-2-r60",45.488,35.703,9.786],["church-3-r60",45.002,34.523,11.902],["church-4-r60",44.759,35.113,11.902],["church-5-r60",44.724,34.251,12.978]]},{"t":"barracks","z":998,"s":[["barracks-1-r240",58.847,39.558,9.82],["barracks-2-r240",58.292,36.427,12.735],["barracks-3-r240",58.049,36.336,12.527],["barracks-4-r240",58.153,36.518,12.319],["barracks-5-r240",57.91,36.608,13.082]]},{"t":"houses","z":998,"s":[["houses-1-r120",41.29,39.427,8.987],["houses-2-r120",40.908,38.883,8.467],["houses-3-r120",40.319,36.977,11.104],["houses-4-r120",40.319,36.659,11.798],["houses-5-r120",39.729,37.294,12.18]]},{"t":"mill","z":998,"s":[["mill-1-r120",31.711,40.562,8.918],["mill-2-r120",31.989,38.838,8.259],["mill-3-r120",31.711,37.976,9.3],["mill-4-r120",31.468,37.568,10.376],["mill-5-r120",30.427,37.431,12.319]]},{"t":"market","z":1144,"s":[["market-1-r180",45.208,46.416,9.161],["market-2-r180",43.786,44.193,12.839],["market-3-r180",44.723,44.874,12.111],["market-4-r180",44.688,44.783,12.076],["market-5-r180",44.514,44.828,12.18]]},{"t":"tavern","z":1144,"s":[["tavern-1-r180",54.573,46.733,8.745],["tavern-2-r180",54.503,44.736,10.029],["tavern-3-r180",54.018,44.01,11.347],["tavern-4-r180",54.226,44.192,11.347],["tavern-5-r180",53.566,43.965,12.111]]},{"t":"sawmill","z":1437,"s":[["sawmill-1-r180",62.277,58.984,12.076],["sawmill-2-r180",62.867,59.755,10.029],["sawmill-3-r180",63.179,56.352,11.625],["sawmill-4-r180",62.937,56.579,12.145],["sawmill-5-r180",62.867,56.533,12.353]]},{"t":"sawmill","z":1437,"s":[["sawmill-1-r180",34.871,58.982,12.076],["sawmill-2-r180",35.461,59.754,10.029],["sawmill-3-r180",35.773,56.35,11.625],["sawmill-4-r180",35.53,56.577,12.145],["sawmill-5-r180",35.461,56.532,12.353]]},{"t":"farm","z":1633,"s":[["farm-1-r180",43.54,67.689,12.943],["farm-2-r180",43.644,67.009,11.729],["farm-3-r180",45.518,66.555,10.133],["farm-4-r180",44.824,66.237,11.07],["farm-5-r180",44.616,66.01,12.111]]}],"w":{"1-back":["wall-1-back",40.282,22.186,30.497],"1-front":["wall-1-front",40.282,41.196,30.532],"2-back":["wall-2-back",40.177,22.504,30.428],"2-front":["wall-2-front",40.177,41.967,30.428],"3-back":["wall-3-back",39.761,21.052,31.955],"3-front":["wall-3-front",39.83,40.969,31.538],"4-back":["wall-4-back",39.657,20.371,32.51],"4-front":["wall-4-front",39.83,40.969,31.92],"5-back":["wall-5-back",39.657,20.054,32.51],"5-front":["wall-5-front",39.9,41.105,31.608]},"up":[["castle-1-up",48.855,24.23,12.7],["castle-2-up",47.918,21.689,15.477],["castle-3-up",46.564,14.973,22.902],["castle-4-up",47.085,16.879,20.508]]};
function Vila(el){
  const D='img/n/',mk=(n,p,z)=>{const i=new Image();i.src=D+n+'.webp';i.alt='';i.decoding='async';i.style.cssText=`left:${p[0]}%;top:${p[1]}%;width:${p[2]}%;z-index:${z}`;el.append(i);return i};
  const bgs=[2,3].map(e=>{const i=mk('bg'+e,[0,0,100],0);i.className='bg';return i});
  // Em que estágio cada prédio aparece pela primeira vez.
  const nasce={castle:1,sawmill:1,farm:1,mine:1,houses:1,warehouse:1,barracks:2,market:2,blacksmith:3,tavern:3,mill:4,church:5};
  const visto={};
  const lotes=VILA.b.map(b=>{visto[b.t]=(visto[b.t]||0)+1;return{...b,de:visto[b.t]>1?3:nasce[b.t],on:null}});
  // Luz de tocha: uma poça de luz em volta de cada prédio de pé e tochas ao longo da muralha.
  const luz=(x,y,w,z,c)=>{const i=document.createElement('i');i.className='luz '+c;i.style.cssText=`left:${x}%;top:${y}%;width:${w}%;z-index:${z}`;el.append(i);return i};
  lotes.forEach(l=>{const[,x,y,w]=l.s[4];l.poca=luz(x+w*.45,l.z/22.04,l.t==='castle'?20:12.5,699,'poca');l.brilho=luz(x+w*.45,l.z/22.04-(l.t==='castle'?5:2.2),l.t==='castle'?11:6.5,l.z+1,'brilho')});
  const tochas=Array.from({length:14},(_,k)=>{const a=(k+.5)/14*Math.PI*2,i=luz(55.9+15.4*Math.cos(a),40.6+19.6*Math.sin(a),5.4,1370,'tocha');i.style.setProperty('--d',-(k*1.7%5)+'s');return i});
  let atual=0,muros=[],obra=null;
  const nivel=(l,n)=>n<l.de?0:Math.max(1,Math.min(5,l.de>=4?n:n-(l.de>1?l.de-1:0)));
  const castelo=lotes.find(l=>l.t==='castle');
  const api={
    ir(n){
      n=Math.max(1,Math.min(5,n));if(n===atual)return;
      const era=n<5?2:3;bgs.forEach((b,i)=>b.classList.toggle('on',i===era-2));
      muros.forEach(m=>{m.classList.remove('on');setTimeout(()=>m.remove(),700)});
      muros=['back','front'].map(s=>{const[f,x,y,w]=VILA.w[n+'-'+s],m=mk(f,[x,y,w],s==='back'?700:1369);requestAnimationFrame(()=>requestAnimationFrame(()=>m.classList.add('on')));return m});
      tochas.forEach((t,k)=>t.classList.toggle('on',k%2===0||n>3));
      lotes.forEach((l,k)=>{const v=nivel(l,n);setTimeout(()=>{l.poca.classList.toggle('on',v>0);l.brilho.classList.toggle('on',v>1)},atual?k*70+250:0);if(l.v===v)return;l.v=v;const velho=l.on;
        const espera=atual?k*70:0;
        setTimeout(()=>{if(l.v!==v)return;if(velho){velho.classList.remove('on');setTimeout(()=>velho.remove(),500)}
          if(v){const[f,x,y,w]=l.s[v-1],i=mk(f,[x,y,w],l.z);i.dataset.t=l.t;l.on=i;requestAnimationFrame(()=>requestAnimationFrame(()=>i.classList.add('on')))}else l.on=null},espera)});
      atual=n;api.obra(false);
    },
    obra(sim){
      if(obra){obra.remove();obra=null}
      if(castelo.on)castelo.on.style.opacity='';
      if(sim&&atual<5){const[f,x,y,w]=VILA.up[atual-1];obra=mk(f,[x,y,w],castelo.z);obra.classList.add('on');if(castelo.on)castelo.on.style.opacity=0}
    },
    get n(){return atual}
  };
  return api;
}
