// Original illustrative planetary stage. All measurements are in scene units.
import { BufferGeometry, Float32BufferAttribute, DoubleSide, Group, Mesh,
  OrthographicCamera, Scene, ShaderMaterial, WebGLRenderer } from 'three';

const tau = Math.PI * 2;
const pitch = 0.118;
const sunTeeth = 18, planetTeeth = 22, ringTeeth = sunTeeth + 2 * planetTeeth;
const orbitRadius = (sunTeeth + planetTeeth) * pitch / 2;

// A studio reflection field and circular tool marks give the turned parts a
// brushed finish without environment maps, texture downloads or shadow passes.
function brushedMetal() {
  return new ShaderMaterial({
    side: DoubleSide,
    vertexShader: `
      attribute vec2 finish;
      varying vec3 n, radial, local; varying float axial;
      varying vec2 surface;
      void main(){
        n = normalMatrix * normal; axial = abs(normal.z);
        local = position;
        radial = normalMatrix * vec3(position.xy, 0.);
        surface = finish;
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.);
      }
    `,
    fragmentShader: `
      varying vec3 n, radial, local; varying float axial;
      varying vec2 surface;
      float grain(vec2 p){
        vec3 p3=fract(p.xyx*vec3(.1031,.1030,.0973));
        p3+=dot(p3,p3.yzx+33.33);
        return fract((p3.x+p3.y)*p3.z);
      }
      float highlight(float x, float w) {return exp(-x*x/w);}
      void main(){
        vec3 N=normalize(n);
        if(N.z < 0.) N=-N;
        vec3 R=reflect(vec3(0.,0.,-1.),N);
        vec3 U=normalize(radial);
        float r=length(local.xy);
        float ring=grain(vec2(floor(345.*r),0.))-.5;
        float noise=grain(floor(gl_FragCoord.xy))-.5;
        float a=dot(U,normalize(vec3(.7,.95,.25))) + .018*ring;
        float b=dot(U,normalize(vec3(-.9,.4,.6)));
        float satin=.57+.40*highlight(a,.15)+.32*highlight(b,.075)+.17*highlight(a-.24,.012)
                      -.265*highlight(a-.62,.072)-.2*highlight(a+.62,.076);
        float light=.30+.6*max(0.,dot(N,normalize(vec3(-.48,.70,.56))))+.21*N.z;
        float x=R.x+.22*R.y+.18*R.z;
        float softbox=.90*highlight(x+.52,.059)+.48*highlight(x-.47,.02)
                    +.62*highlight(R.y-.75,.05)+.75*highlight(R.y+.61,.021)
                    +.36*highlight(x-.06,.006);
        float metal=surface.x, occlusion=surface.y;
        float face=smoothstep(.85,.99,axial);
        float sheen=mix(.19+.77*softbox,satin,face);
        float rim=pow(1.-N.z,3.);
        float v=metal*light*sheen + (.042+.23*metal)*softbox*softbox*(1.-face)
              + (.09+metal*.24)*rim;
        v=min(v,.86)+.15*(1.-exp(-max(0.,v-.86)*4.));
        v=v*occlusion + (.056*noise+.11*ring*face)*min(1.,metal*1.3)*occlusion;
        gl_FragColor=vec4(vec3(.967,.983,1.)*v,1.);
      }
    `
  });
}

// Sweep a closed radial section around Z. Entries are [radius, depth,
// metal brightness, occlusion, optional tooth height]. Each section edge
// has independent normals, so even small chamfers catch the light.
function part(parent, section, teeth=0, steps=144) {
  const pos=[], normals=[], surface=[], indices=[];
  const tooth = [[0,1],[.12,1],[.155,.96],[.24,.55],[.31,.12],[.35,.025],[.39,0],[.61,0],[.65,.025],[.69,.12],[.76,.55],[.845,.96],[.88,1]];
  const count = teeth ? tooth.length * teeth : steps;
  function point(i,p) {
    const [offset,height]=teeth ? tooth[i%tooth.length] : [0,0];
    const angle=tau*(teeth ? (Math.floor(i/tooth.length)+offset)/teeth : i/steps);
    const r=p[0]+(p[4]||0)*height;
    return [Math.cos(angle)*r,Math.sin(angle)*r,p[1]];
  }
  section.forEach((p,j)=>{
    const q=section[(j+1)%section.length];
    const flat = (p[4] || q[4] || steps<=12) && q[1]!==p[1];
    const closed=pos.length/3;
    for(let i=0;i<count;i++) {
      const A=point(i,p), B=point(i,q), C=point(i+1,p), D=point(i+1,q);
      const dx=B[0]-A[0], dy=B[1]-A[1], dz=B[2]-A[2];
      const tx=flat?C[0]-A[0]:-A[1], ty=flat?C[1]-A[1]:A[0];
      const nx=ty*dz, ny=-tx*dz, nz=tx*dy-ty*dx;
      const l=Math.hypot(nx,ny,nz)||1;
      const k=pos.length/3;
      for(const v of (flat?[A,B,C,D]:[A,B])){
        pos.push(...v);
        normals.push(nx/l,ny/l,nz/l);
        surface.push(p[2], (v===A||v===C ? p : q)[3] ?? 1);
      }
      const next=i===count-1&&!flat ? closed : k+2;
      indices.push(k,k+1,next, next,k+1,next+1);
    }
  });
  const g=new BufferGeometry();
  g.setAttribute('position',new Float32BufferAttribute(pos,3));
  g.setAttribute('normal',new Float32BufferAttribute(normals,3));
  g.setAttribute('finish',new Float32BufferAttribute(surface,2));
  g.setIndex(indices);
  const mesh = new Mesh(g,parent.userData.metal);
  parent.add(mesh);
  return mesh;
}

function group(parent,x=0,y=0,z=0) {
  const g=new Group();
  g.position.set(x,y,z);
  g.userData.metal=parent.userData.metal;
  parent.add(g);
  return g;
}

function washer(parent,inner,outer,z,depth,metal,edge=.018,steps=144) {
  // Small hardware needs fewer segments than the bezel.
  steps=Math.min(steps,Math.max(16,Math.ceil(outer*46)));
  return part(parent,[
    [inner,z-depth,metal,.4],[inner,z-edge,metal*1.28],
    [inner+edge,z,metal],[outer-edge,z,metal*1.3],
    [outer,z-edge,metal],[outer,z-depth,.22,.44]
  ],0,steps);
}

function pattern(parent,count,radius,angle,make) {
  const base = group(parent,radius*Math.cos(angle),radius*Math.sin(angle));
  make(base);
  for(let i=1;i<count;i++){
    const clone=base.clone();
    clone.position.set(radius*Math.cos(angle+tau*i/count),radius*Math.sin(angle+tau*i/count),0);
    clone.rotation.z=tau*i/count;
    parent.add(clone);
  }
}

function socket(parent,r,z) {
  washer(parent,.001,r*1.06,z-.069,.04,.055,.008,48);
  washer(parent,.001,r,z-.014,.07,.69,.014,48);
  washer(parent,.001,r*.54,z,.03,.035,.006,6);
  washer(parent,r*.5,r*.57,z+.002,.015,.39,.005,6);
}

function spur(parent, teeth, bore) {
  const root=pitch*(teeth/2-1.21);
  const h=pitch*2.21;
  part(parent,[
    [bore,-.63,.42,.5],[bore,.183,.9,.47],[bore+.09,.183,.86,.83],
    [root-.12,.183,.89,1],[root-.055,.183,1.16,.95,h],
    [root-.028,.2,.84,1,h],[root,.175,.84,1,h],
    [root,-.60,.68,.29,h],[root-.03,-.63,.48,.62,h]
  ],teeth);
}

function buildStage(root) {
  const back=group(root), outer=group(root), carrier=group(root);
  const ring=pitch*ringTeeth/2;
  // Stepped rear casing and cooling grooves
  washer(back,.45,3.24,-1.82,.55,.27,.07);
  washer(back,2.8,3.74,-1.6,.44,.42,.05);
  washer(back,.48,4.15,-.82,1,.18,.055);
  washer(back,3.83,4.26,-1.55,.22,.53,.035);
  for(let i=0;i<3;i++) washer(back,4.12,4.21,-1.05-i*.15,.099,.42);
  washer(back,3.8,4.34,-.81,.22,.41,.035);
  washer(back,.38,3.59,-.749,.1,.06);
  washer(back,.36,3.31,-.71,.1,.065);
  // Internally toothed steel ring, graphite bezel and outer mounting rim
  part(outer,[
    [ring+.149,-.84,.51,.34,-.26],[ring+.149,.017,1.16,.89,-.26],
    [ring+.177,.048,.62,1,-.26],[3.89,.048,.95],[3.916,.027,.43],
    [3.916,-.84,.24]
  ],ringTeeth);
  part(outer,[
    [3.913,-.84,.21,.44],[3.913,.01,1.04],[3.95,.065,.21],
    [4.05,.065,.64],[4.065,.054,.365],[4.305,.054,.8],
    [4.324,.067,.54],[4.42,.067,1.18],[4.467,.018,.34],
    [4.467,-.68,.56],[4.42,-.74,.14],[4.32,-.74,.19],[4.32,-.86,.18]
  ],0,224);
  pattern(outer,12,4.178,0,g=>{
    washer(g,.001,.206,.066,.03,.08,.008,48);
    washer(g,.157,.215,.075,.03,.69,.01,48);
    socket(g,.151,.135);
  });
  pattern(outer,12,4.18,Math.PI/12,g=>{
    washer(g,.001,.093,.065,.016,.025,.003,32);
    washer(g,.082,.106,.069,.013,.49,.005,32);
  });
  const planets=[];
  for(let i=0;i<4;i++) {
    const a=i*tau/4;
    const g=group(carrier,orbitRadius*Math.cos(a),orbitRadius*Math.sin(a));
    const wheel=group(g);
    spur(wheel,planetTeeth,.604);
    washer(g,.56,.801,.193,.055,.21);
    washer(g,.52,.765,.247,.09,.82,.021);
    washer(g,.46,.65,.237,.11,.125);
    washer(g,.33,.526,.325,.117,.64,.018);
    washer(g,.002,.432,.306,.18,.28);
    socket(g,.363,.377);
    washer(g,.29,.345,.374,.025,.81,.009,64);
    washer(g,.666,.686,.25,.012,.36,.004,80);
    washer(wheel,.873,.896,.187,.014,.32,.004,88);
    pattern(wheel,6,.996,0,pin=>{
      washer(pin,.001,.087,.188,.008,.041,.003,24);
      washer(pin,.082,.109,.194,.012,.71,.005,24);
    });
    planets.push(wheel);
  }
  const sun=group(root),shaft=group(sun);
  spur(sun,sunTeeth,.55);
  washer(sun,.42,.81,.218,.13,.29);
  washer(sun,.39,.747,.31,.12,.89,.026);
  washer(shaft,.38,.638,.55,.24,.34,.026);
  washer(shaft,.29,.597,.63,.12,.89);
  part(shaft,[
    [.228,.47,.28,.13],[.228,2.065,.86,.61],[.26,2.1,.88],
    [.485,2.1,1.05],[.527,2.058,.81],[.527,.62,.6,.49],[.47,.47,.32]
  ]);
  washer(shaft,.001,.26,.68,.12,.03);
  washer(shaft,.355,.367,2.105,.014,.42,.004);
  washer(shaft,.52,.535,1.83,.035,.39,.005);
  washer(shaft,.52,.535,1.76,.035,.39,.005);
  return (time,explode)=>{
    const orbit=.29 + time*.042;
    // Stationary ring. Angular speeds follow the planetary gear ratio.
    carrier.rotation.z=orbit;
    sun.rotation.z=orbit*(1+ringTeeth/sunTeeth);
    planets.forEach((gear)=>{
      gear.rotation.z=-orbit*ringTeeth/planetTeeth + Math.PI/planetTeeth;
    });
    carrier.position.z=sun.position.z=explode*.72;
    shaft.position.z=explode*1.05;
    outer.position.z=-explode*.61;
    back.position.z=-explode*2.09;
  };
}

export function mount(stage) {
  const canvas=stage.querySelector('canvas');
  const play=stage.querySelector('[data-play]');
  const layers=stage.querySelector('[data-explode]');
  const renderer=new WebGLRenderer({canvas,alpha:true,antialias:true,powerPreference:'low-power'});
  const scene=new Scene(), camera=new OrthographicCamera(-5,5,5,-5,.1,50);
  camera.position.z=20;
  const root=new Group();
  scene.add(root);
  root.userData.metal=brushedMetal();
  const update=buildStage(root);
  let yaw=-.53, tilt=-.61, time=0, spread=0, pointer=null;
  let running=true, visible=false, expanded=null, last=0, frame=0, slowFrames=0;
  let userPlayed=false;
  function setRunning(active) {
    running=active;
    play.setAttribute('aria-label',running?'Pause animation':'Play animation');
    play.classList.toggle('paused',!running);
  }
  const resize=new ResizeObserver(()=>{
    const size=canvas.clientWidth;
    if(!size) return;
    const resolution=Math.min(1300,Math.round(size*Math.min(2,window.devicePixelRatio)));
    renderer.setSize(resolution,resolution,false);
    draw();
  });
  resize.observe(canvas);
  function draw() {
    root.rotation.set(tilt,yaw,-.12,'YXZ');
    root.scale.setScalar(1.04-.235*spread);
    // Center the housing as the rear section slides back along the shaft.
    const offset=.36+.52*spread;
    root.position.set(offset*Math.sin(yaw)*Math.cos(tilt),-offset*Math.sin(tilt),0);
    update(time,spread);
    renderer.render(scene,camera);
  }
  function request(){
    if(!frame && visible && !document.hidden) frame=requestAnimationFrame(tick);
  }
  function tick(now){
    frame=0;
    if(!visible || document.hidden) return;
    const elapsed=last ? now-last : 0;
    if(elapsed<1000/36 && last) return request();
    // Software renderers can cost more than a frame even at 30 fps.
    if(elapsed>85 && elapsed<500 && running && !pointer) slowFrames++;
    else slowFrames=Math.max(0,slowFrames-1);
    // Hold a still frame on slow desktops, keeping manual controls available.
    if(slowFrames>8 && !userPlayed) setRunning(false);
    last=now;
    const dt=Math.min(elapsed/1000,.125);
    if(running && !pointer) time+=dt;
    const cycle=time%26;
    const target=expanded===null ? Math.max(0,Math.min(1,(cycle-15)/2,(21-cycle)/2)) : Number(expanded);
    if(!pointer) spread+=(target-spread)*Math.min(1,dt*4);
    if(Math.abs(target-spread)<.001) spread=target;
    layers.setAttribute('aria-pressed',String(spread>.5));
    draw();
    if(!pointer && (running || target!==spread)) request();
    else last=0;
  }
  function rotate(dx,dy){
    yaw+=dx*.008;
    tilt=Math.min(1.49,Math.max(-1.49,tilt+dy*.008));
    request();
  }
  const events=new AbortController(), options={signal:events.signal};
  canvas.addEventListener('pointerdown',e=>{
    if(pointer||e.button!==0)return;
    canvas.setPointerCapture(e.pointerId);
    pointer={x:e.clientX,y:e.clientY,id:e.pointerId};
  },options);
  canvas.addEventListener('pointermove',e=>{
    if(e.pointerId!==pointer?.id)return;
    rotate(e.clientX-pointer.x,e.clientY-pointer.y);
    pointer.x=e.clientX;pointer.y=e.clientY;
  },options);
  canvas.addEventListener('lostpointercapture',()=>{pointer=null;last=0;request()},options);
  canvas.addEventListener('keydown',e=>{
    const dir={ArrowLeft:[-12,0],ArrowRight:[12,0],ArrowUp:[0,-12],ArrowDown:[0,12]}[e.key];
    if(dir){e.preventDefault();rotate(...dir)}
  },options);
  play.addEventListener('click',()=>{
    userPlayed=true;
    setRunning(!running);
    last=0;request();
  },options);
  layers.addEventListener('click',()=>{
    expanded=expanded===null ? spread<.5 : !expanded;
    last=0;request();
  },options);
  const view=new IntersectionObserver(entries=>{
    visible=entries[0].isIntersecting;last=0;request();
  });
  view.observe(canvas);
  document.addEventListener('visibilitychange',()=>{last=0;request()},options);
  canvas.addEventListener('webglcontextlost',dispose,options);
  draw();
  stage.classList.add('live');
  function dispose(){
    events.abort();
    resize.disconnect();
    view.disconnect();
    cancelAnimationFrame(frame);
    root.traverse(o=>o.geometry?.dispose());
    root.userData.metal.dispose();
    renderer.dispose();
    stage.classList.remove('live');
  }
  return dispose;
}
