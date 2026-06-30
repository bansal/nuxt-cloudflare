<script setup lang="ts">
import { ref } from 'vue'

interface ExecResponse {
  sandboxId: string
  command: string
  success: boolean
  exitCode: number
  stdout: string
  stderr: string
}

const command = ref('echo "Hello from the Cloudflare Sandbox"')
const sandboxId = ref('default')
const loading = ref(false)
const error = ref<string | null>(null)
const result = ref<ExecResponse | null>(null)

async function run() {
  loading.value = true
  error.value = null
  result.value = null
  try {
    const res = await fetch('/api/exec', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        command: command.value,
        sandboxId: sandboxId.value,
      }),
    })
    const data = await res.json()
    if (!res.ok) {
      throw new Error(data.error || res.statusText)
    }
    result.value = data as ExecResponse
  } catch (e: unknown) {
    error.value = e instanceof Error ? e.message : 'Request failed'
  } finally {
    loading.value = false
  }
}
</script>

<template>
  <UContainer class="py-12">
    <div class="max-w-2xl mx-auto space-y-6">
      <div>
        <h1 class="text-2xl font-bold text-highlighted">
          Cloudflare Sandbox Runner
        </h1>
        <p class="mt-1 text-muted">
          Vue SPA + Hono worker on Cloudflare. POST a command to
          <code class="px-1 py-0.5 rounded bg-muted text-sm font-mono">/api/exec</code>
          and it runs via
          <code class="px-1 py-0.5 rounded bg-muted text-sm font-mono">sandbox.exec()</code>
          on a Cloudflare Sandbox.
        </p>
      </div>

      <UCard>
        <form class="space-y-4" @submit.prevent="run">
          <UFormField label="Sandbox ID">
            <UInput v-model="sandboxId" placeholder="default" />
          </UFormField>
          <UFormField label="Command">
            <UTextarea
              v-model="command"
              :rows="3"
              spellcheck="false"
              class="font-mono"
            />
          </UFormField>
          <UButton type="submit" :loading="loading">
            Run command
          </UButton>
        </form>
      </UCard>

      <UAlert
        v-if="error"
        color="error"
        variant="subtle"
        :title="error"
        icon="i-lucide-circle-alert"
      />

      <UCard v-if="result">
        <div class="flex items-center gap-3 mb-4 text-sm text-muted">
          <UBadge
            :color="result.success ? 'success' : 'error'"
            variant="subtle"
          >
            exit {{ result.exitCode }}
          </UBadge>
          <span>sandbox: {{ result.sandboxId }}</span>
        </div>

        <h3 class="text-sm font-semibold text-highlighted mb-2">stdout</h3>
        <pre class="p-4 rounded-lg bg-inverted text-inverted text-sm font-mono whitespace-pre-wrap wrap-break-word">{{ result.stdout || '(empty)' }}</pre>

        <template v-if="result.stderr">
          <h3 class="text-sm font-semibold text-error mt-4 mb-2">stderr</h3>
          <pre class="p-4 rounded-lg bg-inverted text-error text-sm font-mono whitespace-pre-wrap wrap-break-word">{{ result.stderr }}</pre>
        </template>
      </UCard>
    </div>
  </UContainer>
</template>
