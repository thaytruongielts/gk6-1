import React, { useState, useCallback } from 'react';
import Header from './components/Header';
import Quiz from './components/Quiz';
import Results from './components/Results';
import { quizQuestions } from './constants';

const App: React.FC = () => {
  const [userAnswers, setUserAnswers] = useState<Record<string, string>>({});
  const [isSubmitted, setIsSubmitted] = useState<boolean>(false);
  const [score, setScore] = useState<number>(0);

  const handleAnswerChange = useCallback((questionId: string, answer: string) => {
    setUserAnswers(prev => ({
      ...prev,
      [questionId]: answer,
    }));
  }, []);

  const handleSubmit = () => {
    let correctAnswers = 0;
    quizQuestions.forEach(question => {
      const userAnswer = userAnswers[question.id]?.trim().toLowerCase();
      const correctAnswer = Array.isArray(question.correctAnswer) 
        ? question.correctAnswer.map(ans => ans.toLowerCase())
        : [question.correctAnswer.toLowerCase()];
      
      if (userAnswer && correctAnswer.includes(userAnswer)) {
        correctAnswers++;
      }
    });

    const calculatedScore = (10 * correctAnswers) / quizQuestions.length;
    setScore(parseFloat(calculatedScore.toFixed(2)));
    setIsSubmitted(true);
    window.scrollTo(0, 0);
  };

  const handleRestart = () => {
    setUserAnswers({});
    setIsSubmitted(false);
    setScore(0);
  };

  return (
    <div className="min-h-screen text-gray-800 dark:text-gray-200 transition-colors duration-300">
      <Header />
      <main className="max-w-4xl mx-auto p-4 sm:p-6 md:p-8">
        {isSubmitted ? (
          <Results 
            score={score}
            totalQuestions={quizQuestions.length}
            onRestart={handleRestart}
          />
        ) : (
          <Quiz 
            questions={quizQuestions}
            userAnswers={userAnswers}
            onAnswerChange={handleAnswerChange}
            onSubmit={handleSubmit}
          />
        )}
      </main>
      <footer className="text-center p-4 text-sm text-gray-500">
        <p>&copy; 2024 English Exam App. All rights reserved.</p>
      </footer>
    </div>
  );
};

export default App;