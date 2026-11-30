<template>
  <section id="api-tester" class="card api-tester" aria-labelledby="tester-heading">
    <div class="tester-heading">
      <div>
        <p class="eyebrow">API playground</p>
        <h2 id="tester-heading">Test this API</h2>
        <p>Send a request and inspect the response right here.</p>
      </div>
    </div>

    <p class="tester-notice">Requests go directly from your browser to the URL below, not through API Locate. Check the URL before adding credentials. Requests may change data or incur charges.</p>
    <form @submit.prevent="sendRequest">
      <div v-if="api.endpoints?.length" class="form-group">
        <label for="tester-example" class="form-label">Endpoint example</label>
        <select id="tester-example" v-model="selectedEndpoint" class="select" @change="applyExample">
          <option value="">Custom request</option>
          <option v-for="(endpoint, index) in api.endpoints" :key="endpoint.id ?? index" :value="String(index)">
            {{ endpoint.http_method }} {{ endpoint.path }}{{ endpoint.summary ? ` — ${endpoint.summary}` : '' }}
          </option>
        </select>
      </div>
      <p v-if="selectedDemoHeaders" class="form-hint demo-note">This example uses the provider’s public demo key, prefilled in Headers &amp; request body. It returns sample data; use your own key for normal requests.</p>
      <div class="request-row">
        <div class="method-field">
          <label for="tester-method" class="form-label">Method</label>
          <select id="tester-method" v-model="method" class="select">
            <option v-for="item in methods" :key="item">{{ item }}</option>
          </select>
        </div>
        <div class="url-field">
          <label for="tester-url" class="form-label">Request URL</label>
          <input id="tester-url" v-model.trim="url" class="input" type="url" placeholder="https://api.example.com/resource" required />
        </div>
        <button type="submit" class="btn btn-primary send-button" :disabled="sending">{{ sending ? 'Sending…' : 'Send request' }}</button>
      </div>
      <p class="form-hint">Use a complete HTTP or HTTPS URL and replace any path parameters with real values.</p>
      <details class="tester-options">
        <summary>Headers &amp; request body</summary>
        <div class="form-group">
          <label for="tester-headers" class="form-label">Headers (JSON object)</label>
          <textarea id="tester-headers" v-model="headersText" class="textarea mono" spellcheck="false" placeholder='{"Authorization": "Bearer YOUR_TOKEN"}'></textarea>
          <p class="form-hint">Add authentication as required by the provider. Credentials are not saved; browser-restricted headers cannot be set.</p>
        </div>
        <div v-if="method !== 'GET' && method !== 'HEAD'" class="form-group">
          <label for="tester-body" class="form-label">Request body</label>
          <textarea id="tester-body" v-model="body" class="textarea mono" spellcheck="false" placeholder="Optional request body"></textarea>
        </div>
      </details>
    </form>

    <div class="tester-result" aria-live="polite">
      <p v-if="error" class="alert alert-warning">{{ error }}</p>
      <template v-if="response">
        <div class="response-heading">
          <h3>Response</h3>
          <span class="badge" :class="response.ok ? 'badge-free' : 'badge-warning'">{{ response.status }} {{ response.statusText }}</span>
          <span class="form-hint">{{ response.duration }} ms</span>
        </div>
        <pre class="code-block response-body">{{ response.body || '(Empty response body)' }}</pre>
        <p v-if="response.truncated" class="form-hint">Response truncated at 256 KB.</p>
      </template>
    </div>
    <p class="form-hint tester-footer">The provider must allow browser CORS requests. Redirects are not followed. If a request fails, check the URL, authentication and provider documentation, or try a tool like Postman.</p>
  </section>
</template>

<script setup>
import { computed, ref, watch, onBeforeUnmount } from 'vue';
import { exampleUrl, parseHeaders, readResponseBody } from '../utils/apiTester';

const props = defineProps({ api: { type: Object, required: true } });
const methods = ['GET', 'POST', 'PUT', 'PATCH', 'DELETE', 'HEAD'];
const selectedEndpoint = ref('');
const method = ref('GET');
const url = ref('');
const headersText = ref('');
const body = ref('');
const sending = ref(false);
const error = ref('');
const response = ref(null);
const selectedDemoHeaders = computed(() => selectedEndpoint.value !== '' && props.api.is_demo && props.api.endpoints?.[Number(selectedEndpoint.value)]?.demo_headers);
let controller;

function applyExample() {
  if (selectedEndpoint.value === '') return;
  const endpoint = props.api.endpoints?.[Number(selectedEndpoint.value)];
  if (!endpoint) return;
  const endpointMethod = String(endpoint.http_method || 'GET').toUpperCase();
  method.value = methods.includes(endpointMethod) ? endpointMethod : 'GET';
  url.value = exampleUrl(props.api.base_url, endpoint.path);
  // Only local preview listings may supply public demo headers. Never use headers from remote listings.
  if (props.api.is_demo && endpoint.demo_headers) headersText.value = JSON.stringify(endpoint.demo_headers, null, 2);
  response.value = null;
  error.value = '';
}

watch(() => props.api, (api) => {
  controller?.abort();
  controller = null;
  sending.value = false;
  selectedEndpoint.value = api.endpoints?.length ? '0' : '';
  method.value = 'GET';
  url.value = api.base_url || '';
  headersText.value = '';
  body.value = '';
  response.value = null;
  error.value = '';
  if (selectedEndpoint.value !== '') applyExample();
}, { immediate: true });
onBeforeUnmount(() => {
  controller?.abort();
  controller = null;
});

async function sendRequest() {
  error.value = '';
  response.value = null;
  let headers;
  try {
    const target = new URL(url.value);
    if (!['http:', 'https:'].includes(target.protocol) || target.username || target.password) throw new Error('Enter a valid HTTP or HTTPS URL without embedded credentials.');
    headers = parseHeaders(headersText.value);
  } catch (err) {
    error.value = err.message || 'Check the request URL and headers.';
    return;
  }

  sending.value = true;
  const requestController = new AbortController();
  controller = requestController;
  const timeout = setTimeout(() => requestController.abort(), 30000);
  const started = performance.now();
  try {
    const result = await fetch(url.value, {
      method: method.value,
      headers,
      body: method.value === 'GET' || method.value === 'HEAD' || !body.value ? undefined : body.value,
      credentials: 'omit',
      redirect: 'error',
      signal: requestController.signal
    });
    const content = await readResponseBody(result);
    if (controller !== requestController) return;
    let displayBody = content.text;
    if (!content.truncated) {
      try { displayBody = JSON.stringify(JSON.parse(displayBody), null, 2); } catch (_) { /* Plain text response. */ }
    }
    response.value = { status: result.status, statusText: result.statusText, ok: result.ok, duration: Math.round(performance.now() - started), body: displayBody, truncated: content.truncated };
  } catch (err) {
    if (controller !== requestController) return;
    error.value = err.name === 'AbortError'
      ? 'The request was cancelled or timed out after 30 seconds.'
      : 'Request failed. The provider may block browser requests (CORS), the URL may be unreachable, or the response may have redirected. Check the provider documentation.';
  } finally {
    clearTimeout(timeout);
    if (controller === requestController) {
      controller = null;
      sending.value = false;
    }
  }
}
</script>

<style scoped>
.api-tester { margin: 1.25rem 0; min-width: 0; scroll-margin-top: 1rem; }
.tester-heading h2 { font-size: 1.2rem; margin: 0.25rem 0; }
.tester-heading p:not(.eyebrow) { margin: 0 0 1rem; color: var(--text-secondary); font-size: 0.88rem; }
.tester-notice { padding: 0.75rem; border: 1px solid var(--border-subtle); border-radius: var(--radius-sm); background: var(--bg-surface-alt); font-size: 0.8rem; line-height: 1.5; }
.request-row { display: flex; gap: 0.6rem; align-items: end; }
.method-field { width: 115px; flex-shrink: 0; }
.url-field { flex: 1; min-width: 0; }
.send-button { min-height: 40px; white-space: nowrap; }
.demo-note { margin: -0.3rem 0 1rem; line-height: 1.5; }
.tester-options { margin-top: 1rem; }
.tester-options summary { cursor: pointer; font-weight: 600; font-size: 0.86rem; margin-bottom: 0.8rem; }
.tester-options .textarea { min-height: 80px; }
.tester-result { margin-top: 1rem; }
.response-heading { display: flex; align-items: center; flex-wrap: wrap; gap: 0.6rem; margin-bottom: 0.6rem; }
.response-heading h3 { font-size: 1rem; margin: 0; }
.response-body { max-height: 380px; overflow: auto; white-space: pre-wrap; overflow-wrap: anywhere; }
.tester-footer { margin-bottom: 0; line-height: 1.5; }
@media (max-width: 600px) { .request-row { flex-wrap: wrap; } .method-field { width: 100px; } .url-field { flex: 1 1 180px; } .send-button { width: 100%; } }
</style>
