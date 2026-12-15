(function(){
const NS='http://www.w3.org/2000/svg',IMG='assets/leaf-texture.png',D=134,NP=10;
let svg,lastW=0;
function rng(a){return function(){a|=0;a=a+0x6D2B79F5|0;let t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}}
function el(n,at,p){const e=document.createElementNS(NS,n);for(const k in at)e.setAttribute(k,at[k]);if(p)p.appendChild(e);return e}
function ep(e,W,H,r){return e==0?[r()*W,0]:e==1?[W,r()*H]:e==2?[r()*W,H]:[0,r()*H]}
function heart(L,w){return 'M0,0C'+(-w*.5)+','+(-L*.12)+' '+(-w*1.25)+','+(L*.12)+' '+(-w)+','+(L*.42)+'C'+(-w*.8)+','+(L*.72)+' '+(-w*.25)+','+(L*.9)+' 0,'+L+'C'+(w*.25)+','+(L*.9)+' '+(w*.8)+','+(L*.72)+' '+w+','+(L*.42)+'C'+(w*1.25)+','+(L*.12)+' '+(w*.5)+','+(-L*.12)+' 0,0Z'}
function build(){
  const W=innerWidth,H=innerHeight,r=rng(7),small=W<700;
  lastW=W;
  if(svg)svg.remove();
  svg=el('svg',{id:'deco',width:W,height:H,viewBox:'0 0 '+W+' '+H,'aria-hidden':'true'});
  document.body.prepend(svg);
  const defs=el('defs',{},svg);
  const rg=el('radialGradient',{id:'glow'},defs);
  el('stop',{offset:'0','stop-color':'#fff1b8','stop-opacity':.9},rg);
  el('stop',{offset:'1','stop-color':'#ffd36b','stop-opacity':0},rg);
  for(let i=0;i<NP;i++){
    const pat=el('pattern',{id:'t'+i,patternUnits:'userSpaceOnUse',width:D,height:D,patternTransform:'translate('+(-(30+r()*(D-90)))+','+(-(8+r()*(D-70)))+')'},defs);
    el('image',{href:IMG,width:D,height:D,preserveAspectRatio:'none'},pat);
  }
  // solid leaf lines crossing the whole background
  const vines=el('g',{},svg);
  const nv=small?4:7;
  for(let i=0;i<nv;i++){
    const a=Math.floor(r()*4),b=(a+2)%4,p=ep(a,W,H,r),q=ep(b,W,H,r);
    const dx=q[0]-p[0],dy=q[1]-p[1],len=Math.hypot(dx,dy),th=Math.atan2(dy,dx)*180/Math.PI;
    const nx=-dy/len,ny=dx/len,amp=4+r()*8,k=1+r()*2;
    const pt=t=>{const o=amp*Math.sin(t*Math.PI*k);return[p[0]+dx*t+nx*o,p[1]+dy*t+ny*o]};
    const N=Math.floor(len/6),pts=[];
    for(let j=0;j<=N;j++)pts.push(pt(j/N));
    el('path',{d:'M'+pts.map(s=>s[0].toFixed(1)+','+s[1].toFixed(1)).join('L'),fill:'none',stroke:'#ffd36b','stroke-width':1.2,'stroke-opacity':.85},vines);
    pts.forEach((s,j)=>{
      const dir=j%2?1:-1,L=6+r()*4.5,w=L*.42,phi=th+dir*(50+r()*30)-90;
      const lg=el('g',{transform:'translate('+s[0].toFixed(1)+','+s[1].toFixed(1)+') rotate('+phi.toFixed(0)+')'},vines);
      el('path',{d:heart(L,w),fill:'url(#t'+Math.floor(r()*NP)+')'},lg);
    });
  }
  // fairy lights
  const cfg=small?[.08,.92]:[.06,.12,.88,.94];
  cfg.forEach(fx=>{
    const x0=fx*W,len=H*(.35+r()*.5),amp=5+r()*8,k=1.5+r()*1.5,N=Math.round(len/24);
    const g=el('g',{'class':'sway'},svg);
    g.style.transformOrigin=x0+'px 0px';
    g.style.animationDuration=(5+r()*4)+'s';
    g.style.animationDelay=(-r()*6)+'s';
    const pts=[];
    for(let i=0;i<=N;i++){const t=i/N;pts.push([x0+amp*Math.sin(t*Math.PI*k),-5+t*len]);}
    el('path',{d:'M'+pts.map(s=>s[0].toFixed(1)+','+s[1].toFixed(1)).join('L'),fill:'none',stroke:'rgba(255,255,255,.4)','stroke-width':1},g);
    pts.forEach((s,j)=>{
      if(j<1)return;
      const dir=j%2?1:-1,bx=s[0]+dir*3,by=s[1]+6;
      el('line',{x1:s[0].toFixed(1),y1:s[1].toFixed(1),x2:bx.toFixed(1),y2:by.toFixed(1),stroke:'rgba(255,255,255,.4)','stroke-width':.8},g);
      el('circle',{cx:bx.toFixed(1),cy:(by+2).toFixed(1),r:13,fill:'url(#glow)','class':'tw',style:'animation-duration:'+(1.6+r()*2).toFixed(1)+'s;animation-delay:-'+(r()*3).toFixed(1)+'s'},g);
      el('ellipse',{cx:bx.toFixed(1),cy:(by+2).toFixed(1),rx:2.4,ry:4,fill:'#fff6cf'},g);
    });
  });
}
build();
let tm;addEventListener('resize',()=>{clearTimeout(tm);tm=setTimeout(()=>{if(innerWidth!==lastW)build();},200);});
})();
