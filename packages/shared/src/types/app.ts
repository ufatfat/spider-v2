export const APP_NAME = 'Spider'

export interface HealthResponse {
  data: {
    status: 'ok'
    service: string
  }
  meta: {
    timestamp: string
  }
}
