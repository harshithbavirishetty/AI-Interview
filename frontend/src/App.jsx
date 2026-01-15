import { useState } from 'react';
import FileUpload from './components/FileUpload';
import QuizInterface from './components/QuizInterface';
import ResultPage from './components/ResultPage';
import './index.css';

function App() {
  const [step, setStep] = useState('upload'); // upload, assessment, result
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const [resumeData, setResumeData] = useState(null);
  const [assessment, setAssessment] = useState(null);
  const [scoreData, setScoreData] = useState(null);

  const handleFileUpload = async (file) => {
    setLoading(true);
    setError(null);
    const formData = new FormData();
    formData.append('resume', file);

    try {
      // 1. Upload Resume
      const uploadRes = await fetch('http://localhost:5000/api/upload', {
        method: 'POST',
        body: formData,
      });
      const uploadData = await uploadRes.json();
      if (!uploadRes.ok) throw new Error(uploadData.error || 'Upload failed');

      setResumeData(uploadData);

      // 2. Generate Assessment
      const genRes = await fetch('http://localhost:5000/api/generate-assessment', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ text: uploadData.fullText }),
      });
      const genData = await genRes.json();
      if (!genRes.ok) throw new Error(genData.error || 'Generation failed');

      setAssessment(genData);
      setStep('assessment');

    } catch (err) {
      console.error(err);
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const handleQuizSubmit = async (answers, score, percentage, isQualified) => {
    setLoading(true);
    const resultPayload = {
      candidateSummary: assessment.candidateSummary,
      questions: assessment.questions.map(q => ({
        text: q.text,
        userAnswer: answers[q.id],
        correctAnswer: q.correctAnswer,
        isCorrect: answers[q.id] === q.correctAnswer
      })),
      score,
      percentage,
      isQualified,
    };

    try {
      await fetch('http://localhost:5000/api/submit-result', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(resultPayload),
      });
      setScoreData(resultPayload);
      setStep('result');
    } catch (err) {
      console.error(err);
      setError('Failed to save results, but showing them anyway.');
      setScoreData(resultPayload);
      setStep('result');
    } finally {
      setLoading(false);
    }
  };

  const handleRestart = () => {
    setStep('upload');
    setResumeData(null);
    setAssessment(null);
    setScoreData(null);
    setError(null);
  };

  return (
    <div className="app-container">
      <header>
        <h1>AI Interview Assistant</h1>
      </header>

      <main>
        {loading && <div className="glass-card"><h2>Processing... please wait</h2></div>}

        {error && <div className="glass-card" style={{ borderColor: 'red' }}>
          <h3>Error</h3>
          <p>{error}</p>
          <button className="btn-primary" onClick={() => setError(null)}>Dismiss</button>
        </div>}

        {!loading && !error && (
          <>
            {step === 'upload' && <FileUpload onUpload={handleFileUpload} />}
            {step === 'assessment' && assessment && (
              <QuizInterface
                questions={assessment.questions}
                onSubmit={handleQuizSubmit}
              />
            )}
            {step === 'result' && scoreData && (
              <ResultPage
                data={scoreData}
                onRestart={handleRestart}
              />
            )}
          </>
        )}
      </main>
    </div>
  );
}

export default App;
