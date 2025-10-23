import { useEffect, useState } from 'react';
import api from '../api/client';

export default function Home() {
  const [data, setData] = useState<{ name?: string; status?: string } | null>(null);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let mounted = true;
    api.get('/')
      .then((res) => {
        if (mounted) setData(res.data);
      })
      .catch((err) => {
        if (mounted) setError(err.message || 'Failed to reach API');
      });
    return () => {
      mounted = false;
    };
  }, []);

  return (
    <div style={{ padding: 24 }}>
      <h1>VidyāMitra – The Intelligent Career Agent 🎓</h1>
      <p>Backend: {import.meta.env.VITE_API_BASE || 'http://127.0.0.1:8000'}</p>
      {data && (
        <div>
          <p><b>API Name:</b> {data.name}</p>
          <p><b>Status:</b> {data.status}</p>
        </div>
      )}
      {error && <p style={{ color: 'red' }}>{error}</p>}
      <p>Use the navigation to try Resume and Evaluate flows.</p>
    </div>
  );
}
