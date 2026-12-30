import * as T from 'three';
export function explorer(){
 const root=new T.Group(), materials={}
 function joint(p,x,y,z){let g=new T.Group();p.add(g);g.position.set(x,y,z);return g}
 function part(p,geo,c,x,y,z){let o=new T.Mesh(geo,materials[c]??=new T.MeshStandardMaterial({color:c,roughness:.81}));p.add(o);o.position.set(x,y,z);o.castShadow=true;o.receiveShadow=true;return o}
 function oval(p,c,x,y,z,w,h,d){let o=part(p,new T.SphereGeometry(1,20,14),c,x,y,z);o.scale.set(w,h,d);return o}
 function cone(p,c,x,y,z,top,bot,h,d=1){let o=part(p,new T.CylinderGeometry(top,bot,h,24),c,x,y,z);o.scale.z=d;return o}
 const coat=0x1a5555,hood=0x206865,hem=0xc79953,boot=0x392721,belt=0x693926,skin=0xb57b58,pants=0x35343e
 const body=joint(root,0,.87,0),legs=[],arms=[]
 cone(body,coat,0,.27,0,.228,.154,.435,.68)
 cone(body,coat,0,-.008,0,.16,.237,.25,.75)
 cone(body,hem,0,-.131,0,.235,.238,.017,.75)
 cone(body,boot,0,.12,0,.18,.18,.077,.78)
 part(body,new T.BoxGeometry(.077,.062,.03),hem,0,.12,-.14)
 oval(body,hood,0,.47,0,.294,.125,.203)
 oval(body,hood,0,.554,.06,.217,.11,.201)
 const head=joint(body,0,.68,0)
 oval(head,hood,0,.015,.023,.162,.205,.164)
 oval(head,boot,0,.013,-.094,.132,.158,.091)
 oval(head,skin,0,-.018,-.125,.109,.128,.081)
 oval(head,skin,0,-.027,-.202,.022,.032,.021)
 for(let s of [-1,1]){
  oval(head,0x261914,s*.046,.001,-.201,.012,.009,.007)
  let a=joint(body,.225*s,.413,0),e=joint(a,0,-.285,0)
  arms.push([a,e]);a.rotation.z=s*.12
  oval(a,coat,0,-.122,0,.083,.186,.088);cone(e,coat,0,-.10,0,.071,.052,.252);cone(e,belt,0,-.212,0,.059,.053,.104)
  oval(e,boot,0,-.29,0,.052,.082,.061)
  let l=joint(root,s*.104,.863,0),k=joint(l,0,-.391,0),f=joint(k,0,-.383,0)
  legs.push([l,k,f]);cone(l,pants,0,-.19,0,.102,.075,.41);oval(k,pants,0,0,0,.076,.082,.082)
  cone(k,boot,0,-.213,0,.084,.06,.344);cone(k,belt,0,-.07,0,.094,.089,.07);oval(f,boot,0,-.024,-.046,.08,.069,.15)
  oval(f,0x251b19,0,-.07,-.05,.082,.022,.153)
 }
 const bag=joint(body,.074,.205,.174);bag.rotation.z=-.12
 part(bag,new T.BoxGeometry(.265,.21,.114),belt,0,0,0)
 oval(bag,0x985132,0,.038,.046,.15,.092,.043)
 part(bag,new T.BoxGeometry(.038,.098,.016),boot,0,0,.089)
 part(bag,new T.BoxGeometry(.035,.029,.017),hem,0,-.021,.104)
 part(body,new T.BoxGeometry(.041,.41,.035),belt,-.091,.366,.161).rotation.z=.66
 const roll=cone(bag,0xe0c396,0,.13,.01,.043,.043,.325);roll.rotation.z=Math.PI/2
 for(let i of [-1,1])cone(bag,boot,i*.1,.13,.01,.046,.046,.022).rotation.z=Math.PI/2
 let phase=0,weight=0
 root.animate=(distance,dt,heading)=>{
 phase+=distance*4.65;weight+=(Number(distance>.0001)-weight)*(1-Math.exp(-16*dt))
 let da=heading-root.rotation.y;root.rotation.y+=Math.atan2(Math.sin(da),Math.cos(da))*(1-Math.exp(-15*dt))
 body.position.y=.87+weight*.032*Math.sin(2*phase);body.rotation.y=.1*weight*Math.sin(phase)
 for(let i=0;i<2;i++){let t=phase+i*Math.PI,s=Math.sin(t)*weight,bend=Math.max(0,Math.cos(t))*weight
 let [a,e]=arms[i],[l,k,f]=legs[i];a.rotation.x=-s*.56;e.rotation.x=.26+.28*bend
 l.rotation.x=s*.54+.34*bend;k.rotation.x=-.8*bend;f.rotation.x=-l.rotation.x-k.rotation.x*.76}
 }
 return root
}
