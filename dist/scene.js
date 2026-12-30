import * as T from 'three';
export function light(scene,renderer){
 renderer.shadowMap.enabled=true;renderer.shadowMap.type=T.PCFSoftShadowMap
 let sun=new T.DirectionalLight(0xffe1b2,2.15);sun.position.set(-22,31,18);sun.castShadow=true
 Object.assign(sun.shadow.camera,{left:-24,right:24,bottom:-24,top:24,near:.5,far:83});sun.shadow.camera.updateProjectionMatrix()
 sun.shadow.mapSize.set(2048,2048);sun.shadow.normalBias=.035;sun.shadow.bias=-.00025
 scene.add(sun,new T.HemisphereLight(0xfff8ee,0xb4b2b4,1.52))
 for(let i of [-1,1]){let fire=new T.PointLight(0xff9245,14,6);fire.position.set(i*4.5,6.05,-6.12);scene.add(fire)}
}
export function finish(model,renderer){
 model.traverse(o=>{if(!o.isMesh)return
 let m=o.material
 if(!/^Distant|^Horizon/.test(o.name)){o.castShadow=true;o.receiveShadow=true}
 if(m.map){m.map.anisotropy=Math.min(4,renderer.capabilities.getMaxAnisotropy());if(!m.bumpMap){m.bumpMap=m.map;m.bumpScale=.055;m.needsUpdate=true}}
 })
}
