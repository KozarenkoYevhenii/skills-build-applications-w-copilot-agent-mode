const codespaceName = import.meta.env.VITE_CODESPACE_NAME;

export const API_BASE_URL = codespaceName
  ? `https://${codespaceName}-8000.app.github.dev/api`
  : 'http://localhost:8000/api';

export function getEndpointUrl(resourceName) {
  const clean = String(resourceName).replace(/^\/+|\/+$/g, '');
  return `${API_BASE_URL}/${clean}/`;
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
  const url = getEndpointUrl(resourceName);
  const response = await fetch(url);

  if (!response.ok) {
    throw new Error(`Request failed (${response.status}) for ${url}`);
  }

  const json = await response.json();
  return normalizeCollectionPayload(json);
}
