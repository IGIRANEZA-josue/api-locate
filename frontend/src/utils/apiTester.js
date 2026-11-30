// Preserve a base URL's path when an endpoint starts with a slash.
export function exampleUrl(baseUrl, path) {
  const endpoint = String(path || '').trim();
  if (/^https?:\/\//i.test(endpoint)) return endpoint;
  if (!baseUrl) return endpoint;
  if (!endpoint) return baseUrl;
  return `${String(baseUrl).replace(/\/+$/, '')}/${endpoint.replace(/^\/+/, '')}`;
}

export function parseHeaders(text) {
  if (!text.trim()) return {};
  let parsed;
  try { parsed = JSON.parse(text); } catch (_) { throw new Error('Headers must be a valid JSON object of string values.'); }
  if (!parsed || Array.isArray(parsed) || typeof parsed !== 'object' || Object.values(parsed).some((value) => typeof value !== 'string')) {
    throw new Error('Headers must be a valid JSON object of string values.');
  }
  try { return new Headers(parsed); } catch (_) { throw new Error('One or more header names or values are invalid.'); }
}

export async function readResponseBody(response, limit = 256 * 1024) {
  if (!response.body) return { text: '', truncated: false };
  const reader = response.body.getReader();
  const decoder = new TextDecoder();
  let text = '';
  let size = 0;
  try {
    while (true) {
      const { done, value } = await reader.read();
      if (done) return { text: text + decoder.decode(), truncated: false };
      const remaining = limit - size;
      if (value.length > remaining) {
        text += decoder.decode(value.subarray(0, remaining), { stream: true }) + decoder.decode();
        await reader.cancel();
        return { text, truncated: true };
      }
      size += value.length;
      text += decoder.decode(value, { stream: true });
    }
  } finally {
    reader.releaseLock();
  }
}
