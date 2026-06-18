// Central sketch registry: metadata and component references used by the gallery and router.
// -- this file is the list of sketches the gallery uses to know what to show.
import type { SketchMeta } from './types'
import BlankTemplate from './blank-template'
import FramerIntro from './framer-intro'
import GsapTimeline from './gsap-timeline'
import ThreeScene from './three-scene'
import Canvas2DParticles from './canvas2d-particles'
import InteractiveCursor from './interactive-cursor'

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
  },
  {
    slug: 'gsap-timeline',
    title: 'GSAP Timeline',
    description: 'Scrubbable timeline with staggered easing and color tweens.',
    tags: ['gsap', 'timeline'],
    component: GsapTimeline,
  },
  {
    slug: 'three-scene',
    title: 'Three.js Scene',
    description: 'Floating WebGL mesh with orbit controls and live material params.',
    tags: ['three', 'webgl', '3d'],
    component: ThreeScene,
  },
  {
    slug: 'canvas2d-particles',
    title: 'Canvas2D Flow Field',
    description: 'Simplex-noise particle flow field that reacts to the cursor.',
    tags: ['canvas2d', 'generative', 'noise'],
    component: Canvas2DParticles,
  },
  {
    slug: 'interactive-cursor',
    title: 'Magnetic Cursor',
    description: 'Cursor-following trail and magnetic hover buttons.',
    tags: ['gesture', 'cursor'],
    component: InteractiveCursor,
  },
]

export function getSketch(slug: string) {
  return sketches.find((s) => s.slug === slug)
}
