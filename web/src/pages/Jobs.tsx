import { useState } from 'react';
import api from '../api/client';

interface JobItem { title: string; company: string; location: string; match: number }
interface JobsResponse { query_skills: string; results: JobItem[] }

export default function Jobs() {
  const [skills, setSkills] = useState<string>('python, react');
  const [location, setLocation] = useState<string>('Remote');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [data, setData] = useState<JobsResponse | null>(null);

  const search = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setData(null);
    const payload = {
      skills: skills.split(',').map((s) => s.trim()).filter(Boolean),
      location: location.trim() || undefined,
    };
    setLoading(true);
    try {
      const res = await api.post<JobsResponse>('/jobs', payload);
      setData(res.data);
    } catch (err: any) {
      setError(err?.response?.data || err.message || 'Failed to fetch jobs');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{ padding: 24 }}>
      <h2>Job Matcher</h2>
      <form onSubmit={search} style={{ marginBottom: 16 }}>
        <label>Skills:</label>
        <input type="text" value={skills} onChange={(e) => setSkills(e.target.value)} style={{ margin: '0 12px', width: '50%' }} />
        <label>Location:</label>
        <input type="text" value={location} onChange={(e) => setLocation(e.target.value)} style={{ margin: '0 12px', width: '25%' }} />
        <button type="submit" disabled={loading}>{loading ? 'Searching...' : 'Search'}</button>
      </form>

      {error && <p style={{ color: 'red' }}>{String(error)}</p>}

      {data && (
        <div>
          <div style={{ marginBottom: 8 }}><b>Query Skills:</b> {data.query_skills}</div>
          <ul>
            {(data.results || []).map((j, i) => (
              <li key={i} style={{ marginBottom: 8 }}>
                <div><b>{j.title}</b> @ {j.company}</div>
                <div>{j.location} • Match: {(j.match * 100).toFixed(0)}%</div>
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}
