import { useEffect, useState } from 'react';
import api from '../api/client';

interface ApiResponse {
  name?: string;
  status?: string;
}

export default function Home() {
  const [data, setData] = useState<ApiResponse | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let mounted = true;
    setLoading(true);
    api.get<ApiResponse>('/')
      .then((res) => {
        if (mounted) setData(res.data);
      })
      .catch((err) => {
        if (mounted) setError(err?.response?.data || err.message || 'Failed to load');
      })
      .finally(() => {
        if (mounted) setLoading(false);
      });
    return () => { mounted = false };
  }, []);

  return (
    <div>
      <div className="card">
        <h2>🎓 Welcome to VidyāMitra</h2>
        <p style={{ fontSize: '18px', color: '#4a5568', marginBottom: '24px' }}>
          Your Intelligent Career Agent - AI-powered resume evaluation, training, and career planning platform.
        </p>
        
        {loading && <p>Loading API status...</p>}
        {error && <div className="error">{String(error)}</div>}
        {data && (
          <div className="success">
            <p><b>✅ API Status:</b> {data.status}</p>
            <p><b>🚀 Service:</b> {data.name}</p>
          </div>
        )}
      </div>

      <div className="card">
        <h3>🔧 Available Tools</h3>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '16px', marginTop: '16px' }}>
          <div style={{ padding: '16px', border: '1px solid #e2e8f0', borderRadius: '8px' }}>
            <h4>📄 Resume Tools</h4>
            <p>Upload, parse, and build professional resumes</p>
          </div>
          <div style={{ padding: '16px', border: '1px solid #e2e8f0', borderRadius: '8px' }}>
            <h4>📊 Skill Evaluation</h4>
            <p>Analyze skills vs job benchmarks and get improvement feedback</p>
          </div>
          <div style={{ padding: '16px', border: '1px solid #e2e8f0', borderRadius: '8px' }}>
            <h4>📚 Learning Plans</h4>
            <p>Generate personalized training schedules and learning paths</p>
          </div>
          <div style={{ padding: '16px', border: '1px solid #e2e8f0', borderRadius: '8px' }}>
            <h4>🎯 Practice & Assessment</h4>
            <p>Take quizzes and mock interviews to improve your skills</p>
          </div>
          <div style={{ padding: '16px', border: '1px solid #e2e8f0', borderRadius: '8px' }}>
            <h4>💼 Job Matching</h4>
            <p>Find jobs that match your skills and preferences</p>
          </div>
          <div style={{ padding: '16px', border: '1px solid #e2e8f0', borderRadius: '8px' }}>
            <h4>📈 Progress Tracking</h4>
            <p>Monitor your improvement and career development journey</p>
          </div>
        </div>
      </div>
    </div>
  );
}
