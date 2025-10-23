import { Link, Route, Routes } from 'react-router-dom'
import './App.css'
import Home from './pages/Home'
import Resume from './pages/Resume'
import Evaluate from './pages/Evaluate'
import Plan from './pages/Plan'
import Quiz from './pages/Quiz'
import Interview from './pages/Interview'
import Jobs from './pages/Jobs'
import Progress from './pages/Progress'

function App() {
  return (
    <div>
      <header className="app-header">
        <div className="container" style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
          <h2 style={{ margin: 0, marginRight: 24 }}>VidyāMitra</h2>
          <nav className="nav" style={{ display: 'flex', gap: 12 }}>
            <Link to="/">Home</Link>
            <Link to="/resume">Resume</Link>
            <Link to="/evaluate">Evaluate</Link>
            <Link to="/plan">Plan</Link>
            <Link to="/quiz">Quiz</Link>
            <Link to="/interview">Interview</Link>
            <Link to="/jobs">Jobs</Link>
            <Link to="/progress">Progress</Link>
          </nav>
        </div>
      </header>
      <main className="container">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/resume" element={<Resume />} />
          <Route path="/evaluate" element={<Evaluate />} />
          <Route path="/plan" element={<Plan />} />
          <Route path="/quiz" element={<Quiz />} />
          <Route path="/interview" element={<Interview />} />
          <Route path="/jobs" element={<Jobs />} />
          <Route path="/progress" element={<Progress />} />
        </Routes>
      </main>
    </div>
  )
}

export default App
