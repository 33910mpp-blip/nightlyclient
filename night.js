const c=document.querySelector('canvas'),g=c.getContext('2d')
function draw(){
let seed=72,r=()=> (seed=seed*16807%2147483647)/2147483647
const mobile=c.clientWidth<=720,H=c.height=360,W=c.width=Math.round(H*c.clientWidth/c.clientHeight),x0=Math.floor(W*(mobile?.67:.765)),y0=mobile?83:111,R=mobile?21:33,L=mobile?173:252
function box(x,y,w,h,col){g.fillStyle=col;g.fillRect(Math.floor(x),Math.floor(y),Math.ceil(w),Math.ceil(h))}
let sky=g.createLinearGradient(0,0,0,L)
;['#070921','#19154a','#53368c','#b475cc','#ffb197'].forEach((v,i)=>sky.addColorStop(i/4,v))
box(0,0,W,H,sky)
let glow=g.createRadialGradient(x0,y0,0,x0,y0,R*4)
glow.addColorStop(0,'#ffe3ffbb');glow.addColorStop(.4,'#c79cff55');glow.addColorStop(1,'#8866ff00');box(0,0,W,L,glow)
for(let i=0;i<W*.8;i++){
let x=r()*W,y=r()*L*.82
box(x,y,1,1,'rgba(255,244,255,'+r()+')')
if(r()<.05){box(x-2,y,5,1,'#fffaffaa');box(x,y-2,1,5,'#fffaffaa')}
}
for(let j of [.52,.89])for(let i=0;i<32;i++)box(j*W-i,55+i*.51,2,1,'rgba(230,216,255,'+(1-i/32)+')')
for(let y=-R;y<=R;y++){let d=Math.round(Math.sqrt(R*R-y*y));box(x0-d,y0+y,d*2,1,y>R*.65?'#ffe2ef':'#fff4ed')}
for(let i=0;i<35;i++){
let x=r()*W,y=L*(.5+r()*.37)
for(let j=0;j<12;j++)box(x+r()*63,y-r()*7,5+r()*39,1+r()*2,'#ffb6e427')
}
function pine(x,y,h,col){
box(x-1,y-h,2,h,col)
for(let k=3;k<h*.9;k+=2){let w=Math.floor(k*(.14+r()*.14));box(x-w,y-h+k,w*2+1,2,col)}
}
;['#74509b','#49377d','#2b235a','#161639'].forEach((col,i)=>{
let noise=0
for(let x=0;x<W;x++){
noise=noise*.91+r()*4-2
let d=Math.abs(x-x0),y=L-55+i*16+Math.sin(x*.042+i*9)*13+Math.cos(x*.116+i)*4+noise+40*Math.exp(-d/45)-Math.min(35,d*.13)
box(x,Math.min(L-1,y),1,L-y+2,col)
if(i>1&&r()<.32)pine(x,Math.min(L,y+3),4+r()*(i==3?23:9),col)
}})
for(let y=L;y<H;y++){
let k=y-L
g.drawImage(c,0,L-1-k, W,1,Math.floor((r()-.5)*12),y,W,1)
box(0,y,W,1,'#6655ae88')
for(let i=0;i<W/20;i++)box(r()*W,y,2+r()*22,1,r()<.5?'#110e4244':'#c498ef44')
box(x0+(r()-.5)*(45+k*.45)-8,y,r()*26,1,'#ffcfeb88')
}
for(let x=0;x<W;x++){
let d=Math.abs(x-x0),y=H+21-d*.47+6*Math.sin(x*.07)
box(x,y,1,H,'#0b0b25')
if(r()<.095)pine(x,y+5,10+r()*Math.min(117,d*.85),'#0b0b25')
}
}
draw();addEventListener('resize',draw)
