// Starts the recorded LocalGov Drupal, then Nuxt: Druxt reads Drupal's schemas
// as it starts. A loading page answers on the site's port until Nuxt has
// something to show. With DRUXT_BASE_URL set, the site reads that Drupal and no
// recording starts.
import { start } from '@druxt/example-tools/start'

// The recording: LocalGov Drupal's demo council, with its services, guides,
// news, events and directories.
await start({ preset: 'localgov' })
