const stops=[
 ['언덕 아래','1068  ·  왕의 성','정면의 계단 양옆을 보세요. 노르만인들은 흙을 쌓아 만든 언덕을 모트(motte)라고 불렀어요. 1068년 정복왕 윌리엄이 요크에 세운 초기 성은 주로 흙과 나무로 지었어요.','지금 보는 석탑보다 먼저 이곳에 있던 것은?',['목조 탑','석조 대성당','철제 전망대'],0,'언덕은 그대로여도 그 위에 세운 건물은 시대마다 달라졌어요.'],
 ['성문','13세기  ·  돌로 다시 쌓은 탑','문 앞에서 양옆을 감싸는 석벽을 관찰하세요. 13세기 중엽 헨리 3세는 스코틀랜드와의 전쟁 가능성에 대비해 기존 탑을 대신할 석탑을 짓기로 했어요.','석탑을 새로 짓기로 한 배경은?',['관광객을 위한 전망대가 필요해서','방어 시설을 강화하려고','철도역을 만들려고'],1,'현재 남은 석탑을 보면 13세기 요크의 군사적 중요성을 짐작할 수 있어요.'],
 ['탑 내부','평면 읽기  ·  곡선의 연결','카메라를 돌려 둥근 벽들이 안쪽으로 꺾이며 만나는 곳을 세어 보세요. 벽이 만나는 지점마다 기둥을 표시해 두었어요.','위를 내려다보면 어떤 평면일까요?',['원형','사각형','사엽형'],2,'둥근 돌출부 네 개가 하나의 공간을 둘러싸요. 이런 형태를 사엽형(quatrefoil)이라고 해요.'],
 ['지붕 전망대','2022  ·  유적을 지키는 건축','오늘날 실제 탑에는 네 목재 기둥이 전망대를 받치고, 계단과 통로가 그 구조에 매달려 있어요. 중앙의 큰 사각 개구부로 햇빛과 비가 들어와요. 게임에서는 이동을 위해 바닥을 단순화했어요.','현대 설계자가 별도의 목재 구조를 세운 이유는?',['중세 전투를 재현하려고','오래된 석벽에 가는 부담을 줄이려고','모든 햇빛을 차단하려고'],1,'석벽을 보존하면서도 사람들이 지붕에서 요크를 내려다볼 수 있게 했어요.']]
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
window.yorkSky(()=>[yaw,pitch,2*Math.atan(1/1.41)])
