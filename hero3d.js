(function(){
var box=document.getElementById('stage');if(!box||!window.THREE)return;
var T=THREE,r;try{r=new T.WebGLRenderer({antialias:true,alpha:true})}catch(e){return}
var still=matchMedia('(prefers-reduced-motion: reduce)').matches;
r.setPixelRatio(Math.min(devicePixelRatio,2));r.outputEncoding=T.sRGBEncoding;r.toneMapping=T.ACESFilmicToneMapping;r.toneMappingExposure=.92;
box.appendChild(r.domElement);box.classList.add('live');
var scene=new T.Scene(),cam=new T.PerspectiveCamera(32,1,.1,100);cam.position.set(0,.35,11);
// soft studio reflections
var env=new T.Scene();env.background=new T.Color(0x10261f);
[[0xffffff,-6,3,4,2,9],[0xffd79a,6,1,2,2,7],[0xbfe8d8,0,7,0,9,2],[0xffffff,3,0,7,.7,6]].forEach(function(p){var m=new T.Mesh(new T.PlaneGeometry(p[4],p[5]),new T.MeshBasicMaterial({color:p[0],side:T.DoubleSide}));m.position.set(p[1],p[2],p[3]);m.lookAt(0,0,0);env.add(m)});
scene.environment=new T.PMREMGenerator(r).fromScene(env,.03).texture;
scene.add(new T.HemisphereLight(0xfff4dd,0x0d3429,.5));
var key=new T.DirectionalLight(0xfff0d0,1.3);key.position.set(4,5,6);scene.add(key);
var rim=new T.PointLight(0xf0bd6a,2,20);rim.position.set(-4,1,-3);scene.add(rim);
function std(o){return new T.MeshStandardMaterial(o)}
var bottle=new T.Group();scene.add(bottle);
function lathe(pts,mat){var m=new T.Mesh(new T.LatheGeometry(pts.map(function(p){return new T.Vector2(p[0],p[1])}),72),mat);bottle.add(m);return m}
lathe([[0,-2.2],[.95,-2.2],[1.12,-2.12],[1.18,-1.95],[1.18,.7],[1.12,.98],[.92,1.22],[.6,1.42],[.48,1.55],[.48,1.9],[0,1.9]],
 new T.MeshPhysicalMaterial({color:0x5a1f02,roughness:.12,metalness:.25,clearcoat:1,clearcoatRoughness:.05,transparent:true,opacity:.95,envMapIntensity:1}));
// label
var c=document.createElement('canvas');c.width=2048;c.height=640;var g=c.getContext('2d');
var label=new T.CanvasTexture(c);label.encoding=T.sRGBEncoding;label.anisotropy=8;
function draw(){g.fillStyle='#f8f1df';g.fillRect(0,0,2048,640);g.strokeStyle='#b57a25';g.lineWidth=6;g.strokeRect(-10,28,2068,584);
 g.textAlign='center';[512,1536].forEach(function(x){g.fillStyle='#0d3429';g.font='600 92px Fraunces, Georgia, serif';g.fillText('Advance',x,215);g.font='600 68px Fraunces, Georgia, serif';g.fillText('Homoeopathic',x,325);
 g.fillStyle='#b57a25';g.fillRect(x-90,375,180,5);g.font='700 44px Manrope, sans-serif';g.fillText('S T O R E',x,450);g.fillStyle='#0d3429';g.font='600 36px Manrope, sans-serif';g.fillText('Sikraul · Varanasi',x,535)});label.needsUpdate=true}
draw();if(document.fonts)document.fonts.ready.then(draw);
var lab=new T.Mesh(new T.CylinderGeometry(1.192,1.192,1.95,72,1,true),std({map:label,roughness:.55,envMapIntensity:.35}));lab.position.y=-.65;lab.rotation.y=-Math.PI/2;bottle.add(lab);
var gold=std({color:0xe0ad5a,metalness:1,roughness:.22});
var collar=new T.Mesh(new T.CylinderGeometry(.62,.62,.5,72),gold);collar.position.y=2.05;bottle.add(collar);
lathe([[0,2.3],[.4,2.3],[.36,2.5],[.3,2.75],[.34,3],[.28,3.18],[.12,3.28],[0,3.3]],std({color:0x111815,roughness:.45}));
bottle.position.y=-.5;
var ring=new T.Mesh(new T.TorusGeometry(2.45,.018,12,160),gold);ring.rotation.x=1.82;ring.position.y=-.55;scene.add(ring);
var ring2=new T.Mesh(new T.TorusGeometry(2.9,.008,8,160),gold);ring2.rotation.set(1.5,.35,0);scene.add(ring2);
var pill=new T.SphereGeometry(1,32,24),pm=std({color:0xfffaf0,roughness:.3}),balls=[];
for(var i=0;i<26;i++){var b=new T.Mesh(pill,pm),a=i/26*Math.PI*2,R=2+(i*7%9)*.12;b.scale.setScalar(.07+(i*5%7)*.018);
 b.userData={a:a,R:R,y:-2.3+(i*11%26)*.2,s:.12+(i%5)*.03};scene.add(b);balls.push(b)}
var ls=new T.Shape();ls.moveTo(0,-.6);ls.quadraticCurveTo(.5,0,0,.65);ls.quadraticCurveTo(-.5,0,0,-.6);
var leaf=new T.ShapeGeometry(ls,24),lm=std({color:0x4fa57a,roughness:.5,side:T.DoubleSide}),leaves=[[-2.3,1.7,-.5],[2.25,-1.6,.3],[2,2.2,-1.2],[-2.1,-1.9,.2]].map(function(p,i){var m=new T.Mesh(leaf,lm);m.position.set(p[0],p[1],p[2]);m.rotation.set(.3,.4,i*1.4+.6);m.userData.y=p[1];scene.add(m);return m});
var px=0,py=0,spin=0,vel=0,drag=null;
addEventListener('pointermove',function(e){px=e.clientX/innerWidth-.5;py=e.clientY/innerHeight-.5;if(drag!==null){vel=(e.clientX-drag)*.01;spin+=vel;drag=e.clientX;if(still)frame(0)}});
box.addEventListener('pointerdown',function(e){drag=e.clientX});addEventListener('pointerup',function(){drag=null});addEventListener('pointercancel',function(){drag=null});
function size(){var w=box.clientWidth,h=box.clientHeight;r.setSize(w,h);cam.aspect=w/h;cam.position.z=Math.max(11.5,9.8/cam.aspect);cam.updateProjectionMatrix();if(still)frame(0)}
function frame(ms){var t=ms*.001;if(drag===null){spin+=vel;vel*=.94}
 bottle.rotation.y=spin+Math.sin(t*.5)*.55+px*.5;bottle.rotation.z=-.07;bottle.position.y=-.5+Math.sin(t*1.1)*.09;
 ring.rotation.z=t*.15;ring2.rotation.z=-t*.1;
 balls.forEach(function(b){var u=b.userData,a=u.a+t*u.s;b.position.set(Math.cos(a)*u.R,u.y+Math.sin(t+u.a*3)*.18,Math.sin(a)*u.R*.7)});
 leaves.forEach(function(l,i){l.position.y=l.userData.y+Math.sin(t*.9+i*2)*.16;l.rotation.y=.4+Math.sin(t*.6+i)*.6});
 cam.position.x+=(px*1.2-cam.position.x)*.05;cam.position.y+=(.35-py*.8-cam.position.y)*.05;cam.lookAt(0,0,0);r.render(scene,cam)}
addEventListener('resize',size);size();
var seen=true;new IntersectionObserver(function(e){seen=e[0].isIntersecting}).observe(box);
if(!still)r.setAnimationLoop(function(ms){if(seen)frame(ms)});
})();
