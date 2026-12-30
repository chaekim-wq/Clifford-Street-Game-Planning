import * as T from 'three';
import {GLTFLoader} from './GLTFLoader.js';
import {explorer} from './pilgrim.js';
import {light,finish} from './scene.js';
const c=document.getElementById('c'),q=document.getElementById('q'),task=document.getElementById('task')
const world=new T.Scene(),cam=new T.PerspectiveCamera(60,1,.045,900),renderer=new T.WebGLRenderer({canvas:c,alpha:true,antialias:true})
world.fog=new T.FogExp2(0xd6e6e9,.009)
light(world,renderer)
const hero=explorer(),ray=new T.Raycaster(),solids=[]
world.add(hero)
let pov=false,facing=0,range=3.75
task.textContent='탑과 탐험가를 불러오는 중…'
function pose(){
 const ground=z<=5?z:5+(z-5)*1.47
 hero.position.set(x,ground+.025,-y)
 const origin=new T.Vector3(x,ground+1.49,-y),v=new T.Vector3(-Math.sin(yaw)*Math.cos(pitch),-Math.sin(pitch),Math.cos(yaw)*Math.cos(pitch))
 ray.set(origin,v);ray.far=3.96
 let hit=ray.intersectObjects(solids,false)[0]
 range=hit?Math.max(.04,hit.distance-.24):3.75
 hero.visible=!pov&&range>.47
 cam.position.copy(origin)
 if(hero.visible)cam.position.addScaledVector(v,range)
 cam.lookAt(origin.clone().addScaledVector(v,-2.9).add(new T.Vector3(0,hero.visible ? .23 : 0,0)))
 renderer.render(world,cam)
}

const obs=[[36.0, 0.0, 3.4, 3.4], [33.25966317040632, 13.776603565143231, 3.4, 3.4], [25.455844122715714, 25.45584412271571, 3.4, 3.4], [13.776603565143233, 33.25966317040632, 3.4, 3.4], [2.204364238465236e-15, 36.0, 3.4, 3.4], [-13.77660356514323, 33.25966317040632, 3.4, 3.4], [-25.45584412271571, 25.455844122715714, 3.4, 3.4], [-33.25966317040632, 13.776603565143237, 3.4, 3.4], [-36.0, 4.408728476930472e-15, 3.4, 3.4], [-33.25966317040633, -13.776603565143228, 3.4, 3.4], [-25.455844122715718, -25.45584412271571, 3.4, 3.4], [-13.776603565143253, -33.25966317040631, 3.4, 3.4], [13.77660356514324, -33.25966317040632, 3.4, 3.4], [25.455844122715703, -25.455844122715718, 3.4, 3.4], [33.25966317040631, -13.776603565143255, 3.4, 3.4], [27.836973860892947, 0.0, 0.53, 0.53], [28.031236953230167, 6.909079382375171, 0.53, 0.53], [23.764380316918103, 12.472508947449437, 0.53, 0.53], [20.431146650903557, 18.100416475192265, 0.53, 0.53], [15.48439929167771, 22.43302522016368, 0.53, 0.53], [9.770050777191681, 25.761506686284623, 0.53, 0.53], [3.372977863548299, 27.778971929441568, 0.53, 0.53], [-3.337638452494534, 27.487925694518246, 0.53, 0.53], [-9.536018858386807, 25.144415232146994, 0.53, 0.53], [-14.919839043586418, 21.615118497069783, 0.53, 0.53], [-19.68262402488882, 17.43728329410024, 0.53, 0.53], [-25.490961930496628, 13.378688882994798, 0.53, 0.53], [-26.411537166611243, 6.509859240215987, 0.53, 0.53], [-28.68650120184072, -9.226282464531224e-15, 0.53, 0.53], [-26.836713456676847, -6.614655783603214, 0.53, 0.53], [-23.893910557295904, -12.54049166193776, 0.53, 0.53], [-20.457363591424183, -18.123642657757376, 0.53, 0.53], [-16.12606402948545, -23.362637081430215, 0.53, 0.53], [-9.275143386061636, -24.45654314449294, 0.53, 0.53], [10.10067278127183, -26.633285263794924, 0.53, 0.53], [16.212340422893227, -23.48763001611014, 0.53, 0.53], [20.773889957019723, -18.404060548174968, 0.53, 0.53], [24.953710966666506, -13.096717825301061, 0.53, 0.53], [27.632407569445466, -6.810776768145559, 0.53, 0.53]];
let keys={},x=0,y=-31,z=0,yaw=0,pitch=.035,drag=false,prev=0,dirty=true
const H=Math.hypot,abs=Math.abs
function level(X,Y){
let u=abs(X),v=abs(Y),r=H(X,Y)
if(z<.1&&Y<=-24.99||z===0&&r>23.32&&!(u<2.04&&Y>-25&&Y<-22)){
 if(r>41||obs.some(([a,b,w,h])=>abs(a-X)<w&&abs(b-Y)<h))return null
 if(Y<=-25||u>2.04||Y>=-22)return 0
}
if(Y<=-15&&Y>=-25&&u<1.53)return (Y+25)*.5
if(Y>=-15&&Y<-10.6&&u<1.31)return 5
if(Math.min(H(u-5,v),H(u,v-5))>6.19)return null
let onStair=X>6.27&&X<7.93
if(Y>=-3.5&&Y<=3.5&&onStair&& (z<9.7||y>=3.5||z<9.8))return 5+(Y+3.5)*4.8/7
if(z>9.65){if(u<2.7&&v<2.7)return null;
 if(X>5.36&&X<8.84&&Y>-4.12&&Y<3.79&&!(onStair&&Y>=3.5))return null
 return 9.8
}
if(X>5.57&&X<8.63&&Y>-3.79&&Y<3.89&&!(onStair&&Y<=-3.5))return null
if(H(u-2.65,v-2.65)<.55||H(u-6.2,v-6.2)<.75||H(X-3.3,Y+8.2)<1.39||X<-8.62&&v<1.86||abs(u-4.5)<1.65&&Y>6.18)return null
return 5
}
function step(X,Y){let h=level(X,Y);if(h!=null&&abs(h-z)<.12){x=X;y=Y;z=h;dirty=true}}
function move(dx,dy){step(x+dx,y);step(x,y+dy)}
function jump(k){[x,y,z,yaw,pitch]=[[0,-31,0,0,.035],[-3,-4,5,.44,.06],[0,4,9.8,Math.PI,-.28]][k];facing=hero.rotation.y=-yaw;dirty=true}
window.onkeydown=e=>{if(q.open)return;keys[e.code]=true;if(e.code==='KeyV'&&!e.repeat){pov=!pov;dirty=true}if(['Digit1','KeyR','Digit2','Digit3'].includes(e.code))jump(e.code=='Digit2'?1:e.code=='Digit3'?2:0);if(e.code=='KeyE')inspect();if(e.code=='KeyJ')journal()}
window.onkeyup=e=>keys[e.code]=false;window.onblur=()=>{keys={};drag=false}
c.onpointerdown=e=>{drag=true;c.setPointerCapture(e.pointerId)};c.onpointerup=c.onpointercancel=()=>drag=false;c.onpointermove=e=>{if(drag){yaw+=e.movementX*.005;pitch-=e.movementY*.005;dirty=true}}
window.onresize=()=>{cam.aspect=innerWidth/innerHeight;cam.updateProjectionMatrix();renderer.setPixelRatio(Math.min(1.4,devicePixelRatio));renderer.setSize(innerWidth,innerHeight);dirty=true};window.onresize()
function draw(){pose()
task.textContent=z===9.8?'03   지붕 데크   ·   E 평면도 선택':z>5?'목재 계단   ·   위쪽으로 계속 이동하세요':z===5&&y>-11?'02   내부   ·   동쪽 목재 계단의 남쪽 끝에서 올라가세요':'01   언덕 아래   ·   정면 계단을 따라 탑으로 들어가세요'
if(z===5&&y>-11){
let dx=7.1-x,dy=-4.58-y,label='계단 시작점'
if(x>6.25&&x<7.95&&y<-3.48&&y>-5.6){dy=3.5-y;label='계단 위쪽'}
else if(y>-4.1&&x<5.6){dx=3.55-x;dy=-4.58-y;label='계단 옆 통로'}
if(y>3.25&&x<3.45){dx=3.7-x;dy=4-y;label='기둥 옆 통로'}else if(y>-.5&&y<=3.25&&x<3.45){dx=3.7-x;dy=-y;label='중앙 통로'}
let k=(Math.round((Math.atan2(dx,dy)-yaw)*4/Math.PI)%8+8)%8
task.textContent='02   내부   ·   '+label+'   '+['↑','↗','→','↘','↓','↙','←','↖'][k]+'  '+H(dx,dy).toFixed(1)+' m'}
updateLesson();dirty=false}
let settle=0;function frame(t){let dt=Math.min(.06,(t-prev)/1000);prev=t;let k=a=>+!!keys[a],r=k('ArrowRight')-k('ArrowLeft'),u=k('ArrowUp')-k('ArrowDown');yaw+=r*dt*1.8;pitch=Math.max(-1.24,Math.min(pov?1.36:.31,pitch+u*dt*1.5))
let f=k('KeyW')-k('KeyS'),d=k('KeyD')-k('KeyA'),l=dt*(k('ShiftLeft')?5:2.8)/Math.max(1,H(f,d))/4
let ox=x,oy=y;if(f||d)for(let i=0;i<4;i++)move((f*Math.sin(yaw)+d*Math.cos(yaw))*l,(f*Math.cos(yaw)-d*Math.sin(yaw))*l)
let dist=H(x-ox,y-oy);if(dist>.00001)facing=Math.atan2(-(x-ox),y-oy)
 hero.animate(dist,dt,facing)
 if(dirty||r||u||dist>0||settle>0){draw();if(dist>0)settle=.45;else settle-=dt}requestAnimationFrame(frame)}
const stops=[
 ['언덕 아래','1068  ·  왕의 성','정면의 계단 양옆을 보세요. 노르만인들은 흙을 쌓아 만든 언덕을 모트(motte)라고 불렀어요. 1068년 정복왕 윌리엄이 요크에 세운 초기 성은 주로 흙과 나무로 지었어요.','지금 보는 석탑보다 먼저 이곳에 있던 것은?',['목조 탑','석조 대성당','철제 전망대'],0,'언덕은 그대로여도 그 위에 세운 건물은 시대마다 달라졌어요.'],
 ['성문','13세기  ·  돌로 다시 쌓은 탑','문 앞에서 양옆을 감싸는 석벽을 관찰하세요. 13세기 중엽 헨리 3세는 스코틀랜드와의 전쟁 가능성에 대비해 기존 탑을 대신할 석탑을 짓기로 했어요.','석탑을 새로 짓기로 한 배경은?',['관광객을 위한 전망대가 필요해서','방어 시설을 강화하려고','철도역을 만들려고'],1,'현재 남은 석탑을 보면 13세기 요크의 군사적 중요성을 짐작할 수 있어요.'],
 ['탑 내부','평면 읽기  ·  곡선의 연결','카메라를 돌려 둥근 벽들이 안쪽으로 꺾이며 만나는 곳을 세어 보세요. 벽이 만나는 지점마다 기둥을 표시해 두었어요.','위를 내려다보면 어떤 평면일까요?',['원형','사각형','사엽형'],2,'둥근 돌출부 네 개가 하나의 공간을 둘러싸요. 이런 형태를 사엽형(quatrefoil)이라고 해요.'],
 ['지붕 전망대','2022  ·  유적을 지키는 건축','오늘날 실제 탑에는 네 목재 기둥이 전망대를 받치고, 계단과 통로가 그 구조에 매달려 있어요. 중앙의 큰 사각 개구부로 햇빛과 비가 들어와요. 가운데 난간 안을 내려다보고 아래층으로 빛이 들어가는 길을 찾아보세요.','현대 설계자가 별도의 목재 구조를 세운 이유는?',['중세 전투를 재현하려고','오래된 석벽에 가는 부담을 줄이려고','모든 햇빛을 차단하려고'],1,'석벽을 보존하면서도 사람들이 지붕에서 요크를 내려다볼 수 있게 했어요.']]
const done=new Set(),panel=document.getElementById('q'),action=document.getElementById('action'),progressEl=document.getElementById('progress')
let zone=-1
function area(){return z===9.8?3:z===5&&y>=-10.6?2:z===5?1:z===0&&Math.abs(x)<6&&y<-24?0:-1}
function updateLesson(){
 zone=area()
 progressEl.textContent='탐험 수첩  '+done.size+' / 4'
 action.hidden=zone<0
 if(zone>=0)action.textContent='E   ·   '+stops[zone][0]+(done.has(zone)?' 다시 보기':' 조사하기')
 if(zone===0)task.textContent=done.has(0)?'정면 계단을 올라 성문 아래에서 멈춰 보세요.':'언덕 위의 탑을 살펴보세요.'
 if(zone===1)task.textContent=done.has(1)?'문 안으로 들어가 곡선 벽을 찾아보세요.':'성문 양옆의 돌을 관찰하세요.'
 if(zone===3)task.textContent=done.size===4?'탐험 완료  ·  수첩에서 기록을 확인하세요.':'전망대에서 옛 건축과 새 건축을 구분해 보세요.'
}
function button(t,fn){let el=document.createElement('button');el.textContent=t;el.onclick=fn;return el}
function openCard(html){keys={};drag=false;panel.innerHTML=html;if(!panel.open)panel.showModal()}
function closeBtn(){panel.append(button('탐험 계속하기',()=>panel.close()))}
function memorial(){openCard('<small>YORK  /  1190</small><h2>기억해야 할 장소</h2><p>1190년 3월, 반유대주의 폭력을 피해 요크의 유대인 공동체가 당시 목조 탑으로 피신했습니다. 군중이 탑을 포위했고 약 150명이 목숨을 잃었습니다. 오늘날 이곳은 희생자를 기억하는 장소이기도 합니다.</p><p>이 기록은 퀴즈와 점수에 포함되지 않습니다.</p>');panel.append(button('탐험 수첩',journal));closeBtn()}
function inspect(i=area()){
 if(i<0)return
 const [label,era,story,question,choices,answer,note]=stops[i]
 openCard('<small>0'+(i+1)+' / '+label+'</small><h2>'+era+'</h2><p>'+story+'</p>')
 if(i===1)panel.append(button('1190년의 기억 읽기',memorial))
 let test=button('관찰 퀴즈 풀기 →',()=>{
 openCard('<small>'+label+'</small><h2>'+question+'</h2>')
 let feedback=document.createElement('p')
 choices.forEach((v,j)=>{let el=button(v,()=>{
 if(j!==answer){feedback.textContent='다시 생각해 보세요. '+story;el.disabled=true;return}
 done.add(i);updateLesson();dirty=true
 openCard('<small>기록 완료  ·  '+done.size+' / 4</small><h2>'+v+'</h2><p>'+note+'</p><p>'+(done.size===4?'네 곳을 모두 탐험했어요!': ['계단을 끝까지 올라 성문 아래에서 E를 누르세요.','입구를 통과해 벽의 곡선을 관찰하세요.','오른쪽 나무 계단을 올라 지붕으로 가세요.','수첩에서 놓친 장소를 찾아보세요.'][i])+'</p>')
 panel.append(button('탐험 수첩',journal));closeBtn()
 });if(i===2)el.innerHTML='<svg width="66" viewBox="-5 -5 110 110" stroke="currentColor" stroke-width="5" fill="none">'+['<circle cx="50" cy="50" r="40"/>','<rect x="10" y="10" width="80" height="80"/>','<path d="M24 24 A26 26 0 0 1 76 24 A26 26 0 0 1 76 76 A26 26 0 0 1 24 76 A26 26 0 0 1 24 24Z"/>'][j]+'</svg><br>'+v;panel.append(el)})
 panel.append(feedback);closeBtn()})
 panel.append(test);closeBtn()
}
function journal(){
 openCard('<small>YORK  /  FIELD NOTES</small><h2>'+(done.size===4?'탐험 완료 · 요크의 시간 여행':'탐험 수첩 · '+done.size+' / 4')+'</h2><p>장소를 선택하면 바로 이동해요. E를 눌러 관찰하고 퀴즈를 풀어 보세요.</p>')
 stops.forEach(([name,era],i)=>{panel.append(button((done.has(i)?'✓ ':'○ ')+name+' ↗',()=>{panel.close();if(i===1){x=0;y=-13;z=5;yaw=0;pitch=0;dirty=true}else jump(i===0?0:i-1)}));if(done.has(i))panel.append(button(era+' 복습',()=>inspect(i)))})
 panel.append(button('1190년의 기억',memorial))
 panel.insertAdjacentHTML('beforeend','<p>게임 속 건물과 거리는 학습용으로 재구성한 모습입니다. 주변 도시 배치에는 현대 지리 자료를 사용했어요.</p><p>자료 · <a target="_blank" rel="noopener" href="https://www.english-heritage.org.uk/visit/places/cliffords-tower-york/history-and-stories/history/">English Heritage</a> · <a target="_blank" rel="noopener" href="https://hbarchitects.co.uk/projects/cliffords-tower">Hugh Broughton Architects</a></p>')
 closeBtn()
}
action.onclick=()=>inspect();progressEl.onclick=journal

window.yorkSky(()=>{let dir=cam.getWorldDirection(new T.Vector3());return [Math.atan2(dir.x,-dir.z),Math.asin(dir.y),Math.PI/3]})
new GLTFLoader().load('York_MVP_v05.glb',gltf=>{
 const model=gltf.scene;finish(model,renderer);world.add(model);model.updateMatrixWorld(true)
 model.traverse(o=>{if(o.isMesh&&!/^Distant|^Horizon/.test(o.name)){o.material.side=T.DoubleSide;solids.push(o)}})
 draw();requestAnimationFrame(frame)
},undefined,()=>task.textContent='모델을 불러오지 못했습니다. 페이지를 새로고침해 주세요.')
