import * as T from 'three';
import {OrbitControls} from './OrbitControls.js';
import {GLTFLoader} from './GLTFLoader.js';
const status=document.querySelector('#status'),dl=document.querySelector('#dl'),nav=document.querySelectorAll('nav button'),views=document.querySelectorAll('footer button');
const scene=new T.Scene(),cam=new T.PerspectiveCamera(49,1,.05,1200);
scene.background=null;scene.fog=new T.FogExp2(0xdce6e6,.008);
const renderer=new T.WebGLRenderer({antialias:true,alpha:true});document.body.append(renderer.domElement);
const orbit=new OrbitControls(cam,renderer.domElement);
const render=()=>renderer.render(scene,cam);
orbit.addEventListener('change',render);
const sun=new T.DirectionalLight(0xffebca,2.25);sun.position.set(-15,23,17);
scene.add(sun,new T.HemisphereLight(0xfff6ea,0xded7c7,1.9));
const fill=new T.PointLight(0xffcc91,44,15);fill.position.set(-3,8,3);scene.add(fill);
const presets=[[13,7,37,0,6,0],[-2,6.7,9,0,7,0],[0,42,.1,0,9,0],[128,265,295,0,0,0]];
function view(i){let a=presets[i].slice();if(innerWidth<700&&i!==1)for(let j=0;j<3;j++)a[j]*=1.55;
cam.position.fromArray(a);orbit.target.fromArray(a,3);orbit.maxDistance=i===1?10.7:820;orbit.minDistance=.35;orbit.maxPolarAngle=i===1?1.72:1.565;scene.fog.density=i===3?.001:.008;views.forEach((b,j)=>b.classList.toggle('on',j===i));orbit.update();render()}
views.forEach((b,i)=>b.onclick=()=>view(i));
onresize=()=>{cam.aspect=innerWidth/innerHeight;cam.updateProjectionMatrix();renderer.setPixelRatio(Math.min(devicePixelRatio,1.6));renderer.setSize(innerWidth,innerHeight);render()};onresize();view(0);
let current,seq=0;const cache=[],loader=new GLTFLoader();
async function load(i){let token=++seq;status.textContent='3D 모델을 불러오는 중…';try{
cache[i]??=(await loader.loadAsync(i?'blender.glb':'York_MVP_v03.glb')).scene;
if(token!==seq)return;if(current)scene.remove(current);current=cache[i];scene.add(current);nav.forEach((b,j)=>b.classList.toggle('on',j===i));dl.href='York_MVP_v03.'+(i?'blend':'glb');status.textContent=i?'BLEND  /  표시 메시를 GLB로 변환한 미리보기':'GLB  /  Clifford’s Tower · v03';render()
}catch(e){status.textContent='모델을 열지 못했습니다. 원본을 다운로드해 주세요.';console.error(e)}}
nav.forEach((b,i)=>b.onclick=()=>load(i));load(0)
window.yorkSky(()=>{let d=cam.getWorldDirection(new T.Vector3());return [Math.atan2(d.x,-d.z),Math.asin(d.y),cam.fov*Math.PI/180]})
