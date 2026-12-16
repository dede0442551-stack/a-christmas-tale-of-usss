import * as THREE from 'https://cdn.jsdelivr.net/npm/three@0.160.0/build/three.module.js';

export function createWorld(container){
 const scene=new THREE.Scene();scene.background=new THREE.Color(0x142544);scene.fog=new THREE.Fog(0x263e63,28,78);
 const camera=new THREE.PerspectiveCamera(58,1,.1,120);camera.position.set(0,8,13);
 const renderer=new THREE.WebGLRenderer({antialias:true,alpha:false});renderer.setPixelRatio(Math.min(devicePixelRatio,2));renderer.shadowMap.enabled=true;renderer.shadowMap.type=THREE.PCFSoftShadowMap;renderer.outputColorSpace=THREE.SRGBColorSpace;container.appendChild(renderer.domElement);
 scene.add(new THREE.HemisphereLight(0xe8f5ff,0x355344,2));
 const sun=new THREE.DirectionalLight(0xffe7bd,2.5);sun.position.set(-7,14,8);sun.castShadow=true;scene.add(sun);
 const ground=new THREE.Mesh(new THREE.PlaneGeometry(100,100),new THREE.MeshStandardMaterial({color:0xe3eee0,roughness:1}));ground.rotation.x=-Math.PI/2;ground.position.y=-.12;ground.receiveShadow=true;scene.add(ground);
 // Moonlit sky, stars and flowing aurora
 const moon=new THREE.Mesh(new THREE.SphereGeometry(2.1,24,20),new THREE.MeshBasicMaterial({color:0xfff1c8}));
 moon.position.set(13,17,-28);scene.add(moon);
 const moonGlow=new THREE.PointLight(0x9edfff,95,65);moonGlow.position.copy(moon.position);scene.add(moonGlow);
 const starPositions=[];for(let i=0;i<520;i++){starPositions.push((Math.random()-.5)*100,8+Math.random()*35,-42+Math.random()*35)}
 const starGeo=new THREE.BufferGeometry();starGeo.setAttribute('position',new THREE.Float32BufferAttribute(starPositions,3));
 const stars=new THREE.Points(starGeo,new THREE.PointsMaterial({color:0xe7f7ff,size:.16,transparent:true,opacity:.9}));
 scene.add(stars);
 function auroraRibbon(color,offset){const verts=[],indices=[];for(let i=0;i<=48;i++){const x=-30+i*1.25;const y=13+Math.sin(i*.22+offset)*1.8+Math.sin(i*.09)*1.1;verts.push(x,y,-31,x,y+2.8+Math.sin(i*.18)*.6,-31);if(i<48){const n=i*2;indices.push(n,n+1,n+2,n+1,n+3,n+2)}}const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(verts,3));g.setIndex(indices);g.computeVertexNormals();const m=new THREE.Mesh(g,new THREE.MeshBasicMaterial({color,transparent:true,opacity:.17,side:THREE.DoubleSide,depthWrite:false,blending:THREE.AdditiveBlending}));scene.add(m);return m}
 const aurora1=auroraRibbon(0x63ffd0,0),aurora2=auroraRibbon(0x8e9cff,2.4);
 // A tiny snowy village around the forest
 function cabin(x,z,scale=1){const g=new THREE.Group();const base=new THREE.Mesh(new THREE.BoxGeometry(2.5*scale,1.7*scale,2*scale),mat(0x76566a));base.position.y=.85*scale;g.add(base);const roof=new THREE.Mesh(new THREE.ConeGeometry(1.95*scale,1.35*scale,4),mat(0x263b58));roof.rotation.y=Math.PI/4;roof.position.y=2.25*scale;g.add(roof);const door=new THREE.Mesh(new THREE.BoxGeometry(.48*scale,.95*scale,.08*scale),mat(0x3d2b37));door.position.set(0,.48*scale,1.04*scale);g.add(door);const winMat=new THREE.MeshBasicMaterial({color:0xffdf91});for(const wx of [-.72,.72]){const w=new THREE.Mesh(new THREE.BoxGeometry(.38*scale,.42*scale,.07*scale),winMat);w.position.set(wx,1.05*scale,1.04*scale);g.add(w)}g.position.set(x,0,z);scene.add(g)}
 cabin(-12,-8,1.25);cabin(12,-12,1.1);cabin(-14,5,.9);
 // Snowy archway entrance
 const archMat=mat(0x274e53);for(const side of [-1,1]){const post=new THREE.Mesh(new THREE.CylinderGeometry(.22,.3,4.5,8),archMat);post.position.set(side*3,2.2,8);scene.add(post)}
 const arch=new THREE.Mesh(new THREE.TorusGeometry(3,.22,10,32,Math.PI),gold);arch.rotation.z=Math.PI;arch.position.set(0,4.1,8);scene.add(arch);
 const mat=(c,r=.8)=>new THREE.MeshStandardMaterial({color:c,roughness:r});
 const green=mat(0x1d5546),dark=mat(0x174437),snow=mat(0xf4f7f2),red=mat(0xb94b55),gold=mat(0xf2c96d),pink=mat(0xff8fb1),black=mat(0x302a2b);
 function tree(x,z,s=1){const trunk=new THREE.Mesh(new THREE.CylinderGeometry(.16*s,.22*s,.8*s,7),mat(0x76503b));trunk.position.set(x,.35*s,z);scene.add(trunk);for(let i=0;i<3;i++){const cone=new THREE.Mesh(new THREE.ConeGeometry((1.15-i*.22)*s,1.65*s,8),green);cone.position.set(x,(1.15+i*.67)*s,z);cone.castShadow=true;scene.add(cone)}const star=new THREE.Mesh(new THREE.OctahedronGeometry(.23*s),gold);star.position.set(x,3.25*s,z);scene.add(star);for(let i=0;i<8;i++){const bulb=new THREE.Mesh(new THREE.SphereGeometry(.075*s,8,8),i%2?gold:pink);const a=i*Math.PI/4;bulb.position.set(x+Math.cos(a)*(.65*s),(.8+(i%3)*.62)*s,z+Math.sin(a)*(.65*s));scene.add(bulb)}}
 for(let i=0;i<22;i++){const x=(Math.random()-.5)*34,z=(Math.random()-.5)*34;if(Math.abs(x)>4||Math.abs(z)>4)tree(x,z,.65+Math.random()*.55)}
 // Central decorated Christmas tree
 tree(-4,-5,1.65);
 // Snowy hills
 for(let i=0;i<14;i++){const hill=new THREE.Mesh(new THREE.SphereGeometry(2+Math.random()*2,12,8),snow);hill.scale.y=.35;hill.position.set((Math.random()-.5)*42,-.4,(Math.random()-.5)*42);scene.add(hill)}
 function animal(x,z,fur,earColor){const g=new THREE.Group();const body=new THREE.Mesh(new THREE.SphereGeometry(.58,18,14),mat(fur));body.scale.set(.85,1,.72);body.position.y=.7;body.castShadow=true;g.add(body);const head=new THREE.Mesh(new THREE.SphereGeometry(.48,18,14),mat(fur));head.position.set(0,1.42,.05);head.castShadow=true;g.add(head);for(const ex of [-.25,.25]){const ear=new THREE.Mesh(new THREE.SphereGeometry(.19,12,10),mat(fur));ear.scale.set(.72,1.45,.65);ear.position.set(ex,1.85,.02);g.add(ear);const inner=new THREE.Mesh(new THREE.SphereGeometry(.11,10,8),mat(earColor));inner.scale.set(.7,1.2,.4);inner.position.set(ex,1.86,.14);g.add(inner);const eye=new THREE.Mesh(new THREE.SphereGeometry(.045,8,8),black);eye.position.set(ex*.7,1.47,.46);g.add(eye)}const nose=new THREE.Mesh(new THREE.SphereGeometry(.065,8,8),pink);nose.position.set(0,1.32,.5);g.add(nose);const scarf=new THREE.Mesh(new THREE.TorusGeometry(.37,.08,8,18),mat(0xc65362));scarf.rotation.x=Math.PI/2;scarf.position.y=1.02;g.add(scarf);g.position.set(x,0,z);scene.add(g);return g}
 const player=animal(0,3,0xf4eee2,0xf2a8bd);const friend=animal(2,1,0xd5b8a2,0xf0a0b0);friend.scale.setScalar(.88);
 // Heart collectibles
 const hearts=[];const heartMat=mat(0xff77a5,.35);
 function makeHeart(x,z){const group=new THREE.Group();const a=new THREE.Mesh(new THREE.SphereGeometry(.18,12,10),heartMat);a.position.set(-.1,.08,0);a.scale.set(1,1.1,.55);const b=a.clone();b.position.x=.1;group.add(a,b);const tip=new THREE.Mesh(new THREE.ConeGeometry(.18,.25,4),heartMat);tip.rotation.z=Math.PI;tip.position.set(0,-.12,0);group.add(tip);group.position.set(x,.9,z);scene.add(group);hearts.push(group)}
 [[-5,4],[-1,-2],[5,4],[7,-5],[-7,-7],[3,-9],[9,2],[-9,1]].forEach(p=>makeHeart(...p));
 // Hidden present
 const gift=new THREE.Group();const cube=new THREE.Mesh(new THREE.BoxGeometry(.8,.7,.8),red);cube.position.y=.4;gift.add(cube);const lid=new THREE.Mesh(new THREE.BoxGeometry(.9,.16,.9),gold);lid.position.y=.82;gift.add(lid);const ribbon=new THREE.Mesh(new THREE.BoxGeometry(.13,.88,.84),gold);ribbon.position.y=.45;gift.add(ribbon);gift.position.set(8,.05,-9);scene.add(gift);
 // Obby route: floating snowy stepping stones
 const pads=[];for(let i=0;i<5;i++){const pad=new THREE.Mesh(new THREE.BoxGeometry(1.8,.35,1.8),i%2?snow:mat(0x9bcbd1));pad.position.set(-2+i*1.15,.15,-12-i*1.25);pad.castShadow=true;pad.receiveShadow=true;scene.add(pad);pads.push(pad)}
 // Decorative lanterns
 for(let i=0;i<8;i++){const x=(i%4)*5-8,z=Math.floor(i/4)*-9-2;const pole=new THREE.Mesh(new THREE.CylinderGeometry(.05,.08,2,8),mat(0x57483a));pole.position.set(x,1,z);scene.add(pole);const lamp=new THREE.Mesh(new THREE.SphereGeometry(.2,12,10),gold);lamp.position.set(x,2.1,z);scene.add(lamp)}
 const keys={};let jump=0,vy=0,activeMission=1,heartCount=0,gotGift=false,obbyStep=0;const clock=new THREE.Clock();
 function setMission(n){activeMission=n;if(n===2){player.position.set(-2,0,-10)}else if(n===3){player.position.set(0,0,2)}else if(n===1){player.position.set(0,0,3)}}
 function jumpNow(){if(player.position.y<.08){vy=6.7}}
 function key(e,down){const k=e.key.toLowerCase();if(['arrowup','arrowdown','arrowleft','arrowright',' '].includes(k))e.preventDefault();keys[k]=down;if(down&&k===' ')jumpNow()}
 window.addEventListener('keydown',e=>key(e,true));window.addEventListener('keyup',e=>key(e,false));
 document.querySelectorAll('[data-move]').forEach(btn=>{const k={forward:'w',back:'s',left:'a',right:'d'}[btn.dataset.move];btn.addEventListener('pointerdown',e=>{e.preventDefault();keys[k]=true});['pointerup','pointercancel','pointerleave'].forEach(ev=>btn.addEventListener(ev,()=>keys[k]=false))});
 document.getElementById('jump-btn')?.addEventListener('pointerdown',e=>{e.preventDefault();jumpNow()});
 function resize(){const w=container.clientWidth||800,h=container.clientHeight||600;camera.aspect=w/h;camera.updateProjectionMatrix();renderer.setSize(w,h,false)}new ResizeObserver(resize).observe(container);resize();
 function tick(){requestAnimationFrame(tick);const dt=Math.min(clock.getDelta(),.04),t=clock.elapsedTime;let dx=0,dz=0;if(keys.w||keys.arrowup)dz-=1;if(keys.s||keys.arrowdown)dz+=1;if(keys.a||keys.arrowleft)dx-=1;if(keys.d||keys.arrowright)dx+=1;const len=Math.hypot(dx,dz)||1;player.position.x+=dx/len*dt*4.5;player.position.z+=dz/len*dt*4.5;player.position.x=THREE.MathUtils.clamp(player.position.x,-18,18);player.position.z=THREE.MathUtils.clamp(player.position.z,-20,18);if(dx||dz){player.rotation.y=Math.atan2(dx,dz);player.position.y=Math.max(0,Math.sin(t*13)*.07)}else player.position.y=0;
 if(vy!==0||player.position.y>.08){vy-=17*dt;player.position.y+=vy*dt;if(player.position.y<=0){player.position.y=0;vy=0}}
 player.rotation.z=Math.sin(t*5)*.025*(dx||dz?1:0);friend.position.y=Math.sin(t*2)*.07;
 hearts.forEach((h,i)=>{h.rotation.y+=dt*1.4;h.position.y=.9+Math.sin(t*2+i)*.12;if(h.visible&&player.position.distanceTo(h.position)<1.15){h.visible=false;heartCount++;window.dispatchEvent(new CustomEvent('heart-collected',{detail:{count:heartCount}}))}});
 gift.rotation.y+=dt*.45;if(!gotGift&&player.position.distanceTo(gift.position)<1.7){gotGift=true;window.dispatchEvent(new Event('gift-found'))}
 if(activeMission===2){const target=pads[obbyStep];if(target&&player.position.distanceTo(target.position)<1.25&&player.position.y>.15){obbyStep++;window.dispatchEvent(new CustomEvent('obby-checkpoint',{detail:{step:obbyStep}}));if(obbyStep>=pads.length){activeMission=0;window.dispatchEvent(new Event('obby-complete'))}}}
 aurora1.position.y=Math.sin(t*.18)*.35;aurora2.position.y=Math.cos(t*.14)*.45;stars.rotation.y=t*.003;const targetCam=new THREE.Vector3(player.position.x,player.position.y+8,player.position.z+12);camera.position.lerp(targetCam,.055);camera.lookAt(player.position.x,1,player.position.z-2);renderer.render(scene,camera)}
 tick();
 return {setMission,jumpNow,getHeartCount:()=>heartCount};
}