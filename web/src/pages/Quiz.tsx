import { useState } from 'react';
import api from '../api/client';

interface Question {
  q: string;
  options: string[];
  answer: string;
  explanation?: string;
}

interface QuizResponse { questions: Question[] }

const DIFFICULTIES = ['easy', 'medium', 'hard'];

export default function Quiz() {
  const [domain, setDomain] = useState<string>('Python');
  const [difficulty, setDifficulty] = useState<string>('easy');
  const [count, setCount] = useState<number>(5);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [questions, setQuestions] = useState<Question[]>([]);
  const [answers, setAnswers] = useState<Record<number, string>>({});
  const [submitted, setSubmitted] = useState(false);

  const startQuiz = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setSubmitted(false);
    setAnswers({});
    setQuestions([]);
    setLoading(true);
    try {
      const res = await api.post<QuizResponse>('/quiz', { domain, difficulty, count });
      setQuestions(res.data.questions || []);
    } catch (err: any) {
      setError(err?.response?.data || err.message || 'Failed to load quiz');
    } finally {
      setLoading(false);
    }
  };

  const onChoose = (idx: number, opt: string) => {
    setAnswers((prev) => ({ ...prev, [idx]: opt }));
  };

  const onSubmitAnswers = () => {
    setSubmitted(true);
  };

  const correctCount = submitted
    ? questions.reduce((acc, q, i) => acc + ((answers[i] || '') === q.answer ? 1 : 0), 0)
    : 0;

  return (
    <div style={{ padding: 24 }}>
      <h2>Quiz – Practice Questions</h2>
      <form onSubmit={startQuiz} style={{ marginBottom: 16 }}>
        <label>Domain:</label>
        <input type="text" value={domain} onChange={(e) => setDomain(e.target.value)} style={{ margin: '0 12px' }} />
        <label>Difficulty:</label>
        <select value={difficulty} onChange={(e) => setDifficulty(e.target.value)} style={{ margin: '0 12px' }}>
          {DIFFICULTIES.map((d) => (
            <option key={d} value={d}>{d}</option>
          ))}
        </select>
        <label>Count:</label>
        <input type="number" min={1} max={20} value={count} onChange={(e) => setCount(parseInt(e.target.value || '1'))} style={{ margin: '0 12px', width: 80 }} />
        <button type="submit" disabled={loading}>{loading ? 'Loading...' : 'Start Quiz'}</button>
      </form>

      {error && <p style={{ color: 'red' }}>{String(error)}</p>}

      {questions.length > 0 && (
        <div>
          {questions.map((q, idx) => (
            <div key={idx} style={{ marginBottom: 16, padding: 12, border: '1px solid #eee', borderRadius: 6 }}>
              <div style={{ marginBottom: 8 }}>
                <b>Q{idx + 1}.</b> {q.q}
              </div>
              <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap' }}>
                {q.options.map((opt, i) => {
                  const chosen = answers[idx] === opt;
                  const isCorrect = submitted && opt === q.answer;
                  const isWrong = submitted && chosen && opt !== q.answer;
                  return (
                    <button
                      key={i}
                      type="button"
                      onClick={() => onChoose(idx, opt)}
                      disabled={submitted}
                      style={{
                        padding: '6px 10px',
                        borderRadius: 6,
                        border: '1px solid #ddd',
                        background: chosen ? '#eef' : '#fff',
                        ...(isCorrect ? { borderColor: '#2e7d32', background: '#e8f5e9' } : {}),
                        ...(isWrong ? { borderColor: '#c62828', background: '#ffebee' } : {}),
                      }}
                    >
                      {opt}
                    </button>
                  );
                })}
              </div>
              {submitted && (
                <div style={{ marginTop: 8 }}>
                  <div><b>Answer:</b> {q.answer}</div>
                  {q.explanation && <div><i>{q.explanation}</i></div>}
                </div>
              )}
            </div>
          ))}

          {!submitted ? (
            <button onClick={onSubmitAnswers}>Submit Answers</button>
          ) : (
            <div style={{ marginTop: 12 }}>
              <b>Score:</b> {correctCount} / {questions.length}
            </div>
          )}
        </div>
      )}
    </div>
  );
}
