import { Hono } from 'hono'
import { APP_NAME } from '@spider/shared'

const app = new Hono()

app.get('/api/health', (c) => {
  return c.json({
    data: {
      status: 'ok',
      service: APP_NAME,
    },
    meta: {
      timestamp: new Date().toISOString(),
    },
  })
})

export default app
