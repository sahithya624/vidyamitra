import { useState } from 'react';
import api from '../api/client';

interface PlanItem { week: number; topic: string; resources: string[] }
interface DailyItem { day: number; task: string }
interface PlanResponse { weeks: number; schedule: PlanItem[]; daily: DailyItem[] }

export default function Plan() {
  const [gaps, setGaps] = useState<string>('python, sql');
  const [weeks, setWeeks] = useState<number>(4);
  const [result, setResult] = useState<PlanResponse | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setResult(null);
    const payload = {
      gaps: gaps.split(',').map((s) => s.trim()).filter(Boolean),
      duration_weeks: weeks,
    };
    setLoading(true);
    try {
      const res = await api.post('/plan', payload);
      setResult(res.data);
    } catch (err: any) {
      setError(err?.response?.data || err.message || 'Failed to generate plan');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{ padding: 24 }}>
      <h2>Planner – Weekly/Daily Learning Schedule</h2>
      <form onSubmit={onSubmit}>
        <div style={{ marginBottom: 8 }}>
          <label>Skill Gaps (comma separated):</label>
          <input type="text" value={gaps} onChange={(e) => setGaps(e.target.value)} style={{ marginLeft: 8, width: '60%' }} />
        </div>
        <div style={{ marginBottom: 8 }}>
          <label>Duration (weeks):</label>
          <input type="number" min={1} max={12} value={weeks} onChange={(e) => setWeeks(parseInt(e.target.value || '1'))} style={{ marginLeft: 8, width: 80 }} />
        </div>
        <button type="submit" disabled={loading}>{loading ? 'Generating...' : 'Generate Plan'}</button>
      </form>

      {error && <p style={{ color: 'red' }}>{String(error)}</p>}

      {result && (
        <div style={{ marginTop: 16 }}>
          <h3>Total Weeks: {result.weeks}</h3>
          <h4>Schedule</h4>
          <ul>
            {(result.schedule || []).map((it, idx) => (
              <li key={idx}>
                <b>Week {it.week}</b>: {it.topic}
                <div>
                  <small>Resources:</small>
                  <ul>
                    {(it.resources || []).map((r, i) => (<li key={i}><a href={`https://www.google.com/search?q=${encodeURIComponent(r)}`} target="_blank">{r}</a></li>))}
                  </ul>
                </div>
              </li>
            ))}
          </ul>
          <h4>Daily</h4>
          <ul>
            {(result.daily || []).map((d, i) => (<li key={i}>Day {d.day}: {d.task}</li>))}
          </ul>
        </div>
      )}
    </div>
  );
}
