import { useState } from 'react';
import { useStore } from './store';

const API_URL = 'http://localhost:8000/pipelines/parse';

export const SubmitButton = () => {
  const nodes = useStore((s) => s.nodes);
  const edges = useStore((s) => s.edges);
  const [loading, setLoading] = useState(false);
  const [response, setResponse] = useState(null);
  const [error, setError] = useState(null);

  const handleSubmit = async () => {
    setLoading(true);
    setError(null);
    setResponse(null);

    try {
      const res = await fetch(API_URL, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ nodes, edges }),
      });

      if (!res.ok) {
        const text = await res.text();
        throw new Error(text || `HTTP ${res.status}`);
      }

      const data = await res.json();
      setResponse(data);
    } catch (err) {
      setError(err.message || 'Request failed');
    } finally {
      setLoading(false);
    }
  };

  const closeAlert = () => {
    setResponse(null);
    setError(null);
  };

  const showSuccess = response !== null;
  const showError = error !== null;

  return (
    <>
      <footer className="app__footer">
        <button
          type="button"
          className="btn-submit"
          onClick={handleSubmit}
          disabled={loading}
        >
          {loading ? 'Sending...' : 'Submit'}
        </button>
      </footer>

      {(showSuccess || showError) && (
        <div className="alert-overlay" onClick={closeAlert}>
          <div
            className={`alert-modal ${showError ? 'alert-modal--error' : 'alert-modal--success'}`}
            onClick={(e) => e.stopPropagation()}
          >
            <h3 className="alert-title">
              {showError ? 'Error' : 'Pipeline Analysis'}
            </h3>
            {showSuccess && (
              <div className="alert-body">
                <p>Nodes: {response.num_nodes}</p>
                <p>Edges: {response.num_edges}</p>
                <p>Is Valid DAG: {response.is_dag ? 'Yes' : 'No'}</p>
              </div>
            )}
            {showError && <p className="alert-body">{error}</p>}
            <button type="button" className="alert-close" onClick={closeAlert}>
              Close
            </button>
          </div>
        </div>
      )}
    </>
  );
};
