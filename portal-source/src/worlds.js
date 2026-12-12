import * as T from 'three'
import { asset } from './assets.js'

export const scenery = {
  ufo: 'play/game/build-94f844fd8eae6895/c78d97a1eccd571b5d7a2594eb19a595897a6ce4b14699ceb7e9f4e2174dd8be-ufo.webp',
  scanner:
    'games/mechanic-panic/51936d8635ca8aa2082013e6b9e49c3de2a4c080d025db95d6a4a2fda3206f9f-PIP_MRI2.glb',
}
// The sky is rendered in linear colour behind the geometry.
export const atmosphere = `
 uniform float theme,clock;
 float streak(float d,float softness){return exp(-abs(d)*softness);}
 vec3 horizon(vec3 base,vec2 p){
   float t=clock;
   vec2 q=p-vec2(.21,.02);
   if(theme==1.) {
     // Blue instrument light moving across PIP's repair bay.
     base*=vec3(.74,1.,1.19);
     base+=vec3(.03,.24,.31)*streak(q.y-.29*sin(t*.71),95.)*streak(q.x,6.);
   }
   if(theme==2.){
     float lamp=.15*sin(t*.46);
     base+=vec3(.35,.225,.1)*streak(q.y-.14-(q.x-.17)*lamp,39.)*(1.-smoothstep(.05,.17,q.x))*streak(q.x-.17,3.);
   }
   if(theme==3.||theme==4.||theme==9.||theme==11.){
     vec3 tone=theme==3.?vec3(1.,.18,.025):theme==9.?vec3(.018,.72,.44):theme==11.?vec3(.13,.25,.92):vec3(.025,.35,.9);
     float band=q.y+.1*sin(6.*q.x+t*.28)+.045*sin(q.x*10.-t*.45);
     base+=tone*(.21*streak(band,7.)+.12*streak(band+.06*sin(q.x*6.+t*.3),15.))*(.5+.5*cos(t*.13+q.x*5.));
     if(theme==4.||theme==9.){
       float d=length(q*vec2(1.,1.85));
       base+=tone*.26*streak(fract(d*6.-t*.16)-.5,26.)*streak(d-.42,8.);
     }
   }
   if(theme==6.)base*=vec3(.78,1.08,.7);
   if(theme==7.){
     base*=vec3(.19,.13,.35);
     float r=length(q);
     base+=vec3(.24,.045,.18)*streak(r,.006+4.)+vec3(.12,.03,.35)*streak(q.y+.12*sin(7.*p.x+t*.35),13.);
   }
   if(theme==8.)base=base.bgr*vec3(1.05,.72,.55);
   if(theme==10.)base*=vec3(.53,1.1,1.15);
   return base;
 }`

export function dress(id, root, tick, { texture, gltf, flare, mesh, group, ring, basic, ball }) {
  const tau = 2 * Math.PI
  if (id === 'perigee') {
    const map = texture(scenery.ufo)
    for (let i = 0; i < 3; i++) {
      const saucer = group(root)
      mesh(
        saucer,
        new T.PlaneGeometry(0.88, 0.5),
        basic('white', { map, transparent: true, alphaTest: 0.07 }),
      )
      flare(saucer, 0, -0.2, 0, 1.1, 0.42, 0x65ff99)
      tick.push((t) => {
        const a = t * 0.22 + i * 0.28
        saucer.position.set(
          4.1 * Math.sin(a) + 0.48,
          3.32 + 0.54 * Math.sin(a * 2.7) + i * 0.42,
          -6 + 1.3 * Math.cos(a) - i * 1.24,
        )
        saucer.rotation.z = 0.24 * Math.cos(a * 2.8)
      })
    }
  }
  if (id === 'mechanic') {
    gltf.load(asset(scenery.scanner), ({ scene }) => {
      const box = new T.Box3().setFromObject(scene)
      const v = box.getSize(new T.Vector3())
      const scanner = group(root)
      scanner.add(scene)
      scene.position.sub(box.getCenter(new T.Vector3()))
      scanner.scale.setScalar(8 / Math.max(...v))
      scanner.position.set(3.14, -0.2, -4.75)
      scanner.rotation.y = -0.54
      const scan = new T.MeshBasicMaterial({
        color: 0x50e2ff,
        transparent: true,
        opacity: 0.38,
        depthWrite: false,
        blending: T.AdditiveBlending,
      })
      const parts = []
      scene.traverse((m) => {
        if (m.isMesh) parts.push(m)
      })
      for (const m of parts) {
        const glow = new T.LineSegments(
          new T.EdgesGeometry(m.geometry, 16),
          new T.LineBasicMaterial({
            color: scan.color,
            transparent: true,
            opacity: 0.56,
            blending: T.AdditiveBlending,
          }),
        )
        m.material = new T.MeshBasicMaterial({
          color: 0x115e8c,
          transparent: true,
          opacity: 0.12,
          depthWrite: false,
        })
        m.add(glow)
      }
      const beam = flare(root, 3, 0, -1.7, 9, 0.21, 0x24cfff)
      tick.push((t) => (beam.position.y = 2.48 * Math.sin(0.84 * t)))
    })
  }
  if (id === 'burn' || id === 'vr' || id === 'studio' || id === 'focus') {
    const holo = group(root)
    holo.position.z = -5
    holo.rotation.x = id === 'burn' ? 0.45 : -0.36
    const color = { burn: 0xff6929, vr: 0x42caff, studio: 0x457bfb, focus: 0x76ffca }[id]
    const lines = []
    for (let i = 0; i < 3; i++) {
      const a = group(holo)
      a.rotation.set(0.55 + i * 0.3, 0.4 * i, i * 0.84)
      const r = 5.1 + i * 0.7
      const orbit = new T.EllipseCurve(0, 0, r, r)
      const guide = new T.Line(
        new T.BufferGeometry().setFromPoints(orbit.getPoints(144)),
        new T.LineDashedMaterial({ color, dashSize: 0.078, gapSize: 0.1, transparent: true, opacity: 0.55 }),
      )
      guide.computeLineDistances()
      a.add(guide)
      const dot = group(a)
      ball(dot, 0.055, basic(0xfffaff))
      flare(dot, 0, 0, 0, 1.3, 1.3, color)
      lines.push({ dot, r })
    }
    tick.push((t) => {
      holo.rotation.z = t * 0.043
      lines.forEach(({ dot, r }, i) =>
        dot.position.set(r * Math.cos(i * 2 + t * 0.28), r * Math.sin(i * 2 + t * 0.28), 0),
      )
    })
  }
  if (id === 'envy') {
    const planet = group(root)
    planet.position.set(1.3, 0.25, -6)
    const face = new T.ShaderMaterial({
      vertexShader:
        'varying vec3 n; varying vec3 v; void main(){n=normalMatrix*normal;v=normal;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
      fragmentShader: `varying vec3 n; varying vec3 v;
     void main(){vec3 normal=normalize(n);float d=max(0.,dot(normal,normalize(vec3(-.92,.56,-.44))));
     float y=v.y+.03*sin(v.x*8.+v.z*3.)+.012*sin(16.*v.z+sin(7.*v.x));
     float b=sin(y*89.+sin(24.*y)+sin(v.z*8.))*.11+.08*sin(y*190.)+.55+.13*sin(y*48.);
     vec3 col=mix(vec3(.091,.018,.12),vec3(1.,.51,.08),b)*(.12+d);
     col+=vec3(1.,.6,.24)*pow(1.-abs(normal.z),3.);
     gl_FragColor=vec4(col,1.);}`,
    })
    const globe = ball(planet, 5.25, face)
    const band = ring(planet, 6.45, 0.055, basic(0xffda73))
    band.rotation.set(1.11, 0, 0.43, 'ZXY')
    flare(planet, 0, 0, -5, 32, 28, 0xffac20)
    tick.push((t) => (globe.rotation.y = t * 0.088))
  }
  if (id === 'desk' || id === 'services') {
    const lanes = group(root)
    lanes.position.set(0, -0.2, -4.5)
    for (let j = 0; j < 4; j++) {
      const track = new T.CatmullRomCurve3(
        Array.from(
          { length: 10 },
          (_, i) =>
            new T.Vector3(
              -15 + i * 3,
              Math.sin(i * 0.68 + j) * 1.8 - 2 + j * 1.25,
              Math.sin(i * 0.5 + j) * 2,
            ),
        ),
      )
      const mat = new T.LineBasicMaterial({
        color: id === 'desk' ? 0xffad6a : 0x6edefd,
        transparent: true,
        opacity: 0.32,
      })
      lanes.add(new T.Line(new T.BufferGeometry().setFromPoints(track.getPoints(120)), mat))
      const light = flare(lanes, 0, 0, 0, 1.8, 0.65, mat.color)
      tick.push((t) => track.getPointAt((j * 0.26 + t * 0.063) % 1, light.position))
    }
  }
}
