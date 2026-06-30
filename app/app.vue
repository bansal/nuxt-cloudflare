<script setup lang="ts">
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
    result.value = await $fetch<ExecResponse>('/api/exec', {
      method: 'POST',
      body: { command: command.value, sandboxId: sandboxId.value },
    })
  } catch (e: any) {
    error.value = e?.data?.statusMessage || e?.message || 'Request failed'
  } finally {
    loading.value = false
  }
}
</script>

<template>
  <div class="page">
    <h1>Cloudflare Sandbox Runner</h1>
    <p class="hint">
      POST a command to <code>/api/exec</code> and it runs via
      <code>sandbox.exec()</code> on a Cloudflare Sandbox.
    </p>

    <form class="form" @submit.prevent="run">
      <label>
        Sandbox ID
        <input v-model="sandboxId" type="text" placeholder="default" />
      </label>
      <label>
        Command
        <textarea v-model="command" rows="3" spellcheck="false" />
      </label>
      <button type="submit" :disabled="loading">
        {{ loading ? 'Running…' : 'Run command' }}
      </button>
    </form>

    <p v-if="error" class="error">{{ error }}</p>

    <div v-if="result" class="result">
      <div class="meta">
        <span :class="['badge', result.success ? 'ok' : 'fail']">
          exit {{ result.exitCode }}
        </span>
        <span>sandbox: {{ result.sandboxId }}</span>
      </div>
      <h3>stdout</h3>
      <pre>{{ result.stdout || '(empty)' }}</pre>
      <h3 v-if="result.stderr">stderr</h3>
      <pre v-if="result.stderr" class="stderr">{{ result.stderr }}</pre>
    </div>
  </div>
</template>

<style scoped>
.page {
  max-width: 720px;
  margin: 3rem auto;
  padding: 0 1rem;
  font-family: ui-sans-serif, system-ui, -apple-system, sans-serif;
  color: #1f2933;
}
h1 { margin-bottom: 0.25rem; }
.hint { color: #62748e; margin-top: 0; }
code {
  background: #f1f5f9;
  padding: 0.1rem 0.35rem;
  border-radius: 4px;
  font-size: 0.85em;
}
.form { display: flex; flex-direction: column; gap: 1rem; margin: 1.5rem 0; }
label { display: flex; flex-direction: column; gap: 0.35rem; font-weight: 600; }
input, textarea {
  font: inherit;
  padding: 0.6rem 0.7rem;
  border: 1px solid #cbd5e1;
  border-radius: 8px;
  font-family: ui-monospace, SFMono-Regular, Menlo, monospace;
}
button {
  align-self: flex-start;
  background: #f6821f;
  color: white;
  border: none;
  padding: 0.6rem 1.2rem;
  border-radius: 8px;
  font-weight: 600;
  cursor: pointer;
}
button:disabled { opacity: 0.6; cursor: default; }
.error { color: #b91c1c; font-weight: 600; }
.result { border-top: 1px solid #e2e8f0; padding-top: 1rem; }
.meta { display: flex; gap: 1rem; align-items: center; color: #62748e; }
.badge { padding: 0.15rem 0.5rem; border-radius: 999px; font-weight: 700; color: white; }
.badge.ok { background: #16a34a; }
.badge.fail { background: #dc2626; }
pre {
  background: #0f172a;
  color: #e2e8f0;
  padding: 0.9rem;
  border-radius: 8px;
  overflow-x: auto;
  white-space: pre-wrap;
  word-break: break-word;
}
pre.stderr { color: #fca5a5; }
</style>
