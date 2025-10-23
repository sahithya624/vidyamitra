import { useState } from 'react';
import api from '../api/client';

interface ChatResp {
  role: string;
  reply: string;
  score_hint: number;
  tip?: string;
}

interface Turn {
  speaker: 'You' | 'Interviewer';
  text: string;
  meta?: string;
}

export default function Interview() {
  const [role, setRole] = useState<string>('Software Engineer');
  const [input, setInput] = useState<string>('');
  const [chat, setChat] = useState<Turn[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const send = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    const message = input.trim();
    if (!message) return;
    setChat((prev) => [...prev, { speaker: 'You', text: message }]);
    setInput('');
    setLoading(true);
    try {
      const res = await api.post<ChatResp>('/interview/chat', { role, message });
      const r = res.data;
      const meta = `Score hint: ${(r.score_hint * 100).toFixed(0)}%${r.tip ? ' • Tip: ' + r.tip : ''}`;
      setChat((prev) => [...prev, { speaker: 'Interviewer', text: r.reply, meta }]);
    } catch (err: any) {
      setError(err?.response?.data || err.message || 'Failed to send');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{ padding: 24 }}>
      <h2>Mock Interview – Chat</h2>
      <div style={{ marginBottom: 12 }}>
        <label>Role:</label>
        <input type="text" value={role} onChange={(e) => setRole(e.target.value)} style={{ marginLeft: 8, width: '40%' }} />
      </div>
      <div style={{ border: '1px solid #eee', borderRadius: 6, padding: 12, minHeight: 200, marginBottom: 12 }}>
        {chat.length === 0 && <div style={{ color: '#888' }}>Start the conversation with a greeting or self-introduction.</div>}
        {chat.map((t, i) => (
          <div key={i} style={{ marginBottom: 8 }}>
            <b>{t.speaker}:</b> {t.text}
            {t.meta && <div style={{ fontSize: 12, color: '#666' }}>{t.meta}</div>}
          </div>
        ))}
      </div>
      <form onSubmit={send} style={{ display: 'flex', gap: 8 }}>
        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Type your response..."
          style={{ flex: 1 }}
        />
        <button type="submit" disabled={loading}>{loading ? 'Sending...' : 'Send'}</button>
      </form>
      {error && <p style={{ color: 'red' }}>{String(error)}</p>}
    </div>
  );
}
