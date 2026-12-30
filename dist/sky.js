window.yorkSky=function(view){
 const sky=document.createElement('canvas'),ctx=sky.getContext('2d')
 sky.style.cssText='position:fixed;inset:0;width:100%;height:100%;pointer-events:none;z-index:0'
 document.body.prepend(sky)
 let last=-100,seed=241;const rand=()=>((seed=seed*16807%2147483647)/2147483647)
 const clouds=Array.from({length:22},(_,i)=>{
 let image=document.createElement('canvas');image.width=490;image.height=190
 let p=image.getContext('2d')
 for(let j=0;j<52;j++){
 let x=75+340*rand(),s=(.35+Math.sin((x-75)/340*Math.PI))*(16+rand()*34),y=143-s*rand()*1.3
 let gr=p.createLinearGradient(0,y-s,0,y+s);gr.addColorStop(0,'#fffdf2');gr.addColorStop(.72,'#f7f6ed');gr.addColorStop(1,'#d9e3e6')
 p.fillStyle=gr;p.beginPath();p.ellipse(x,y,s*1.31,s,0,0,7);p.fill()
 }
 return [image,i*.2856,.09+rand()*.42,.22+rand()*.44]})
 function tick(ms){requestAnimationFrame(tick);if(ms-last<42)return;last=ms
 let [yaw,pitch,fov]=view(),w=innerWidth,h=innerHeight,t=ms/1000
 if(sky.width!==w||sky.height!==h){sky.width=w;sky.height=h}
 let f=h*.5/Math.tan(fov/2),base=h*.5+f*Math.tan(Math.max(-1.3,Math.min(1.3,pitch)))
 let grad=ctx.createLinearGradient(0,base-1.25*h,0,base+.09*h)
 grad.addColorStop(0,'#3272ae');grad.addColorStop(.59,'#7bbce0');grad.addColorStop(.9,'#f7e8c9');grad.addColorStop(1,'#dce6e6');ctx.fillStyle=grad;ctx.fillRect(0,0,w,h)
 function project(a,b,fn){let d=a-yaw,k=Math.cos(d)*Math.cos(pitch)+Math.tan(b)*Math.sin(pitch);if(k<.3)return;fn(w/2+f*Math.sin(d)/k,h/2-f*(Math.tan(b)*Math.cos(pitch)-Math.cos(d)*Math.sin(pitch))/k,f/k)}
 project(.63,.46,(x,y,r)=>{let g=ctx.createRadialGradient(x,y,0,x,y,.31*r);g.addColorStop(0,'#fffcea');g.addColorStop(.11,'#fffde5');g.addColorStop(.12,'#ffeab885');g.addColorStop(1,'#fff0ce00');ctx.fillStyle=g;ctx.fillRect(0,0,w,h)})
 ctx.globalAlpha=.83
 for(let [image,a,b,s] of clouds)project(a+.0025*t,b,(x,y,r)=>ctx.drawImage(image,x-r*s/2,y-r*s*.22,r*s,r*s*.39))
 ctx.globalAlpha=1
 for(let j=0;j<6;j++)for(let i=0;i<5;i++)project(j*1.047-.42+t*.044-i*.061,.41+.046*Math.sin(j+t*.4+i*1.3)-.018*i,(x,y,r)=>{
 let s=r*(.009+i*.0016),v=s*(.48*Math.sin(5*t+i*2)-.27);ctx.beginPath();ctx.moveTo(x-s,y+v);ctx.quadraticCurveTo(x-s*.44,y-s*.36,x,y);ctx.quadraticCurveTo(x+s*.48,y-s*.36,x+s,y+v);ctx.strokeStyle='#283e50';ctx.lineWidth=Math.max(1,s*.15);ctx.stroke()})
 }requestAnimationFrame(tick)
}
