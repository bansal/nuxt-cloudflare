import { getSandbox } from '@cloudflare/sandbox'

interface ExecRequest {
  command?: string
  sandboxId?: string
}

export default defineEventHandler(async (event) => {
  const { command, sandboxId } = await readBody<ExecRequest>(event) ?? {}

  if (!command || typeof command !== 'string') {
    throw createError({
      statusCode: 400,
      statusMessage: 'Body must include a "command" string.',
    })
  }

  const env = event.context.cloudflare?.env
  if (!env?.Sandbox) {
    throw createError({
      statusCode: 500,
      statusMessage:
        'Sandbox binding unavailable. Run the worker with `wrangler dev`/`wrangler deploy` (Docker required).',
    })
  }

  const id = sandboxId || 'default'
  const sandbox = getSandbox(env.Sandbox, id)

  const result = await sandbox.exec(command)

  return {
    sandboxId: id,
    command,
    success: result.success,
    exitCode: result.exitCode,
    stdout: result.stdout,
    stderr: result.stderr,
  }
})
