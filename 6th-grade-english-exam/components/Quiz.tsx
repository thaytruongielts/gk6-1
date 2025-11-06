
import React from 'react';
import { Question as QuestionType } from '../types';
import Question from './Question';

interface QuizProps {
  questions: QuestionType[];
  userAnswers: Record<string, string>;
  onAnswerChange: (questionId: string, answer: string) => void;
  onSubmit: () => void;
}

const Quiz: React.FC<QuizProps> = ({ questions, userAnswers, onAnswerChange, onSubmit }) => {
  const allQuestionsAnswered = questions.every(q => userAnswers[q.id] && userAnswers[q.id].trim() !== '');

  return (
    <div>
      {questions.map((question, index) => (
        <Question
          key={question.id}
          question={question}
          questionNumber={index + 1}
          userAnswer={userAnswers[question.id] || ''}
          onAnswerChange={(answer) => onAnswerChange(question.id, answer)}
          isSubmitted={false}
        />
      ))}
      <div className="sticky bottom-0 bg-white dark:bg-gray-900/80 backdrop-blur-sm py-4 mt-8 rounded-t-lg shadow-[0_-4px_10px_-5px_rgba(0,0,0,0.1)] dark:shadow-[0_-4px_10px_-5px_rgba(0,0,0,0.4)]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 md:px-8 flex justify-end">
          <button
            onClick={onSubmit}
            disabled={!allQuestionsAnswered}
            className={`w-full sm:w-auto px-8 py-3 font-semibold rounded-lg text-white transition-all duration-300 ${
              allQuestionsAnswered
                ? 'bg-primary-600 hover:bg-primary-700 shadow-lg'
                : 'bg-gray-400 dark:bg-gray-600 cursor-not-allowed'
            }`}
          >
            Submit Exam
          </button>
        </div>
      </div>
    </div>
  );
};

export default Quiz;
