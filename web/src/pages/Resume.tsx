import { useState } from 'react';
import api from '../api/client';

interface ParseResponse {
  text?: string;
  education?: string[];
  experience?: string[];
  skills?: string[];
}

export default function Resume() {
  const [file, setFile] = useState<File | null>(null);
  const [result, setResult] = useState<ParseResponse | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setResult(null);
    if (!file) {
      setError('Please select a file');
      return;
    }
    const form = new FormData();
    form.append('file', file, file.name);
    setLoading(true);
    try {
      const res = await api.post('/resume/parse', form, { headers: { 'Content-Type': 'multipart/form-data' } });
      setResult(res.data);
    } catch (err: any) {
      setError(err?.response?.data || err.message || 'Failed to parse');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{ padding: 24 }}>
      <h2>Resume – Upload & Parse</h2>
      <form onSubmit={onSubmit}>
        <input type="file" accept=".pdf,.docx,.txt" onChange={(e) => setFile(e.target.files?.[0] || null)} />
        <button type="submit" disabled={loading} style={{ marginLeft: 12 }}>
          {loading ? 'Parsing...' : 'Parse Resume'}
        </button>
      </form>

      {error && <p style={{ color: 'red' }}>{String(error)}</p>}

      {result && (
        <div style={{ marginTop: 16 }}>
          <h3>Extracted Text (truncated)</h3>
          <textarea readOnly value={result.text || ''} rows={10} style={{ width: '100%' }} />
          <h3>Education</h3>
          <pre>{JSON.stringify(result.education || [], null, 2)}</pre>
          <h3>Experience</h3>
          <pre>{JSON.stringify(result.experience || [], null, 2)}</pre>
          <h3>Skills</h3>
          <pre>{JSON.stringify(result.skills || [], null, 2)}</pre>
        </div>
      )}
    </div>
  );
}
