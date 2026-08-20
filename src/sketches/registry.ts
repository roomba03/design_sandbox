// Central sketch registry: metadata and component references used by the gallery and router.
// -- this file is the list of sketches the gallery uses to know what to show.
import type { SketchMeta } from './types'
import BlankTemplate from './blank-template'
import FramerIntro from './framer-intro'
import GsapTimeline from './gsap-timeline'
import ThreeScene from './three-scene'
import Canvas2DParticles from './canvas2d-particles'
import InteractiveCursor from './interactive-cursor'
import StarAnimation from './star-animation'
import Practice from './practice'
import TwoDish from './two_dish'

export const sketches: SketchMeta[] = [
  {
    slug: 'blank-template',
    title: 'Blank Template',
    description: 'Empty starter — copy this file to begin a new idea.',
    tags: ['starter'],
    component: BlankTemplate,
  },
  {
    slug: 'framer-intro',
    title: 'Framer Motion Intro',
    description: 'Draggable, springy cards with layout and exit animation.',
    tags: ['framer-motion', 'gesture'],
    component: FramerIntro,
    folder: 'Examples',
  },
  {
    slug: 'gsap-timeline',
    title: 'GSAP Timeline',
    description: 'Scrubbable timeline with staggered easing and color tweens.',
    tags: ['gsap', 'timeline'],
    component: GsapTimeline,
    folder: 'Examples',
  },
  {
    slug: 'three-scene',
    title: 'Three.js Scene',
    description: 'Floating WebGL mesh with orbit controls and live material params.',
    tags: ['three', 'webgl', '3d'],
    component: ThreeScene,
    folder: 'Examples',
  },
  {
    slug: 'canvas2d-particles',
    title: 'Canvas2D Flow Field',
    description: 'Simplex-noise particle flow field that reacts to the cursor.',
    tags: ['canvas2d', 'generative', 'noise'],
    component: Canvas2DParticles,
    folder: 'Examples',
  },
  {
    slug: 'interactive-cursor',
    title: 'Magnetic Cursor',
    description: 'Cursor-following trail and magnetic hover buttons.',
    tags: ['gesture', 'cursor'],
    component: InteractiveCursor,
    folder: 'Examples',
  },
  {
    slug: 'star-animation',
    title: 'Stars on a Fogged Up Window',
    description: 'Fog window drawing animation with interactive stars.',
    tags: ['animation', 'stars', 'canvas2d'],
    component: StarAnimation,
  },
  {
    slug: 'practice',
    title: 'Fireflies',
    description: 'Drifting fireflies with soft flicker and ambient pulses in a pink-lit night.',
    tags: ['canvas2d', 'fireflies', 'glow'],
    component: Practice,
  },
  {
    slug: 'two-dish',
    title: 'Cheffing It Up',
    description: 'A frying pan flicks and tosses golden chunks of food through the air on a loop.',
    tags: [],
    component: TwoDish,
  },
]

export function getSketch(slug: string) {
  return sketches.find((s) => s.slug === slug)
}

export function folderSlug(name: string) {
  return name.toLowerCase().replace(/\s+/g, '-')
}

export function getFolders() {
  const folders = new Map<string, SketchMeta[]>()
  for (const s of sketches) {
    if (!s.folder) continue
    if (!folders.has(s.folder)) folders.set(s.folder, [])
    folders.get(s.folder)!.push(s)
  }
  return folders
}

export function getFolderBySlug(slug: string) {
  for (const [name, items] of getFolders()) {
    if (folderSlug(name) === slug) return { name, items }
  }
  return undefined
}
