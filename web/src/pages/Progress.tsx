import { useEffect, useState } from 'react';
import api from '../api/client';

interface ProgressSummary { evaluations: number; quizzes: number; interviews: number }
interface ProgressData { summary: ProgressSummary; raw: Record<string, any> }

export default function Progress() {
  const [data, setData] = useState<ProgressData | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let mounted = true;
    setLoading(true);
    api.get<ProgressData>('/progress')
      .then((res) => {
        if (mounted) setData(res.data);
      })
      .catch((err) => {
        if (mounted) setError(err?.response?.data || err.message || 'Failed to load progress');
      })
      .finally(() => {
        if (mounted) setLoading(false);
      });
    return () => { mounted = false };
  }, []);

  return (
    <div style={{ padding: 24 }}>
      <h2>Progress</h2>
      {loading && <p>Loading...</p>}
      {error && <p style={{ color: 'red' }}>{String(error)}</p>}
      {data && (
        <div>
          <h3>Summary</h3>
          <ul>
            <li>Evaluations: {data.summary?.evaluations ?? 0}</li>
            <li>Quizzes: {data.summary?.quizzes ?? 0}</li>
            <li>Interviews: {data.summary?.interviews ?? 0}</li>
          </ul>
          <h3>Raw</h3>
          <pre style={{ whiteSpace: 'pre-wrap' }}>{JSON.stringify(data.raw || {}, null, 2)}</pre>
        </div>
      )}
    </div>
  );
}
