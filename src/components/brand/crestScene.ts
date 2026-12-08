import * as THREE from 'three'
import { SVGLoader } from 'three/examples/jsm/loaders/SVGLoader.js'
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js'
import { CREST } from './crestPaths'

/**
 * Cena do escudo 3D. Carregada sob demanda (import dinâmico) só quando:
 * WebGL disponível, movimento não reduzido e hero visível.
 * O escudo é montado em camadas de relevo: base branca, moldura preta,
 * campo branco elevado, cruz preta no ponto mais alto. Luz dourada de contorno segue o cursor.
 */
export type CrestSceneHandle = {
  setPointer: (x: number, y: number) => void
  setScroll: (p: number) => void
  destroy: () => void
}

const rectPath = (x: number, y: number, w: number, h: number, r = 0) =>
  r
    ? `M${x + r} ${y}H${x + w - r}Q${x + w} ${y} ${x + w} ${y + r}V${y + h - r}Q${x + w} ${y + h} ${x + w - r} ${y + h}H${x + r}Q${x} ${y + h} ${x} ${y + h - r}V${y + r}Q${x} ${y} ${x + r} ${y}Z`
    : `M${x} ${y}H${x + w}V${y + h}H${x}Z`

function shapesFrom(d: string[]) {
  const svg = `<svg xmlns="http://www.w3.org/2000/svg">${d.map((p) => `<path d="${p}"/>`).join('')}</svg>`
  const data = new SVGLoader().parse(svg)
  return data.paths.flatMap((p) => p.toShapes())
}

export function createCrestScene(canvas: HTMLCanvasElement): CrestSceneHandle {
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true, powerPreference: 'high-performance' })
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.75))
  renderer.outputColorSpace = THREE.SRGBColorSpace
  renderer.toneMapping = THREE.ACESFilmicToneMapping
  renderer.toneMappingExposure = 1.05

  const scene = new THREE.Scene()
  const camera = new THREE.PerspectiveCamera(30, 1, 1, 2000)
  camera.position.set(0, 0, 640)

  const pmrem = new THREE.PMREMGenerator(renderer)
  const envTex = pmrem.fromScene(new RoomEnvironment(), 0.04).texture

  const white = new THREE.MeshPhysicalMaterial({ color: 0xffffff, metalness: 0.35, roughness: 0.3, clearcoat: 1, clearcoatRoughness: 0.18, envMapIntensity: 1.1, envMap: envTex })
  const black = new THREE.MeshPhysicalMaterial({ color: 0x000000, metalness: 0, roughness: 0.5, clearcoat: 0.6, clearcoatRoughness: 0.3 })

  const group = new THREE.Group()
  const bevel = (t: number) => ({ bevelEnabled: true, bevelThickness: t, bevelSize: t * 0.8, bevelSegments: 4, curveSegments: 18 })

  const layer = (d: string[], mat: THREE.Material, depth: number, z: number, b = 1.4) => {
    const geo = new THREE.ExtrudeGeometry(shapesFrom(d), { depth, ...bevel(b) })
    const mesh = new THREE.Mesh(geo, mat)
    mesh.position.z = z
    group.add(mesh)
    return geo
  }

  const { tab, crossV, crossH } = CREST
  const geos = [
    layer([CREST.outer, rectPath(tab.x, tab.y, tab.w, tab.h, tab.r)], white, 16, 0, 2.2),
    layer([CREST.frame], black, 6, 16),
    layer([CREST.field], white, 6, 21, 1.2),
    layer([rectPath(crossV.x, crossV.y, crossV.w, crossV.h), rectPath(crossH.x, crossH.y, crossH.w, crossH.h)], black, 7, 26, 1),
    layer([...CREST.letters], black, 3, 17, 0.6),
  ]

  // SVG tem Y para baixo; centraliza e inverte
  // (o desenho ocupa x 6..194 e y 2..237, centro em 100, 119.5)
  group.children.forEach((m) => {
    m.position.x = -100
    m.position.y = -119.5
  })
  group.scale.set(1, -1, 1)
  const pivot = new THREE.Group()
  pivot.add(group)
  group.position.set(0, 0, -20)
  scene.add(pivot)

  const key = new THREE.DirectionalLight(0xffffff, 1.6)
  key.position.set(-200, 260, 400)
  scene.add(key)
  const gold = new THREE.PointLight(0xe0ad55, 9, 0, 1.2)
  gold.position.set(220, -60, 160)
  scene.add(gold)
  scene.add(new THREE.AmbientLight(0xffffff, 0.15))

  const target = { x: 0, y: 0 }
  const cur = { x: 0, y: 0 }
  let scroll = 0
  let raf = 0
  let visible = true
  const timer = new THREE.Timer()

  const resize = () => {
    const { clientWidth: w, clientHeight: h } = canvas
    if (!w || !h) return
    renderer.setSize(w, h, false)
    camera.aspect = w / h
    camera.position.z = w / h < 0.9 ? 820 : 640
    camera.updateProjectionMatrix()
  }
  const ro = new ResizeObserver(resize)
  ro.observe(canvas)
  resize()

  const io = new IntersectionObserver(([e]) => {
    visible = e.isIntersecting
    if (visible && !raf) loop()
  })
  io.observe(canvas)

  const loop = () => {
    if (!visible || document.hidden) {
      raf = 0
      return
    }
    timer.update()
    const t = timer.getElapsed()
    cur.x += (target.x - cur.x) * 0.06
    cur.y += (target.y - cur.y) * 0.06
    pivot.rotation.y = cur.x * 0.55 + Math.sin(t * 0.45) * 0.06 + scroll * 1.4
    pivot.rotation.x = -cur.y * 0.35 + Math.cos(t * 0.38) * 0.03
    pivot.position.y = Math.sin(t * 0.8) * 4 - scroll * 60
    pivot.scale.setScalar(1 - scroll * 0.18)
    gold.position.x = 260 * Math.cos(cur.x * 1.6 + 0.4)
    gold.position.y = -180 * cur.y + 40
    renderer.render(scene, camera)
    raf = requestAnimationFrame(loop)
  }
  const onVis = () => {
    if (!document.hidden && visible && !raf) loop()
  }
  document.addEventListener('visibilitychange', onVis)
  loop()

  return {
    setPointer: (x, y) => {
      target.x = x
      target.y = y
    },
    setScroll: (p) => {
      scroll = p
    },
    destroy: () => {
      cancelAnimationFrame(raf)
      ro.disconnect()
      io.disconnect()
      document.removeEventListener('visibilitychange', onVis)
      geos.forEach((g) => g.dispose())
      white.dispose()
      black.dispose()
      envTex.dispose()
      pmrem.dispose()
      renderer.dispose()
    },
  }
}
