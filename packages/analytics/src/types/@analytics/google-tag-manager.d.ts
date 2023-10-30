// GitHub issue: https://github.com/DavidWells/analytics/issues/380
declare module '@analytics/google-tag-manager' {
  import type { AnalyticsPlugin } from 'analytics'

  export interface GoogleTagManagerConfig {
    auth?: string
    containerId: string
    customScriptSrc?: string
    dataLayerName?: string
    debug?: boolean
    execution?: string
    preview?: string
    enabled?: boolean
  }

  function googleTagManager(config: GoogleTagManagerConfig): AnalyticsPlugin

  export default googleTagManager
}
