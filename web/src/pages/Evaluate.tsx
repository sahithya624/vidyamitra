import { useState } from 'react';
import api from '../api/client';

interface EvalResponse {
  role: string;
  eligibility_score: number;
  matched: string[];
  gaps: string[];
  feedback: string[];
}

const ROLES = ['Data Analyst', 'Full Stack Developer', 'ML Engineer', 'Custom'];

export default function Evaluate() {
  const [skills, setSkills] = useState<string>('python, sql');
  const [role, setRole] = useState<string>('Data Analyst');
  const [customRole, setCustomRole] = useState<string>('');
  const [result, setResult] = useState<EvalResponse | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setResult(null);
    const roleToUse = role === 'Custom' ? (customRole || 'Software Engineer') : role;
    const payload = {
      skills: skills.split(',').map((s) => s.trim()).filter(Boolean),
      target_role: roleToUse,
    };
    setLoading(true);
    try {
      const res = await api.post('/evaluate', payload);
      setResult(res.data);
    } catch (err: any) {
      setError(err?.response?.data || err.message || 'Failed to evaluate');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{ padding: 24 }}>
      <h2>Evaluator – Skill Mapping & Eligibility</h2>
      <form onSubmit={onSubmit}>
        <div style={{ marginBottom: 8 }}>
          <label>Skills (comma separated):</label>
          <input
            type="text"
            value={skills}
            onChange={(e) => setSkills(e.target.value)}
            style={{ marginLeft: 8, width: '60%' }}
          />
        </div>
        <div style={{ marginBottom: 8 }}>
          <label>Target Role:</label>
          <select value={role} onChange={(e) => setRole(e.target.value)} style={{ marginLeft: 8 }}>
            {ROLES.map((r) => (
              <option key={r} value={r}>{r}</option>
            ))}
          </select>
          {role === 'Custom' && (
            <input
              type="text"
              placeholder="Custom role"
              value={customRole}
              onChange={(e) => setCustomRole(e.target.value)}
              style={{ marginLeft: 8 }}
            />
          )}
        </div>
        <button type="submit" disabled={loading}>{loading ? 'Evaluating...' : 'Evaluate'}</button>
      </form>

      {error && <p style={{ color: 'red' }}>{String(error)}</p>}

      {result && (
        <div style={{ marginTop: 16 }}>
          <h3>Eligibility Score: {result.eligibility_score}%</h3>
          <p><b>Role:</b> {result.role}</p>
          <h4>Matched</h4>
          <pre>{JSON.stringify(result.matched || [], null, 2)}</pre>
          <h4>Gaps</h4>
          <pre>{JSON.stringify(result.gaps || [], null, 2)}</pre>
          <h4>Feedback</h4>
          <ul>
            {(result.feedback || []).map((f, i) => (<li key={i}>{f}</li>))}
          </ul>
        </div>
      )}
    </div>
  );
}
