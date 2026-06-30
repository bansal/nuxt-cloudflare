/// <reference types="@cloudflare/workers-types" />

import type { Sandbox } from '@cloudflare/sandbox'

export interface Env {
  Sandbox: DurableObjectNamespace<Sandbox>
  ASSETS: Fetcher
}
