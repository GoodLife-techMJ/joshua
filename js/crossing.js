// 約旦河：一條橫過去的河。祭司的腳一入水，上游的水立起成壘，下游的水流盡，露出河中間的乾地
import { Actor, NOISE, P, R, T, bg, env, field, lerp, onUpdate, play, rig, shared, stage, tween } from './kit.js';
import { VALLEY_DAY } from './camp.js';
import { splash } from './stagecraft.js';


export const BANK = { left: 8.4, right: 19.6 }, FAR = -30, HEAP_Z = -11; // 河的兩岸、水立起來的地方
const edge = z => Math.sin(z * 0.5) * 0.5 + Math.sin(z * 1.3 + 2) * 0.2;
export function jordan(sky = VALLEY_DAY, { flooded = true, dry = false, ...options } = {}) {
  const left = BANK.left - (flooded ? 0.7 : 0), right = BANK.right + (flooded ? 0.7 : 0);
  // 河床：兩邊是緩坡，走得下去
  const bed = (x, z) => { const inside = Math.min(x - left - edge(z), right + edge(z + 3) - x); return inside > 0 ? Math.max(0.25, 0.75 - inside * 0.3) : 0.75; };
  field({ ...sky, deep: '#1c5c78', shallow: '#6cb8b4' }, { x0: -34, w: 110, hill: 1.1, n: 320, fl: 0.14, cr: 0, sun: [0.16, 0.3], h: (x, z) => bed(x, z) + (z < -8 && (x < left - 1 || x > right + 1) ? Math.min(1.6, (-8 - z) * 0.12) : 0), minH: 0.7, ...options, cam: { pitch: 13, up: 2.6, ...options.cam } });
  const reeds = []; for (let i = 0; i < 26; i++) { const west = i % 2, z = -8.4 + (i >> 1) * 1.02; if (z > -2.6 && z < 3.2) continue; reeds.push(new Actor('reeds:' + (1 + i % 3), (west ? right + 0.5 : left - 0.5) + (R() - 0.5) * 0.7, z, { sway: 0.08, scale: 0.86 })); }
  const uniforms = { uTime: shared.uTime, level: { value: dry ? 0 : 1 }, heap: { value: dry ? 1 : 0 }, front: { value: dry ? HEAP_Z : 16 }, deep: { value: new T.Color('#1d5a74') }, middle: { value: new T.Color('#3f98a8') }, crest: { value: new T.Color('#e4f8f4') }, light: { value: new T.Color('#ffffff') }, haze: { value: env.fog }, bounds: { value: new T.Vector2(left - 0.9, right + 0.9) } };
  const common = `varying vec3 w;varying float far;uniform float uTime,level,heap,front;uniform vec3 deep,middle,crest,light,haze;uniform vec2 bounds;${NOISE}`, vertex = 'varying vec3 w;varying float far;void main(){vec4 q=modelMatrix*vec4(position,1.);w=q.xyz;vec4 v=viewMatrix*q;far=-v.z;gl_Position=projectionMatrix*v;}';
  // 河面：往鏡頭這邊流。front 是還有水的最南邊
  const surface = new T.ShaderMaterial({ uniforms, transparent: true, depthWrite: false, vertexShader: vertex, fragmentShader: `${common}
    void main(){vec2 p=floor(w.xz*12.)/12.;float ragged=(vn(vec2(p.x*1.4,uTime*1.6))-.5)*1.6;float limit=front+ragged;if(p.y>limit)discard;float n=vn(vec2(p.x*1.1,p.y*.55-uTime*1.25))*.6+vn(vec2(p.x*2.6+4.,p.y*1.2-uTime*2.1))*.4;
      vec3 c=mix(deep,middle,floor(n*6.)/6.);float shore=min(p.x-bounds.x,bounds.y-p.x);float foam=step(.72,n+smoothstep(1.5,0.,shore)*.42)+step(limit-p.y,.5+n*.4)*step(front,15.);c=mix(c,crest,clamp(foam,0.,1.)*.82);c*=light;
      gl_FragColor=vec4(mix(c,haze,smoothstep(34.,120.,far)*.8),.93);}` });
  const river = new T.Mesh(new T.PlaneGeometry(right - left + 1.8, 18 - FAR).rotateX(-Math.PI / 2).translate((left + right) / 2, 0.62, (18 + FAR) / 2), surface); river.renderOrder = 0.2; stage.add(river);
  // 立起來的水
  const width = right - left + 3, height = 9, wall = new T.ShaderMaterial({ uniforms: { ...uniforms, size: { value: new T.Vector2(width, height) } }, transparent: true, depthWrite: false, vertexShader: `varying vec2 vUv;${vertex.replace('void main(){', 'void main(){vUv=uv;')}`, fragmentShader: `varying vec2 vUv;uniform vec2 size;${common}
    void main(){vec2 p=floor(vUv*size*12.)/12.;float across=abs(p.x/size.x-.5)*2.;float top=size.y*heap*(.80+.2*vn(vec2(p.x*.7,uTime*.8)))*(1.-pow(across,5.)*.8);if(p.y>top||heap<.02)discard;float n=vn(vec2(p.x*1.2+sin(p.y*.6)*.4,p.y*.8+uTime*.9))*.6+vn(vec2(p.x*3.,p.y*2.2+uTime*1.7))*.4;
      vec3 c=mix(deep,middle,floor((n*.9+p.y/size.y*.35)*6.)/6.);float foam=step(top-p.y,.34+n*.5)+step(.83,n+(p.y/size.y)*.1)+step(p.y,.4+n*.5);c=mix(c,crest,clamp(foam,0.,1.)*.86);c*=light;gl_FragColor=vec4(mix(c,haze,.10),.97);}` });
  const heapMesh = new T.Mesh(new T.PlaneGeometry(width, height), wall); heapMesh.position.set((left + right) / 2, 0.3 + height / 2, HEAP_Z); heapMesh.renderOrder = 0.1; stage.add(heapMesh);
  onUpdate(dt => {
    uniforms.haze.value = env.fog; uniforms.light.value.copy(env.hemi).multiplyScalar(0.5 * env.hemiI).add(new T.Color(env.key).multiplyScalar(0.22 * env.keyI)); wall.uniforms.haze.value = env.fog;
    if (uniforms.heap.value > 0.3 && R() < dt * 26) P().emit({ x: left + R() * (right - left), y: 0.5 + R() * height * uniforms.heap.value * 0.9, z: HEAP_Z + 0.5, vy: 0.4 - R() * 1.6, vz: 0.6, g: 1.4, life: 1.6, size: 0.09, color: '#e8f8fa', bright: 0.9, solid: 0.6 });
    if (uniforms.front.value > 8 && R() < dt * 3) splash(left + 1 + R() * (right - left - 2), 3.4 + R() * 1.6, 3, 0.5);
  });
  const state = { uniforms, left, right, middle: (left + right) / 2, reeds };
  // 水斷絕：先從下游退，再在上游立起來
  state.cut = (seconds = 5) => { play('rumble'); play('bigsplash'); bg(tween(seconds, t => { rig.shake = 0.24 * Math.sin(t * Math.PI); })); bg(tween(seconds * 0.9, t => { uniforms.heap.value = t; })); return tween(seconds, t => { uniforms.front.value = lerp(15, HEAP_Z, t); }); };
  state.restore = (seconds = 4) => { play('rumble'); play('bigsplash'); bg(tween(seconds, t => { rig.shake = 0.3 * Math.sin(t * Math.PI); })); bg(tween(seconds * 0.7, t => { uniforms.heap.value = 1 - t; })); return tween(seconds, t => { uniforms.front.value = lerp(HEAP_Z, 16, t); }); };
  return state;
}
