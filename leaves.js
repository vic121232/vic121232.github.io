(function(){
const NS='http://www.w3.org/2000/svg',IMG='assets/leaf-texture.png',D=134;
let svg,lastW=0;
function rng(a){return function(){a|=0;a=a+0x6D2B79F5|0;let t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}}
function el(n,at,p){const e=document.createElementNS(NS,n);for(const k in at)e.setAttribute(k,at[k]);if(p)p.appendChild(e);return e}
function build(){
  const W=innerWidth,H=innerHeight,r=rng(7),small=W<700;
  lastW=W;
  if(svg)svg.remove();
  svg=el('svg',{id:'deco',width:W,height:H,viewBox:'0 0 '+W+' '+H,'aria-hidden':'true'});
  document.body.prepend(svg);
  const defs=el('defs',{},svg);
  const xs=small?[.03,.97]:[.03,.08,.13,.87,.92,.97];
  let id=0;
  xs.forEach(fx=>{
    const x0=fx*W,len=H*(.35+r()*.5),amp=6+r()*8,k=1.5+r()*1.5,N=24;
    const g=el('g',{'class':'sway'},svg);
    g.style.transformOrigin=x0+'px 0px';
    g.style.animationDuration=(5+r()*4)+'s';
    g.style.animationDelay=(-r()*6)+'s';
    const pts=[];
    for(let i=0;i<=N;i++){const t=i/N;pts.push([x0+amp*Math.sin(t*Math.PI*k),-5+t*len]);}
    el('path',{d:'M'+pts.map(p=>p[0].toFixed(1)+','+p[1].toFixed(1)).join('L'),fill:'none',stroke:'rgba(255,255,255,.7)','stroke-width':1.4},g);
    const n=small?4:5+Math.floor(r()*3);
    for(let j=0;j<n;j++){
      const p=pts[Math.round((j+1)/(n+1)*N)];
      const L=(small?34:50)+r()*(small?20:38),w=L*.32,dir=j%2?1:-1,ang=dir*(25+r()*35);
      const pid='t'+(id++);
      const pat=el('pattern',{id:pid,patternUnits:'userSpaceOnUse',width:D,height:D,patternTransform:'translate('+(-w-r()*(D-2*w))+','+(-r()*(D-L))+')'},defs);
      el('image',{href:IMG,width:D,height:D,preserveAspectRatio:'none'},pat);
      const lg=el('g',{transform:'translate('+p[0].toFixed(1)+','+p[1].toFixed(1)+') rotate('+ang.toFixed(1)+')'},g);
      el('path',{d:'M0,0C'+w+','+L*.25+' '+w*.9+','+L*.8+' 0,'+L+'C'+(-w*.9)+','+L*.8+' '+(-w)+','+L*.25+' 0,0Z',fill:'url(#'+pid+')',stroke:'rgba(255,255,255,.55)','stroke-width':.8},lg);
      el('path',{d:'M0,0L0,'+L*.9,fill:'none',stroke:'rgba(255,255,255,.35)','stroke-width':.8},lg);
      el('circle',{cx:0,cy:0,r:2,fill:'#fff'},lg);
    }
  });
}
build();
let tm;addEventListener('resize',()=>{clearTimeout(tm);tm=setTimeout(()=>{if(innerWidth!==lastW)build();},200);});
})();
