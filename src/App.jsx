import { useState } from 'react';
import reactLogo from './assets/react.svg';
import viteLogo from '/vite.svg';
import './App.css';
import Welcome from './Welcome';
import QuizQuestion from './quizQuestion';
import Result from './Result';
import questions from './questions';

function App() {
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [answers, setAnswers] = useState([]);
  const [showResult, setShowResult] = useState(false);
  const [showWelcome, setShowWelcome] = useState(true);

  const handleAnswer = (isCorrect) => {
    const newAnswers = [...answers, isCorrect ? 1 : 0];
    setAnswers(newAnswers);

    if (currentQuestionIndex >= questions.length - 1) {
      setShowResult(true);
    } else {
      setCurrentQuestionIndex(currentQuestionIndex + 1);
    }
  };

  const startTest = () => setShowWelcome(false);

  const restartTest = () => {
    setCurrentQuestionIndex(0);
    setAnswers([]);
    setShowResult(false);
    setShowWelcome(true);
  };

  return (
    <div className='flex min-h-screen justify-center items-center '>
      <div className='m-5 w-full max-w-xl rounded-3xl bg-white p-5 shadow-lg border-4 border-red-700 md:m-10 md:p-10'>
        {showWelcome && <Welcome onStart={startTest} />}
        {!showWelcome && !showResult && (
          <QuizQuestion
            question={questions[currentQuestionIndex]}
            handleAnswer={handleAnswer}
            currentQuestionIndex={currentQuestionIndex}
            questionNumber={currentQuestionIndex + 1}
            onAnswer={handleAnswer}
          />
        )}
        {showResult && <Result answers={answers} restartTest={restartTest} />}
      </div>
    </div>
  );
}

export default App;
