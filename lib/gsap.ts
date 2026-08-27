/**
 * Central GSAP + ScrollTrigger setup.
 * Import from here instead of directly from 'gsap' to ensure plugins
 * are registered exactly once and only on the client.
 *
 * Usage in client components:
 *   import { gsap, ScrollTrigger } from '@/lib/gsap'
 */

// These imports are safe even during SSR — GSAP is tree-shaken to no-ops
// on the server. The `typeof window` guard below prevents plugin registration
// on the server where `document` doesn't exist.
import gsapCore from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

if (typeof window !== 'undefined') {
  gsapCore.registerPlugin(ScrollTrigger)
}

export { gsapCore as gsap, ScrollTrigger }
export default gsapCore
