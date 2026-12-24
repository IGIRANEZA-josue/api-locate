import { test } from 'node:test';
import assert from 'node:assert/strict';
import { exampleUrl, parseHeaders, readResponseBody } from '../src/utils/apiTester.js';

test('builds example URLs without dropping base paths', () => {
  assert.equal(exampleUrl('https://example.com/v1/', '/items?limit=1'), 'https://example.com/v1/items?limit=1');
  assert.equal(exampleUrl('https://example.com/v1', 'items'), 'https://example.com/v1/items');
  assert.equal(exampleUrl('https://example.com/v1', 'https://other.example/items'), 'https://other.example/items');
  assert.equal(exampleUrl('', '/items'), '/items');
  assert.equal(exampleUrl('https://example.com', ''), 'https://example.com');
});

test('validates headers as a JSON object of strings', () => {
  assert.deepEqual(parseHeaders(''), {});
  assert.equal(parseHeaders('{"Authorization":"Bearer token"}').get('Authorization'), 'Bearer token');
  for (const value of ['{', 'null', '[]', '{"x": 5}', '{"bad name": "test"}']) {
    assert.throws(() => parseHeaders(value), /header/i);
  }
});

test('reads and limits response bodies, including empty bodies', async () => {
  assert.deepEqual(await readResponseBody(new Response(null)), { text: '', truncated: false });
  assert.deepEqual(await readResponseBody(new Response('hello'), 5), { text: 'hello', truncated: false });
  assert.deepEqual(await readResponseBody(new Response('hello world'), 5), { text: 'hello', truncated: true });
});

test('REST Countries preview uses the documented v5 demo and correct filters', async () => {
  const { FREE_API_CATALOG, searchFreeApis } = await import('../src/data/freeApiCatalog.js');
  const api = FREE_API_CATALOG.find((item) => item.slug === 'rest-countries-api');
  const endpoint = api.endpoints[0];
  assert.equal(exampleUrl(api.base_url, endpoint.path), 'https://api.restcountries.com/countries/v5/names.common/Canada');
  assert.equal(parseHeaders(JSON.stringify(endpoint.demo_headers)).get('authorization'), 'Bearer rc_live_demo');
  assert.equal(api.auth_type, 'bearer');
  assert.equal(api.pricing_model, 'freemium');
  assert.ok(searchFreeApis({ auth_type: 'bearer', pricing: 'freemium' }).includes(api));
  assert.ok(!searchFreeApis({ auth_type: 'none' }).includes(api));
  assert.ok(!searchFreeApis({ pricing: 'free' }).includes(api));
});

test('NASA preview is searchable and avoids retired endpoints', async () => {
  const { FREE_API_CATALOG, findFreeApi, searchFreeApis } = await import('../src/data/freeApiCatalog.js');
  const api = findFreeApi('nasa-open-apis');
  assert.ok(searchFreeApis({ q: 'nasa' }).includes(api));
  assert.ok(searchFreeApis({ q: 'space', auth_type: 'api_key', pricing: 'free' }).includes(api));
  assert.equal(new Set(FREE_API_CATALOG.map((item) => item.id)).size, FREE_API_CATALOG.length);
  // The seeded database listing must load from the backend, not from this preview.
  assert.equal(findFreeApi('nasa-open-science-astronomy-apis'), null);

  for (const endpoint of api.endpoints) {
    const url = new URL(exampleUrl(api.base_url, endpoint.path));
    assert.equal(endpoint.sample_request, `GET ${url.href}`);
    assert.doesNotMatch(url.pathname, /planetary\/apod|mars-photos/);
    assert.equal(url.searchParams.get('api_key'), url.hostname === 'api.nasa.gov' ? 'DEMO_KEY' : null);
    assert.doesNotThrow(() => JSON.parse(endpoint.sample_response));
  }
});

test('Simple Blog API preview is searchable and opens on a public read', async () => {
  const { FREE_API_CATALOG, findFreeApi, searchFreeApis } = await import('../src/data/freeApiCatalog.js');
  const api = findFreeApi('simple-blog-api-demo');
  assert.ok(searchFreeApis({ q: 'blog', auth_type: 'bearer', pricing: 'free' }).includes(api));
  assert.equal(new Set(FREE_API_CATALOG.map((item) => item.id)).size, FREE_API_CATALOG.length);
  // A database listing submitted under the API's own name must not be hidden by this preview.
  assert.equal(findFreeApi('simple-blog-api'), null);

  // The tester preselects the first endpoint, so it must be safe and need no login.
  const [first] = api.endpoints;
  assert.equal(first.http_method, 'GET');
  assert.equal(first.auth_required, 0);
  assert.equal(exampleUrl(api.base_url, first.path), 'https://type-script-v9s7.onrender.com/api/blogs');
});
