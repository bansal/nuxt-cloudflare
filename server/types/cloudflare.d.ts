/// <reference types="@cloudflare/workers-types" />
import type { Sandbox } from '@cloudflare/sandbox'

export interface CloudflareEnv {
  Sandbox: DurableObjectNamespace<Sandbox>
  ASSETS: Fetcher
}

declare module 'h3' {
  interface H3EventContext {
    cloudflare?: {
      request: Request
      env: CloudflareEnv
      context: ExecutionContext
    }
  }
}

export {}
