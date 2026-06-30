import { getSandbox, Sandbox } from '@cloudflare/sandbox'
import { Hono } from 'hono'
import type { Env } from './env'

export { Sandbox }

const app = new Hono<{ Bindings: Env }>()

app.post('/api/exec', async (c) => {
  const body = await c.req.json<{ command?: string; sandboxId?: string }>().catch(() => null)

  if (!body?.command || typeof body.command !== 'string') {
    return c.json({ error: 'Body must include a "command" string.' }, 400)
  }

  if (!c.env.Sandbox) {
    return c.json(
      {
        error:
          'Sandbox binding unavailable. Run with `vite dev`/`wrangler deploy` (Docker required).',
      },
      500,
    )
  }

  const id = body.sandboxId || 'default'
  const sandbox = getSandbox(c.env.Sandbox, id)
  const result = await sandbox.exec(body.command)

  return c.json({
    sandboxId: id,
    command: body.command,
    success: result.success,
    exitCode: result.exitCode,
    stdout: result.stdout,
    stderr: result.stderr,
  })
})

export default app
