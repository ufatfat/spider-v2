import { describe, expect, it } from 'vitest'
import type { HealthResponse } from '@spider/shared'
import app from './index'

describe('GET /api/health', () => {
  it('returns health payload', async () => {
    const response = await app.request('http://localhost/api/health')
    const json = (await response.json()) as HealthResponse

    expect(response.status).toBe(200)
    expect(json.data.status).toBe('ok')
  })
})
