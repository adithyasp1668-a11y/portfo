(()=>{
const c=document.querySelector('canvas'),g=c.getContext('2d'),cursor=document.querySelector('#cursor'),{sin,cos,PI}=Math,T=2*PI,reduce=matchMedia('(prefers-reduced-motion:reduce)').matches
let w,h,s,X,Y,a=0,b=0,drag=false,last=0,stars=[]
function resize(){
w=c.clientWidth;h=c.clientHeight
let d=Math.min(devicePixelRatio,1.6);c.width=w*d;c.height=h*d;g.setTransform(d,0,0,d,0,0)
X=w*(w<=700?.5:.742);Y=w<=700?h-w*.47-65:h*.5;s=w<=700?w*.114:Math.min(w*.063,h*.099)
stars=Array.from({length:w*h/1250},()=>[Math.random()*w,Math.random()*h,Math.random()**4*1.6+.28])
}
resize();new ResizeObserver(resize).observe(c)
onpointermove=e=>{
if(e.pointerType==='mouse'){cursor.style.cssText='display:block;left:'+e.clientX+'px;top:'+e.clientY+'px';cursor.classList.toggle('big',!!e.target.closest('a,button'))}
if(drag){a+=e.movementX*.009;b+=e.movementY*.009}
}
document.onmouseleave=()=>cursor.style.display='none'
c.onpointerdown=e=>{drag=true;c.setPointerCapture(e.pointerId)}
c.onlostpointercapture=()=>drag=false
function point(t){let r=2.1+.94*cos(3*t);return [r*cos(2*t),r*sin(2*t),1.22*sin(3*t)]}
let mesh=[]
for(let i=0;i<380;i++){
let t=i*T/380,[x,y,z]=point(t),[u,v,k]=point(t+.001)
u-=x;v-=y;k-=z;let l=Math.hypot(u,v,k),m=Math.hypot(u,v)
mesh.push(Array.from({length:64},(_,j)=>{
let f=j*T/64+t*4,r=.78+.065*cos(f*6-t*9),p=r*cos(f),q=r*sin(f)
return [x-p*v/m-q*k*u/m/l,y+p*u/m-q*k*v/m/l,z+q*m/l]
}))
}
function draw(time){
requestAnimationFrame(draw)
if(time-last<32||scrollY>h)return
last=time
let t=reduce?0:time*.00016,A=a+.32+.55*sin(t),B=b+.35*cos(t*.83),C=-.52+t*.22
g.clearRect(0,0,w,h)
for(let [x,y,r] of stars){g.fillStyle='rgba(255,180,120,'+(.32+.25*sin(x+t*6))+')';g.fillRect(x,y,r,r)}
g.save();g.translate(X,Y);g.rotate(C)
let glow=g.createRadialGradient(0,0,0,0,0,s*5)
glow.addColorStop(0,'#ff48002e');glow.addColorStop(1,'#ff510000');g.fillStyle=glow;g.fillRect(-s*5,-s*5,s*10,s*10)
let rows=mesh.map(row=>row.map(([x,y,z])=>{
let u=x*cos(A)-z*sin(A),v=z*cos(A)+x*sin(A),k=y*sin(B)+v*cos(B),d=s*12/(12-k)
return [u*d,(y*cos(B)-v*sin(B))*d,k]
}))
let order=rows.map((r,i)=>[i,r[0][2]+r[32][2]]).sort((a,b)=>a[1]-b[1])
for(let [i,z] of order){
let r=rows[i],n=rows[(i+1)%rows.length]
g.beginPath()
for(let [x,y] of r)g.lineTo(x,y)
g.closePath();g.fillStyle='#200b05';g.fill()
for(let j=0;j<64;j++){
let [x,y,k]=r[j],[u,v]=n[j],f=(k-z/2)/.8
if(f<-.18)continue
let light=25+20*f+9*k+14*sin(j*.59)+10*cos(i*.08+j*.2)
g.strokeStyle='hsl('+(14+light*.14)+' 100% '+Math.max(12,light)+'%)'
g.lineWidth=j%5===0?1.65:.85
g.beginPath();g.moveTo(x,y);g.lineTo(u+(u-x)*.14,v+(v-y)*.14);g.stroke()
if((i+j*7)%11===0){g.fillStyle='#ffeac5';g.fillRect(x,y,1.4,1.4)}
}
}
g.restore()
}
requestAnimationFrame(draw)
})()
