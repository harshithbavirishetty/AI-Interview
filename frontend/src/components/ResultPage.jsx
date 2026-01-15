import { useState } from 'react';

const ResultPage = ({ data, onRestart }) => {
    const [showDetails, setShowDetails] = useState(false);
    const { score, percentage, isQualified, candidateSummary, questions } = data;

    return (
        <div className="glass-card" style={{ maxWidth: '800px' }}>
            <h2>Assessment Complete</h2>

            <div style={{ margin: '2rem 0' }}>
                <div className="result-score">{score} / 10</div>
                <h3>{percentage}%</h3>

                <div style={{
                    padding: '10px',
                    background: isQualified ? 'rgba(76, 201, 240, 0.2)' : 'rgba(233, 69, 96, 0.2)',
                    borderRadius: '8px',
                    display: 'inline-block',
                    marginTop: '1rem',
                    border: `1px solid ${isQualified ? 'var(--success-color)' : 'var(--accent-color)'}`
                }}>
                    {isQualified ? 'QUALIFIED FOR NEXT ROUND' : 'NOT QUALIFIED'}
                </div>
            </div>

            <div style={{ textAlign: 'left', background: 'rgba(0,0,0,0.2)', padding: '1rem', borderRadius: '8px' }}>
                <h4>Candidate Profile</h4>
                <p><strong>Domain:</strong> {candidateSummary.domain}</p>
                <p><strong>Experience:</strong> {candidateSummary.experienceLevel}</p>
                <p><strong>Skills:</strong></p>
                <div>
                    {candidateSummary.extractedSkills.map((skill, i) => (
                        <span key={i} className="badge">{skill}</span>
                    ))}
                </div>
            </div>

            <div style={{ marginTop: '2rem' }}>
                <button className="btn-primary" onClick={() => setShowDetails(!showDetails)} style={{ marginRight: '1rem', background: '#2a2a40' }}>
                    {showDetails ? 'Hide Details' : 'Review Answers'}
                </button>
                <button className="btn-primary" onClick={onRestart}>
                    Start New Assessment
                </button>
            </div>

            {showDetails && (
                <div style={{ marginTop: '2rem', textAlign: 'left' }}>
                    {questions.map((q, i) => (
                        <div key={i} style={{
                            marginTop: '1rem',
                            padding: '1rem',
                            border: '1px solid var(--glass-border)',
                            borderRadius: '8px',
                            borderLeft: `5px solid ${q.isCorrect ? 'var(--success-color)' : 'var(--accent-color)'}`
                        }}>
                            <p><strong>Q{i + 1}:</strong> {q.text}</p>
                            <p style={{ color: q.isCorrect ? 'var(--success-color)' : 'var(--accent-color)' }}>
                                Your Answer: {q.userAnswer} {q.isCorrect ? '(Correct)' : '(Incorrect)'}
                            </p>
                            {!q.isCorrect && (
                                <p style={{ color: 'var(--text-dim)' }}>Correct Answer: {q.correctAnswer}</p>
                            )}
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
};

export default ResultPage;
