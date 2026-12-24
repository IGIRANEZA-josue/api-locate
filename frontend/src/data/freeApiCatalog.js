const starterTags = (names) => names.map((name, index) => ({ id: index + 1, name, slug: name.toLowerCase().replace(/[^a-z0-9]+/g, '-') }));

// Public APIs and demos used as a clearly-labelled local preview when the API Locate
// backend has not been configured yet. These entries are never written to a DB.
export const FREE_API_CATALOG = [
  {
    id: -108,
    name: 'Simple Blog API',
    slug: 'simple-blog-api-demo',
    provider_name: 'IGIRANEZA-josue',
    provider_website_url: 'https://github.com/IGIRANEZA-josue/type-script',
    category_name: 'Developer Tools & Utilities',
    category_slug: 'developer-tools',
    short_description: 'A small REST API for practising CRUD and JWT login with blog posts and user accounts.',
    full_description: 'Read blog posts without logging in, or register to create, update, and delete your own.\n\nTo write posts, send a JSON body with name, email, and password to /api/auth/register (or email and password to /api/auth/login) using the header Content-Type: application/json. Then send the returned token as Authorization: Bearer YOUR_TOKEN. Tokens last 7 days.\n\nBlog responses publicly include the author’s name and email address, so register with test details.',
    base_url: 'https://type-script-v9s7.onrender.com',
    docs_url: 'https://type-script-v9s7.onrender.com/docs',
    website_url: 'https://github.com/IGIRANEZA-josue/type-script',
    auth_type: 'bearer',
    auth_details: 'Reading posts needs no login. Creating, updating, and deleting posts needs a bearer token from register or login.',
    pricing_model: 'free',
    pricing_details: 'Free demo service.',
    rate_limit_info: 'No published rate limit. Intended for demos and learning.',
    https_supported: 1,
    cors_supported: 'yes',
    verification_level: 'unverified',
    operational_status: 'unknown',
    source_type: 'preview',
    is_seed_data: 1,
    is_demo: true,
    tags: starterTags(['blog', 'crud', 'rest', 'jwt', 'free-api']),
    endpoints: [
      { id: 'blog-list', http_method: 'GET', path: '/api/blogs', summary: 'List all blogs', description: 'Returns every post, newest first.', auth_required: 0, sample_request: 'GET https://type-script-v9s7.onrender.com/api/blogs', sample_response: '[{\n  "_id": "BLOG_ID",\n  "title": "my first blog",\n  "content": "this is my first blog",\n  "author": { "_id": "USER_ID", "name": "Test User", "email": "test@example.com" },\n  "createdAt": "2026-12-17T08:58:50.351Z"\n}]' },
      { id: 'blog-get', http_method: 'GET', path: '/api/blogs/{id}', summary: 'Get a blog by ID', description: 'Replace {id} with an _id from the blog list.', auth_required: 0, sample_request: 'GET https://type-script-v9s7.onrender.com/api/blogs/{id}' },
      { id: 'blog-register', http_method: 'POST', path: '/api/auth/register', summary: 'Register a new user', description: 'Creates an account and returns a token.', auth_required: 0, sample_request: '{\n  "name": "Test User",\n  "email": "test@example.com",\n  "password": "YOUR_PASSWORD"\n}', sample_response: '{\n  "token": "YOUR_TOKEN",\n  "user": { "id": "USER_ID", "name": "Test User", "email": "test@example.com" }\n}' },
      { id: 'blog-login', http_method: 'POST', path: '/api/auth/login', summary: 'Log in', description: 'Returns a token for an existing account.', auth_required: 0, sample_request: '{\n  "email": "test@example.com",\n  "password": "YOUR_PASSWORD"\n}', sample_response: '{\n  "token": "YOUR_TOKEN",\n  "user": { "id": "USER_ID", "name": "Test User", "email": "test@example.com" }\n}' },
      { id: 'blog-create', http_method: 'POST', path: '/api/blogs', summary: 'Create a blog', description: 'Requires title and content. Use multipart/form-data to include an image.', auth_required: 1, sample_request: '{\n  "title": "My post",\n  "content": "Hello from API Locate"\n}' },
      { id: 'blog-update', http_method: 'PUT', path: '/api/blogs/{id}', summary: 'Update your blog', description: 'Only the author can update a post.', auth_required: 1, sample_request: '{\n  "title": "Updated blog title"\n}' },
      { id: 'blog-delete', http_method: 'DELETE', path: '/api/blogs/{id}', summary: 'Delete your blog', description: 'Only the author can delete a post.', auth_required: 1, sample_request: 'DELETE https://type-script-v9s7.onrender.com/api/blogs/{id}', sample_response: '{\n  "message": "Blog deleted successfully"\n}' }
    ]
  },
  {
    id: -101,
    name: 'Open-Meteo Weather API',
    slug: 'open-meteo-weather-api',
    provider_name: 'Open-Meteo',
    provider_website_url: 'https://open-meteo.com',
    category_name: 'Weather & Environment',
    category_slug: 'weather-environment',
    short_description: 'Free global weather forecasts and historical weather data with no API key required for non-commercial use.',
    full_description: 'Open-Meteo provides global weather forecasts, historical weather data, and climate information through a simple JSON API. No API key is required for non-commercial use. Check the provider terms for usage limits and commercial licensing.',
    base_url: 'https://api.open-meteo.com/v1',
    docs_url: 'https://open-meteo.com/en/docs',
    website_url: 'https://open-meteo.com',
    auth_type: 'none',
    auth_details: 'No API key required for non-commercial use.',
    pricing_model: 'free',
    pricing_details: 'Free for non-commercial use; consult provider terms for commercial use and limits.',
    rate_limit_info: 'Usage limits apply. See official documentation for current terms.',
    https_supported: 1,
    cors_supported: 'yes',
    verification_level: 'unverified',
    operational_status: 'unknown',
    source_type: 'preview',
    is_seed_data: 1,
    is_demo: true,
    tags: starterTags(['weather', 'forecast', 'no-auth', 'free-api']),
    endpoints: [{ id: 'weather-forecast', http_method: 'GET', path: '/forecast?latitude=-1.94&longitude=30.06&current=temperature_2m', summary: 'Get the current weather forecast for Kigali', description: 'Replace the latitude and longitude with the location you want to forecast.', auth_required: 0, sample_request: 'GET https://api.open-meteo.com/v1/forecast?latitude=-1.94&longitude=30.06&current=temperature_2m', sample_response: '{\n  "current": { "temperature_2m": 24.1, "time": "2026-11-24T12:00" }\n}' }]
  },
  {
    id: -102,
    name: 'REST Countries API',
    slug: 'rest-countries-api',
    provider_name: 'REST Countries',
    provider_website_url: 'https://restcountries.com',
    category_name: 'Open Data & Education',
    category_slug: 'open-data-education',
    short_description: 'Look up country names, capitals, currencies, languages, flags, and population.',
    full_description: 'REST Countries provides country information in JSON. The v5 API requires a bearer key; the provider offers a public demo key for trying a sample response. The older v1–v4 endpoints have been retired.',
    base_url: 'https://api.restcountries.com/countries/v5',
    docs_url: 'https://restcountries.com/docs/countries',
    website_url: 'https://restcountries.com',
    auth_type: 'bearer',
    auth_details: 'Bearer API key required. The example uses the provider’s public demo key; sign up for your own key for normal use.',
    pricing_model: 'freemium',
    pricing_details: 'A free plan and paid plans are available. See provider documentation for current limits.',
    rate_limit_info: 'See the provider documentation for current limits.',
    https_supported: 1,
    cors_supported: 'unknown',
    verification_level: 'unverified',
    operational_status: 'unknown',
    source_type: 'preview',
    is_seed_data: 1,
    is_demo: true,
    tags: starterTags(['countries', 'open-data', 'free-api']),
    endpoints: [{ id: 'country-name', http_method: 'GET', path: '/names.common/Canada', summary: 'Try the provider’s country demo', description: 'Uses the provider’s public demo key and returns a sample response. Sign up for a key to query the live dataset.', auth_required: 1, demo_headers: { Authorization: 'Bearer rc_live_demo' }, sample_request: 'GET https://api.restcountries.com/countries/v5/names.common/Canada\nAuthorization: Bearer rc_live_demo' }]

  },
  {
    id: -103,
    name: 'JSONPlaceholder API',
    slug: 'jsonplaceholder-api',
    provider_name: 'JSONPlaceholder',
    provider_website_url: 'https://jsonplaceholder.typicode.com',
    category_name: 'Developer Tools & Utilities',
    category_slug: 'developer-tools',
    short_description: 'A free fake REST API for prototyping and learning with posts, users, albums, comments, and todos.',
    full_description: 'JSONPlaceholder is a lightweight mock REST API for tutorials, prototypes, and frontend development. It offers sample resources such as posts, comments, albums, photos, todos, and users without an API key.',
    base_url: 'https://jsonplaceholder.typicode.com',
    docs_url: 'https://jsonplaceholder.typicode.com/guide/',
    website_url: 'https://jsonplaceholder.typicode.com',
    auth_type: 'none',
    auth_details: 'No API key required.',
    pricing_model: 'free',
    pricing_details: 'Free public testing service.',
    rate_limit_info: 'Intended for demos and learning; not a production data backend.',
    https_supported: 1,
    cors_supported: 'yes',
    verification_level: 'unverified',
    operational_status: 'unknown',
    source_type: 'preview',
    is_seed_data: 1,
    is_demo: true,
    tags: starterTags(['testing', 'mock-data', 'rest', 'no-auth']),
    endpoints: [{ id: 'sample-post', http_method: 'GET', path: '/posts/1', summary: 'Fetch a sample post', description: 'Returns a fixture post for trying out fetch clients and UI states.', auth_required: 0, sample_request: 'GET https://jsonplaceholder.typicode.com/posts/1', sample_response: '{\n  "userId": 1,\n  "id": 1,\n  "title": "sunt aut facere repellat provident",\n  "body": "quia et suscipit..."\n}' }]
  },
  {
    id: -107,
    name: 'NASA Open APIs',
    slug: 'nasa-open-apis',
    provider_name: 'NASA',
    provider_website_url: 'https://www.nasa.gov',
    category_name: 'Open Data & Education',
    category_slug: 'open-data-education',
    short_description: 'Astronomy Picture of the Day, near-Earth asteroids, daily Earth photos from space, and NASA’s image library.',
    full_description: 'NASA publishes free JSON APIs for space imagery and science data. The api.nasa.gov examples use NASA’s public DEMO_KEY, which is limited to 30 requests per hour and 50 per day per IP address; get your own free key at api.nasa.gov for regular use. Astronomy Picture of the Day and the image library are on separate NASA hosts and need no key. Some Astronomy Picture of the Day images are copyrighted, so check the credit before reusing them.',
    base_url: 'https://api.nasa.gov',
    docs_url: 'https://api.nasa.gov',
    website_url: 'https://www.nasa.gov',
    auth_type: 'api_key',
    auth_details: 'Pass a free key in the api_key query parameter. The examples use NASA’s public DEMO_KEY.',
    pricing_model: 'free',
    pricing_details: 'Free. Registering for a personal key raises the request limits.',
    rate_limit_info: 'Default 1,000 requests/hour with a personal key; DEMO_KEY allows 30/hour and 50/day per IP address.',
    https_supported: 1,
    cors_supported: 'yes',
    verification_level: 'unverified',
    operational_status: 'unknown',
    source_type: 'preview',
    is_seed_data: 1,
    is_demo: true,
    tags: starterTags(['space', 'open-data', 'education', 'free-api']),
    endpoints: [
      { id: 'nasa-apod', http_method: 'GET', path: 'https://science.nasa.gov/wp-json/wp/v2/apod-basic?per_page=1', summary: 'Get the latest Astronomy Picture of the Day', description: 'Returns a one-item list. The image file is in hdurl; url is the article page. Replaces the retired api.nasa.gov/planetary/apod endpoint.', auth_required: 0, sample_request: 'GET https://science.nasa.gov/wp-json/wp/v2/apod-basic?per_page=1', sample_response: '[{\n  "date": "2026-12-23",\n  "title": "The Missing Corpse in SNR G156.2+5.7",\n  "media_type": "image",\n  "hdurl": "https://assets.science.nasa.gov/content/dam/science/cds/apod/apod/2026/december/SNR_G1562_57.png"\n}]' },
      { id: 'nasa-neo-feed', http_method: 'GET', path: '/neo/rest/v1/feed?start_date=2026-12-23&end_date=2026-12-23&api_key=DEMO_KEY', summary: 'List asteroids passing near Earth', description: 'Returns close approaches by date. The date range can span up to 7 days.', auth_required: 1, sample_request: 'GET https://api.nasa.gov/neo/rest/v1/feed?start_date=2026-12-23&end_date=2026-12-23&api_key=DEMO_KEY', sample_response: '{\n  "element_count": 8,\n  "near_earth_objects": { "2026-12-23": [{ "name": "208023 (1999 AQ10)", "is_potentially_hazardous_asteroid": true }] }\n}' },
      { id: 'nasa-epic', http_method: 'GET', path: '/EPIC/api/natural?api_key=DEMO_KEY', summary: 'Get the latest full-disc photos of Earth', description: 'Returns metadata for the most recent natural-colour images from the EPIC camera on the DSCOVR spacecraft.', auth_required: 1, sample_request: 'GET https://api.nasa.gov/EPIC/api/natural?api_key=DEMO_KEY', sample_response: '[{\n  "image": "epic_1b_20261221005515",\n  "date": "2026-12-21 00:50:27",\n  "centroid_coordinates": { "lat": -29.055176, "lon": 170.148926 }\n}]' },
      { id: 'nasa-image-search', http_method: 'GET', path: 'https://images-api.nasa.gov/search?q=artemis&media_type=image&page_size=3', summary: 'Search the NASA image library', description: 'Searches the NASA Image and Video Library.', auth_required: 0, sample_request: 'GET https://images-api.nasa.gov/search?q=artemis&media_type=image&page_size=3', sample_response: '{\n  "collection": { "items": [{ "data": [{ "title": "Artemis Logo RGB", "center": "HQ", "media_type": "image" }] }] }\n}' }
    ]
  },
  {
    id: -104,
    name: 'PokeAPI',
    slug: 'pokeapi',
    provider_name: 'PokeAPI Community',
    provider_website_url: 'https://pokeapi.co',
    category_name: 'Open Data & Education',
    category_slug: 'open-data-education',
    short_description: 'Explore Pokémon game data, species, abilities, items, and moves through a free public REST API.',
    full_description: 'PokeAPI is a community-maintained RESTful API for Pokémon-related game data. It is useful for learning API integration and building fan projects. No API key is required; follow the published usage policy and attribution guidance.',
    base_url: 'https://pokeapi.co/api/v2',
    docs_url: 'https://pokeapi.co/docs/v2',
    website_url: 'https://pokeapi.co',
    auth_type: 'none',
    auth_details: 'No API key required.',
    pricing_model: 'free',
    pricing_details: 'Free community service; consult the official usage policy before production use.',
    rate_limit_info: 'Respect the service usage policy and cache responses where practical.',
    https_supported: 1,
    cors_supported: 'yes',
    verification_level: 'unverified',
    operational_status: 'unknown',
    source_type: 'preview',
    is_seed_data: 1,
    is_demo: true,
    tags: starterTags(['education', 'games', 'rest', 'no-auth']),
    endpoints: [{ id: 'pokemon', http_method: 'GET', path: '/pokemon/pikachu', summary: 'Get Pokémon data by name', description: 'Returns a Pokémon resource and its game data.', auth_required: 0, sample_request: 'GET https://pokeapi.co/api/v2/pokemon/pikachu', sample_response: '{\n  "name": "pikachu",\n  "base_experience": 112,\n  "height": 4\n}' }]
  },
  {
    id: -105,
    name: 'Frankfurter Exchange Rates API',
    slug: 'frankfurter-exchange-rates-api',
    provider_name: 'Frankfurter',
    provider_website_url: 'https://frankfurter.dev',
    category_name: 'Payments & FinTech',
    category_slug: 'payments-fintech',
    short_description: 'Free foreign-exchange reference rates based on data from central banks, with no API key required.',
    full_description: 'Frankfurter exposes foreign-exchange reference rates from central banks in a simple HTTP API. No API key is required. Rates are informational and should not be treated as guaranteed executable trading prices.',
    base_url: 'https://api.frankfurter.dev/v1',
    docs_url: 'https://frankfurter.dev',
    website_url: 'https://frankfurter.dev',
    auth_type: 'none',
    auth_details: 'No API key required.',
    pricing_model: 'free',
    pricing_details: 'Free public reference-rate service.',
    rate_limit_info: 'See provider documentation; avoid abusive request patterns.',
    https_supported: 1,
    cors_supported: 'yes',
    verification_level: 'unverified',
    operational_status: 'unknown',
    source_type: 'preview',
    is_seed_data: 1,
    is_demo: true,
    tags: starterTags(['exchange-rates', 'currency', 'finance', 'no-auth']),
    endpoints: [{ id: 'exchange-rates', http_method: 'GET', path: '/latest?base=USD&symbols=EUR,RWF', summary: 'Get recent USD exchange rates', description: 'Returns available reference rates for the requested currencies.', auth_required: 0, sample_request: 'GET https://api.frankfurter.dev/v1/latest?base=USD&symbols=EUR,RWF', sample_response: '{\n  "base": "USD",\n  "date": "2026-11-23",\n  "rates": { "EUR": 0.86, "RWF": 1450.0 }\n}' }]
  },
  {
    id: -106,
    name: 'Open Library Books API',
    slug: 'open-library-books-api',
    provider_name: 'Internet Archive · Open Library',
    provider_website_url: 'https://openlibrary.org',
    category_name: 'Open Data & Education',
    category_slug: 'open-data-education',
    short_description: 'Search a public catalog of books, authors, editions, and subjects with open endpoints.',
    full_description: 'Open Library is an open, community-editable book catalog maintained by the Internet Archive. Its APIs support book search, work and edition lookups, and cover images. No API key is needed for common read-only catalog requests; use the service politely and review its API guidelines.',
    base_url: 'https://openlibrary.org',
    docs_url: 'https://openlibrary.org/developers/api',
    website_url: 'https://openlibrary.org',
    auth_type: 'none',
    auth_details: 'No API key required for public catalog reads.',
    pricing_model: 'free',
    pricing_details: 'Free public catalog access; review service usage guidelines.',
    rate_limit_info: 'Be considerate; identify your application where recommended by the provider.',
    https_supported: 1,
    cors_supported: 'yes',
    verification_level: 'unverified',
    operational_status: 'unknown',
    source_type: 'preview',
    is_seed_data: 1,
    is_demo: true,
    tags: starterTags(['books', 'education', 'open-data', 'no-auth']),
    endpoints: [{ id: 'book-search', http_method: 'GET', path: '/search.json?q=Kigali&limit=5', summary: 'Search book records', description: 'Searches the public catalog and returns matching works and editions.', auth_required: 0, sample_request: 'GET https://openlibrary.org/search.json?q=Kigali&limit=5', sample_response: '{\n  "numFound": 2,\n  "docs": [{ "title": "Rwanda: The Bradt Travel Guide" }]\n}' }]
  }
];

export const FREE_API_TAGS = [...new Map(FREE_API_CATALOG.flatMap((api) => api.tags).map((tag) => [tag.slug, tag])).values()];

export const FREE_API_CATEGORIES = [...new Map(FREE_API_CATALOG.map((api) => [api.category_slug, {
  id: api.category_slug,
  slug: api.category_slug,
  name: api.category_name,
  description: `Free public APIs for ${api.category_name.toLowerCase()}.`,
  api_count: FREE_API_CATALOG.filter((item) => item.category_slug === api.category_slug).length
}])).values()];

const FREE_API_ALIASES = {
  'open-meteo': 'open-meteo-weather-api',
  'open-meteo-weather-forecast-api': 'open-meteo-weather-api',
  'rest-countries': 'rest-countries-api',
  jsonplaceholder: 'jsonplaceholder-api',
  'exchange-rates-api': 'frankfurter-exchange-rates-api',
  'open-library': 'open-library-books-api',
  nasa: 'nasa-open-apis'
};

const clickedApiCache = new Map();

export function cacheApiListing(api) {
  if (!api?.slug) return;
  clickedApiCache.set(String(api.slug), { ...api, is_directory_preview: true });
}

export function findFreeApi(slug) {
  const normalizedSlug = String(slug);
  if (clickedApiCache.has(normalizedSlug)) return clickedApiCache.get(normalizedSlug);
  const canonicalSlug = FREE_API_ALIASES[normalizedSlug] || normalizedSlug;
  return FREE_API_CATALOG.find((api) => api.slug === canonicalSlug) || null;
}

export function searchFreeApis(filters = {}) {
  let results = FREE_API_CATALOG.filter((api) => {
    const q = String(filters.q || '').trim().toLowerCase();
    const matchesQ = !q || `${api.name} ${api.provider_name} ${api.short_description} ${api.tags.map((tag) => tag.name).join(' ')}`.toLowerCase().includes(q);
    const matchesCategory = !filters.category || filters.category === api.category_slug;
    const matchesPricing = !filters.pricing || (filters.pricing === 'free_or_freemium' ? ['free', 'freemium'].includes(api.pricing_model) : filters.pricing === api.pricing_model);
    const matchesAuth = !filters.auth_type || filters.auth_type === api.auth_type;
    const matchesProvider = !filters.provider || api.provider_name.toLowerCase().includes(String(filters.provider).toLowerCase());
    const matchesTag = !filters.tag || api.tags.some((tag) => tag.slug === filters.tag);
    return matchesQ && matchesCategory && matchesPricing && matchesAuth && matchesProvider && matchesTag;
  });
  if (filters.sort === 'alphabetical') results = [...results].sort((a, b) => a.name.localeCompare(b.name));
  return results;
}
