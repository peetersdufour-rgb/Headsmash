// the first look of the island: a piece of jungle in front of the volcano
function SCENE(r,M,lights,L,V,W,H,env){const s=new THREE.Scene();s.background=null;s.fog=new THREE.Fog(L('#bfe6f5'),200,1100);let sd=5;const R=()=>(sd=(sd*16807)%2147483647)/2147483647;
const G=(x,z)=>Math.sin(x*.05+1)*1.3+Math.sin(z*.06+x*.03)*1.2+Math.max(0,-z-60)*.05;
const put=(id,x,z,ry,k,sx)=>{const g=new THREE.Group();for(const m of M[id].children){const e=new THREE.Mesh(m.geometry,m.material);e.castShadow=m.castShadow;e.receiveShadow=m.receiveShadow;g.add(e)}const d=M[id].userData,c=d.h/d.H*(k||1);g.scale.set(c*(sx||1),c,c*(sx||1));g.position.set(x,G(x,z)-.12,z);g.rotation.y=ry;s.add(g);return g};
const gr=new THREE.PlaneGeometry(420,420,420,420);gr.rotateX(-Math.PI/2);{const P=gr.attributes.position,C=[],a=L('#4d9c20'),b=L('#2f7a1d'),c=L('#cf9a4a'),q=new THREE.Color();for(let i=0;i<P.count;i++){const x=P.getX(i),z=P.getZ(i);P.setY(i,G(x,z));const n=.5+.5*Math.sin(x*.11+Math.sin(z*.09)*2)*Math.sin(z*.1);q.copy(a).lerp(b,n);const w=Math.abs(x-3-Math.sin(z*.045)*14);q.lerp(c,1-Math.min(1,Math.max(0,(w-6)/1.3)));C.push(q.r,q.g,q.b)}gr.setAttribute('color',new THREE.Float32BufferAttribute(C,3));gr.computeVertexNormals()}
const gm=new THREE.Mesh(gr,new THREE.MeshStandardMaterial({vertexColors:true,roughness:1,envMap:env,envMapIntensity:.5}));gm.receiveShadow=true;s.add(gm);
const sky=new THREE.Mesh(new THREE.SphereGeometry(900,24,16),new THREE.ShaderMaterial({side:1,fog:false,depthWrite:false,vertexShader:'varying vec3 v;void main(){v=normalize(position);gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',fragmentShader:'varying vec3 v;void main(){float h=normalize(v).y;vec3 c=mix(vec3(.80,.93,.96),vec3(.20,.60,.93),smoothstep(0.,.42,h));gl_FragColor=vec4(c,1.);}'}));s.add(sky);
put('volcano',-20,-215,-.12,1,1.05);put('volcano',150,-300,1.3,.5);
put('trex',-13,-10,.7);put('longneck',21,-36,-.75);put('trike',14,-4,-.55);put('turtle',-11,9,.75);put('nest',7,14,-.3,1.15);put('flower',-14.5,15,.4,.9);put('flower',16.5,10,2,.8);
[[2.2,19,2.7],[-1.6,17.5,2.45],[3,14,2.9]].forEach(a=>put('runner',a[0],a[1],a[2]+Math.PI*.9,1.05));
put('longneck',-46,-80,1.1,.85);put('trike',52,-52,-1.9,.9);
for(const a of[[-34,-26],[44,-22],[-52,-48],[-30,-70],[64,-62],[34,-86],[-74,-84],[86,-36],[-84,-30],[4,-104],[70,-112],[-58,-124],[108,-90],[-110,-70]])put('jungle',a[0],a[1],R()*6,.8+R()*.45);
for(const a of[[-29,2],[30,4],[-24,-20],[36,-8],[9,-48],[-10,-52],[-42,-8],[52,-10],[16,-72],[-66,-52],[80,-70],[26,-20]])put('palm',a[0],a[1],R()*6,.95+R()*.5);
for(let i=0;i<20;i++){const x=(R()-.5)*110,z=-14-R()*60;if(Math.abs(x-3)>16)put('flower',x,z,R()*6,.5+R()*.45)}
M.volcano.children.forEach(m=>{if(m.material.emissiveIntensity>.9)m.material.fog=false});lights(s,75,new THREE.Vector3(0,8,-22));const cam=new THREE.PerspectiveCamera(V.fov||44,W/H,.5,1500);cam.position.set(1,V.y||12,V.z||55);cam.lookAt(V.lx||0,V.ly||11.5,-30);r.render(s,cam)}
