// @ts-nocheck
// Cenas da página inicial: abertura, logo que se desenha, tapete e maca em 3D.
// Só carrega na página inicial, e o laço de animação dorme quando nada se mexe.
import TAPETE from './tapete.json';
import { CAMADAS, TRACOS } from './logoTracos';

export const iniciarCenas = (aoMudarEtapa: (id: string) => void) => {
const fim=new AbortController(),signal=fim.signal,vigias=[];
const obs=(f,o)=>{const v=new IntersectionObserver(f,o);vigias.push(v);return v},med=f=>{const v=new ResizeObserver(f);vigias.push(v);return v};
const $=i=>document.getElementById(i),calm=matchMedia('(prefers-reduced-motion:reduce)').matches,clamp=(v,a,b)=>Math.min(b,Math.max(a,v));
const alvos=['servicos','quem-sou','na-pratica','avaliacoes','como-funciona','blog','contato'].map($);
let at=-2;const marca=()=>{let k=-1,m=-1e9;alvos.forEach((s,i)=>{const t=(s.id=='contato'?s.parentElement:s).getBoundingClientRect().top-innerHeight*.45;if(t<=0&&t>m){m=t;k=i}});if(k==at)return;at=k;aoMudarEtapa(k<0?'':alvos[k].id)};
// no celular, a barra do WhatsApp some enquanto um botão igual a ela está na tela (na abertura e no fim)
const botoes=new Set();const vb=obs(e=>{e.forEach(x=>botoes[x.intersectionRatio>.3?'add':'delete'](x.target));document.documentElement.classList.toggle('cta-visivel',botoes.size>0)},{threshold:[0,.35]});vb.observe($('cta-abertura'));vb.observe(document.querySelector('.marcar .btn'));

// ponteiro
let ate=performance.now()+3500,girando=false;const acorda=(ms=1100)=>{if(signal.aborted)return;ate=Math.max(ate,performance.now()+ms);if(!girando){girando=true;requestAnimationFrame(quadro)}};for(const e of['scroll','resize','touchmove'])addEventListener(e,()=>acorda(),{passive:true,signal});addEventListener('load',()=>acorda(),{signal});
let mx=.5,my=.5,sx=.5,sy=.5;addEventListener('pointermove',e=>{if(e.pointerType!='touch'){mx=e.clientX/innerWidth;my=e.clientY/innerHeight;acorda()}},{passive:true,signal});

const toque=matchMedia('(hover:none)').matches;

// sequências 3D (imagens renderizadas)
const fraco=toque||innerWidth<900||(navigator.deviceMemory||8)<=4||navigator.connection?.saveData,pulo=fraco?2:1,dens=Math.min(devicePixelRatio||1,fraco?1.6:2);
// carrega os quadros só perto da tela, decodifica fora do caminho da rolagem e solta a memória ao sair
const pilha=(cv,dir,total,novo)=>{const P={im:[],n:(total-1)/pulo+1};let vez=0;const pronto=document.readyState=='complete'?Promise.resolve():new Promise(f=>addEventListener('load',f,{once:true}));
 const abre=async()=>{const v=++vez;await pronto;const ord=[...Array(P.n).keys()].sort((a,b)=>(a%4?1:0)-(b%4?1:0));let k=0;const fila=async()=>{while(k<ord.length&&v==vez){const i=ord[k++],g=new Image();g.src=`/3d/${dir}/${i*pulo}.webp`;try{await g.decode();let b=g;try{b=await createImageBitmap(g,{resizeWidth:Math.min(g.naturalWidth,Math.max(cv.width,200)),resizeQuality:'medium'})}catch{}if(v==vez){P.im[i]=b;novo();acorda(300)}else b.close?.()}catch{}}};for(let q=0;q<4;q++)fila()};
 const fecha=()=>{vez++;P.im.forEach(b=>b.close?.());P.im=[]};let dentro=false;
 obs(e=>{const d=e[e.length-1].isIntersecting;if(d!=dentro){dentro=d;d?abre():fecha()}},{rootMargin:fraco?'700px':'1100px'}).observe(cv);return P};
class Seq{constructor(id,dir,n,pick,suave=.14){this.c=$(id);this.x=this.c.getContext('2d');this.pick=pick;this.k=suave;this.f=-1;this.a=null;
 med(()=>{this.c.width=this.c.clientWidth*dens;this.c.height=this.c.clientHeight*dens;this.f=-1;acorda(300)}).observe(this.c);
 this.p=pilha(this.c,dir,n,()=>this.f=-1);this.n=this.p.n}
 passo(T){const r=this.c.getBoundingClientRect(),im=this.p.im;if(r.bottom<-50||r.top>innerHeight+50||!im.length)return;const q=clamp(this.pick(T,r),0,1)*(this.n-1);this.a=this.a==null||calm?q:this.a+(q-this.a)*this.k;const i=Math.round(this.a);if(i==this.f)return;let g=null;for(let d=0;d<this.n&&!g;d++)g=im[i-d]||im[i+d];if(!g)return;this.f=i;this.x.clearRect(0,0,this.c.width,this.c.height);this.x.drawImage(g,0,0,this.c.width,this.c.height)}}
const prog=el=>{const r=el.getBoundingClientRect();return clamp(-r.top/(r.height-innerHeight),0,1)},vis=r=>clamp((innerHeight-r.top)/(innerHeight+r.height),0,1);
const seqs=[new Seq('maca','maca',17,(T,r)=>toque?vis(r):mx*.6+vis(r)*.4,.07)];

// a rosa do logo se desenha sozinha em 2 segundos, assim que aparece; depois as pétalas se preenchem, em camadas
const l3=$('l3'),fr=$('frase'),DES=2000;let lp=calm?1:0,lf=-1,lg=9,t0=0,lx=0;
const grad=(id,a,b)=>`<linearGradient id="${id}" x1="0" y1="0" x2=".25" y2="1"><stop offset="0" stop-color="${a}"/><stop offset="1" stop-color="${b}"/></linearGradient>`;
l3.innerHTML=`<svg viewBox="-3 -3 146 146" aria-hidden="true"><defs>${grad('p1','#F6DCE1','#FDF3F5')}${grad('p2','#FDF1F3','#F3D3D9')}${grad('p3','#FCEAED','#EFC4CC')}${grad('p4','#F7DADF','#ECBDC6')}${grad('p5','#E5A9B4','#F0C8CF')}<linearGradient id="gr" x1="0" y1="0" x2="140" y2="140" gradientUnits="userSpaceOnUse"><stop offset="0" stop-color="#D995A1"/><stop offset="1" stop-color="#C67C8B"/></linearGradient><radialGradient id="ha"><stop offset="0" stop-color="#F6D9DE"/><stop offset=".55" stop-color="#FAE9EC" stop-opacity=".75"/><stop offset="1" stop-color="#FDFBFB" stop-opacity="0"/></radialGradient></defs><circle class="ha" cx="70" cy="70" r="63" fill="url(#ha)"/>`
 +CAMADAS.map((c,k)=>`<g>${c.pet.map(([i,t])=>`<path class="pt" style="--i:${k}" d="${TRACOS[i]}Z" fill="url(#${t})"/>`).join('')}${c.tr.map(i=>`<path class="so" data-i="${i}" pathLength="1" d="${TRACOS[i]}"/>`).join('')}${c.tr.map(i=>`<path class="tr${i?'':' aro'}" data-i="${i}" pathLength="1" d="${TRACOS[i]}"/>`).join('')}</g>`).join('')
 +(calm?'':[[36,74,0],[98,72,1],[76,92,2]].map(([x,y,i])=>`<g transform="translate(${x} ${y})"><g class="cai c${i}"><path d="M0 0C2.6-3.4 7.6-4.6 12.4-2.6C11.6 2 8.2 5.2 3.8 5C1.4 4.8-.6 2.6 0 0Z" fill="url(#p4)" stroke="#D08B99" stroke-width=".45"/></g></g>`).join(''))+'</svg>';
const ls=l3.firstElementChild,cam=[...ls.children].filter(g=>g.tagName=='g').slice(0,CAMADAS.length),tp=[...ls.querySelectorAll('[data-i]')].map(p=>[p,+p.dataset.i/TRACOS.length*.45]);
if(!calm)fr.parentElement.classList.add('espera');
function logo(T){const r=l3.getBoundingClientRect();if(r.bottom<0||r.top>innerHeight)return;if(!t0&&!calm&&r.top+r.height*.35<innerHeight){t0=T;acorda(DES+900)}
 if(t0&&lp<1){const x=clamp((T-t0)/DES,0,1);lp=x<.5?2*x*x:1-2*(1-x)*(1-x)}
 if(lp!=lf){lf=lp;tp.forEach(([p,a])=>{const v=clamp((lp-a)/.55,0,1);p.style.strokeDashoffset=(1-v).toFixed(4);p.style.opacity=v>0?'':0});if(lp>.86)l3.classList.add('cheia');if(lp>.12)fr.parentElement.classList.add('veio')}
 // profundidade: as camadas da frente andam um pouco mais que as de trás
 const alvo=calm?0:toque?clamp((r.top+r.height/2)/innerHeight-.5,-.5,.5):mx-.5;lx+=(alvo-lx)*.08;if(Math.abs(alvo-lx)>.002&&!calm)acorda(200);
 if(Math.abs(lx-lg)>.0015){lg=lx;ls.style.transform=`rotateY(${(lx*16).toFixed(2)}deg) rotateX(3deg)`;cam.forEach((c,i)=>c.setAttribute('transform',`translate(${(lx*CAMADAS[i].z*2.6).toFixed(3)} ${(toque?lx*CAMADAS[i].z*1.4:0).toFixed(3)})`))}}
const fs=$('passos'),fl=[...fs.children];let fp=-1;function passos(){const r=fs.getBoundingClientRect();if(r.bottom<-80||r.top>innerHeight+80)return;const y=calm?1e6:Math.round(innerHeight*.6-r.top);if(y==fp)return;fp=y;fl.forEach(l=>{l.classList.toggle('on',y>=l.offsetTop+26);l.style.setProperty('--p',clamp((y-l.offsetTop-52)/(l.offsetHeight-52),0,1).toFixed(3))})}
// tapete 3D: desenrola com o passo 1; as peças pousam nos passos 2 e 3
const TP=TAPETE,tc=$('tap'),tx=tc.getContext('2d'),ti=new Image(),TN=TP.e.length-1;let tok=false,tm=calm?1:0,tT=0,tv='';
const PC=[['co1',2,.16,1],['co2',2,.3,1],['blo',2,0,.7],['rol',3,0,.8],['bol',3,.16,2],['hal',3,.34,.7]].map(([n,f,a,q])=>({n,f,a,q,t:calm?9:0}));
obs((e,o)=>{if(e.some(x=>x.isIntersecting)){o.disconnect();ti.src='/3d/tapete.webp';ti.decode().then(()=>{tok=true;acorda()}).catch(()=>{})}},{rootMargin:'700px'}).observe(tc);
med(()=>{tc.width=Math.min(1320,tc.clientWidth*dens);tc.height=tc.width*93/132;tv='';acorda(300)}).observe(tc);
const cai=(t,q)=>{const a=.44,b=.15+.09*q,c=.16;if(t<a)return 330*(1-(t/a)**2);t-=a;if(t<b)return 26*q*4*(t/b)*(1-t/b);t-=b;return t<c?7*q*4*(t/c)*(1-t/c):0};
function tapete(T){const r=tc.getBoundingClientRect();if(!tok||r.bottom<-60||r.top>innerHeight+60)return;const dt=Math.min(.05,(T-tT)/1000);tT=T;
 let m=1,f=3;if(!calm){if(r.top>fs.getBoundingClientRect().bottom-20){const v=clamp((innerHeight*.9-r.top)/(innerHeight*.42),0,1);m=clamp(v/.6,0,1);f=v>.85?3:v>.6?2:1}else{const y=innerHeight*.6-fs.getBoundingClientRect().top;m=clamp((y-26)/(fl[1].offsetTop-10),0,1);f=fl[2].classList.contains('on')?3:fl[1].classList.contains('on')?2:1}}
 tm+=(m-tm)*(calm?1:1-Math.exp(-dt*7));if(Math.abs(m-tm)<.001)tm=m;let vivo=tm!=m;
 PC.forEach(p=>{const alvo=f>=p.f&&tm>.93,o=p.t;p.t=clamp(p.t+(alvo?dt:-dt*2),0,calm?9:1.6);if(p.t!=o)vivo=true});if(vivo)acorda(250);
 const v=tm.toFixed(4)+PC.map(p=>p.t.toFixed(3));if(v==tv)return;tv=v;
 const s=tc.width/1320,D=(n,dx=0,dy=0,al=1)=>{const q=TP.p[n];tx.globalAlpha=al;tx.drawImage(ti,q[0],q[1],q[2],q[3],q[4]+dx,q[5]+dy,q[6],q[7])};
 tx.setTransform(1,0,0,1,0,0);tx.clearRect(0,0,tc.width,tc.height);tx.setTransform(s,0,0,s,0,0);
 const peca=p=>{const t=p.t-p.a;if(t<=0)return;const h=cai(t,p.q),k=1-h/330;D(p.n+'_s',0,0,k*k);const q=TP.p[p.n],x=q[4]+q[6]/2,y=q[5]+q[7]/2;tx.save();tx.translate(x,y-h);tx.rotate((1-clamp(t/.44,0,1))*(p.f==2?-.3:.3));tx.translate(-x,-y);D(p.n,0,0,clamp(t/.14,0,1));tx.restore()};
 peca(PC[0]);peca(PC[1]);
 const j=tm*TN,i=Math.min(TN-1,Math.floor(j)),g=j-i,A=TP.e[i],B=TP.e[i+1],E=A.map((a,k)=>a+(B[k]-a)*g);
 if(tm>0){tx.save();if(tm<1){const X=y=>E[0]+(E[2]-E[0])*(y-E[1])/(E[3]-E[1]);tx.beginPath();tx.moveTo(-20,-20);tx.lineTo(X(-20),-20);tx.lineTo(X(950),950);tx.lineTo(-20,950);tx.clip()}D('mat');tx.restore()}
 if(tm<1){const n=Math.min(TN-1,Math.round(j)),C=TP.e[n];D('r'+n,(E[0]+E[2]-C[0]-C[2])/2,(E[1]+E[3]-C[1]-C[3])/2,clamp((1-tm)*25,0,1))}
 PC.slice(2).forEach(peca);tx.globalAlpha=1}
const nm=$('nm'),pe=$('ps');
function quadro(T){if(signal.aborted||!$('tf'))return;const y=scrollY;marca();
 seqs.forEach(s=>s.passo(T));logo(T);passos();tapete(T);
 if(!calm&&y<innerHeight*1.1){sx+=(mx-sx)*.06;sy+=(my-sy)*.06;const dx=sx-.5,dy=sy-.5,s=y/innerHeight;
nm.style.transform=`translate(${dx*12}px,${dy*6}px)`;pe.style.transform=`translate(${dx*-18}px,${dy*-6}px) scale(${1+s*.04})`}
 if(T<ate)requestAnimationFrame(quadro);else girando=false}
acorda(3500);
return()=>{fim.abort();vigias.forEach(v=>v.disconnect());document.documentElement.classList.remove('cta-visivel')};
};
