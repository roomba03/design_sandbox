// Shared type definitions for sketch metadata used across the app.
// -- this file defines the shape of the sketch data used across the app.
import type { ComponentType } from 'react'

export interface SketchMeta {
  slug: string
  title: string
  description: string
  tags: string[]
  component: ComponentType
  folder?: string
}
