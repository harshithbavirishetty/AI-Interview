import { useState } from 'react';

const QuizInterface = ({ questions, onSubmit }) => {
    const [currentIndex, setCurrentIndex] = useState(0);
    const [answers, setAnswers] = useState({});

    const handleOptionSelect = (optionKey) => {
        setAnswers({
            ...answers,
            [questions[currentIndex].id]: optionKey
        });
    };

    const handleNext = () => {
        if (currentIndex < questions.length - 1) {
            setCurrentIndex(currentIndex + 1);
        } else {
            finishQuiz();
        }
    };

    const finishQuiz = () => {
        // Calculate Score
        let score = 0;
        questions.forEach(q => {
            if (answers[q.id] === q.correctAnswer) {
                score += 1;
            }
        });

        const percentage = (score / questions.length) * 100;
        const isQualified = score >= 7; // 7 out of 10

        onSubmit(answers, score, percentage, isQualified);
    };

    const currentQuestion = questions[currentIndex];
    const selectedOption = answers[currentQuestion.id];

    return (
        <div className="glass-card">
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem' }}>
                <span>Question {currentIndex + 1} / {questions.length}</span>
                <span className="badge">{currentQuestion.difficulty}</span>
            </div>

            <h3>{currentQuestion.text}</h3>

            <div style={{ margin: '2rem 0' }}>
                {Object.entries(currentQuestion.options).map(([key, value]) => (
                    <button
                        key={key}
                        className={`option-btn ${selectedOption === key ? 'selected' : ''}`}
                        onClick={() => handleOptionSelect(key)}
                    >
                        <strong>{key}.</strong> {value}
                    </button>
                ))}
            </div>

            <div style={{ display: 'flex', justifyContent: 'flex-end' }}>
                <button
                    className="btn-primary"
                    onClick={handleNext}
                    disabled={!selectedOption}
                >
                    {currentIndex === questions.length - 1 ? 'Submit Assessment' : 'Next Question'}
                </button>
            </div>
        </div>
    );
};

export default QuizInterface;
