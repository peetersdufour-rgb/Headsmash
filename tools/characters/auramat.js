// the glow around a rare character: light that hugs the figure, is brightest at its edge, fades outwards and rises like a quiet flame.
// Two layers of one skin (a bright one close to the figure, a wide soft one). Only the far side of the skin is drawn, and it is set back a little,
// so the character itself stays exactly as it is. uH turns the upper part with the head. The game holds the same material (auMat in index.html)
const auMat=(c1,c2,T,far)=>new THREE.ShaderMaterial({uniforms:{uT:T,uF:{value:far},uP:{value:1},uH:{value:new THREE.Matrix4()},uA:{value:new THREE.Color(c1)},uB:{value:new THREE.Color(c2)}},side:THREE.BackSide,transparent:true,depthWrite:false,blending:THREE.CustomBlending,blendEquation:THREE.AddEquation,blendSrc:THREE.OneFactor,blendDst:THREE.OneMinusSrcAlphaFactor,
  vertexShader:`attribute float emis;uniform float uT,uF,uP;uniform mat4 uH;varying vec3 vN,vV;varying float vH;
void main(){vec3 p=position;float t=uT*1.9,an=atan(p.x,p.z);
// tongues that run up around the figure: soft waves around it and along its height
float n=.5*sin(an*3.+sin(p.y*1.5-t)*.9+t*.35)*sin(p.y*1.7-t+1.)+.5*sin(an*5.-t*.5+p.y*.8),u=smoothstep(-.2,.95,normal.y),lo=smoothstep(-.42,.5,p.y);
p+=normal*(.03+.02*n+uF*uP*(.17+.05*n)*(.55+.45*lo))+vec3(0.,u*lo*(.05+.04*n+uF*uP*(.2+.09*n)),0.);
vec3 g=normal;p=mix(p,(uH*vec4(p,1.)).xyz,emis);g=mix(g,mat3(uH)*g,emis);vH=n;
vec4 m=modelViewMatrix*vec4(p,1.);vN=normalMatrix*g;vV=-m.xyz;m.xyz*=1.+.55*length(modelViewMatrix[1].xyz)/length(m.xyz);gl_Position=projectionMatrix*m;}`,
  fragmentShader:`uniform vec3 uA,uB;uniform float uT,uF,uP;varying vec3 vN,vV;varying float vH;
void main(){float f=abs(dot(normalize(vN),normalize(vV))),a=pow(f,mix(1.7,2.1,uF))*mix(1.7,1.05,uF)*(.9+.1*sin(uT*2.2))*(.92+.14*vH);a=min(a*(.6+.4*uP),1.);
vec3 c=mix(uB,uA,smoothstep(.05,.8,a));c=mix(c,vec3(1.),.3*(1.-uF)*smoothstep(.6,1.,a));gl_FragColor=vec4(c*a,a*.8);}`});
