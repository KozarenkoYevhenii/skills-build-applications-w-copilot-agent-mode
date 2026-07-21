const configuredCodespaceName = import.meta.env.VITE_CODESPACE_NAME;

function getCodespaceNameFromHostname() {
  if (typeof window === 'undefined') {
    return '';
  }

  const { hostname } = window.location;
  const match = hostname.match(/^(.*)-5173\.app\.github\.dev$/);
  return match?.[1] ?? '';
}

const inferredCodespaceName = getCodespaceNameFromHostname();
const resolvedCodespaceName = configuredCodespaceName || inferredCodespaceName;

const codespaceApiBase = resolvedCodespaceName
  ? `https://${resolvedCodespaceName}-8000.app.github.dev/api`
  : '';

const localhostApiBase = 'http://localhost:8000/api';
const relativeApiBase = '/api';

export const API_BASE_URL = codespaceApiBase || localhostApiBase;

function getApiBaseCandidates() {
  const candidates = [codespaceApiBase, localhostApiBase, relativeApiBase].filter(Boolean);
  return [...new Set(candidates)];
}

export function getEndpointUrl(resourceName) {
  const clean = String(resourceName).replace(/^\/+|\/+$/g, '');
  return `${API_BASE_URL}/${clean}/`;
}

function getEndpointUrlForBase(baseUrl, resourceName) {
  const clean = String(resourceName).replace(/^\/+|\/+$/g, '');
  return `${baseUrl}/${clean}/`;
}

export function normalizeCollectionPayload(payload) {
  if (Array.isArray(payload)) {
    return { items: payload, count: payload.length, meta: {} };
  }

  const source = payload ?? {};
  const items =
    source.data ??
    source.results ??
    source.items ??
    source.records ??
    source.collection ??
    source.rows ??
    [];

  const arrayItems = Array.isArray(items) ? items : [];

  return {
    items: arrayItems,
    count: Number(source.count ?? source.total ?? arrayItems.length),
    meta: {
      page: source.page ?? null,
      pageSize: source.pageSize ?? source.limit ?? null,
      totalPages: source.totalPages ?? null,
      next: source.next ?? null,
      previous: source.previous ?? null,
    },
  };
}

export async function fetchCollection(resourceName) {
  const urls = getApiBaseCandidates().map((base) =>
    getEndpointUrlForBase(base, resourceName)
  );

  let lastError = null;

  for (const url of urls) {
    try {
      const response = await fetch(url);
      if (!response.ok) {
        lastError = new Error(`Request failed (${response.status}) for ${url}`);
        continue;
      }

      const json = await response.json();
      return normalizeCollectionPayload(json);
    } catch (error) {
      lastError = error;
    }
  }

  throw lastError ?? new Error('Failed to fetch data from all API base URLs');
}
