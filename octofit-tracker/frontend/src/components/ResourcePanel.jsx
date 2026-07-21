import { useEffect, useMemo, useState } from 'react';
import { fetchCollection, getEndpointUrl } from '../lib/api';

function ResourcePanel({ title, resourceName, renderItem }) {
  const [items, setItems] = useState([]);
  const [count, setCount] = useState(0);
  const [meta, setMeta] = useState({});
  const [status, setStatus] = useState('loading');
  const [error, setError] = useState('');

  const endpointUrl = useMemo(() => getEndpointUrl(resourceName), [resourceName]);

  useEffect(() => {
    let isMounted = true;

    async function load() {
      try {
        setStatus('loading');
        const payload = await fetchCollection(resourceName);
        if (!isMounted) {
          return;
        }

        setItems(payload.items);
        setCount(payload.count);
        setMeta(payload.meta);
        setStatus('ready');
      } catch (fetchError) {
        if (!isMounted) {
          return;
        }

        setError(fetchError instanceof Error ? fetchError.message : 'Unknown error');
        setStatus('error');
      }
    }

    load();

    return () => {
      isMounted = false;
    };
  }, [resourceName]);

  return (
    <section className="card shadow-sm border-0">
      <div className="card-body">
        <h2 className="h4 mb-2">{title}</h2>
        <p className="text-body-secondary mb-3">Endpoint: {endpointUrl}</p>

        {status === 'loading' ? <p className="mb-0">Loading...</p> : null}

        {status === 'error' ? (
          <div className="alert alert-danger mb-0" role="alert">
            {error}
          </div>
        ) : null}

        {status === 'ready' ? (
          <>
            <p className="mb-3">
              <strong>Total:</strong> {count}
              {meta.page ? (
                <span className="ms-2 text-body-secondary">
                  (page {meta.page}
                  {meta.totalPages ? ` of ${meta.totalPages}` : ''})
                </span>
              ) : null}
            </p>

            {items.length === 0 ? (
              <p className="mb-0">No records found.</p>
            ) : (
              <ul className="list-group list-group-flush">
                {items.map((item, index) => (
                  <li
                    key={item._id ?? item.id ?? `${resourceName}-${index}`}
                    className="list-group-item px-0"
                  >
                    {renderItem(item)}
                  </li>
                ))}
              </ul>
            )}
          </>
        ) : null}
      </div>
    </section>
  );
}

export default ResourcePanel;
