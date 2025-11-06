
import React from 'react';
import { Question as QuestionType, QuestionType as QType, MultipleChoiceQuestion, FillInTheBlankQuestion } from '../types';
import CheckIcon from './icons/CheckIcon';
import XIcon from './icons/XIcon';

interface QuestionProps {
  question: QuestionType;
  questionNumber: number;
  userAnswer: string;
  onAnswerChange: (answer: string) => void;
  isSubmitted: boolean;
}

const Question: React.FC<QuestionProps> = ({ question, questionNumber, userAnswer, onAnswerChange, isSubmitted }) => {
  const isCorrect = () => {
    if (!isSubmitted) return false;
    const userAnswerCleaned = userAnswer.trim().toLowerCase();
    const correctAnswer = Array.isArray(question.correctAnswer)
      ? question.correctAnswer.map(ans => ans.toLowerCase())
      : [question.correctAnswer.toLowerCase()];
    return correctAnswer.includes(userAnswerCleaned);
  };
  
  const correct = isCorrect();

  const getOptionClasses = (option: string) => {
    if (!isSubmitted) {
      return `border-gray-300 dark:border-gray-600 dark:hover:bg-gray-700 hover:bg-gray-100 ${
        userAnswer === option ? 'ring-2 ring-primary-500 border-primary-500 bg-primary-50 dark:bg-primary-900/50' : ''
      }`;
    }
    const isThisOptionCorrect = option === question.correctAnswer;
    const isThisOptionSelected = userAnswer === option;

    if (isThisOptionCorrect) {
      return 'border-green-500 bg-green-100 dark:bg-green-900/50 text-green-800 dark:text-green-200';
    }
    if (isThisOptionSelected && !isThisOptionCorrect) {
      return 'border-red-500 bg-red-100 dark:bg-red-900/50 text-red-800 dark:text-red-200';
    }
    return 'border-gray-300 dark:border-gray-600';
  };

  const renderMultipleChoice = (q: MultipleChoiceQuestion) => (
    <div className="space-y-3">
      {q.options.map((option) => (
        <label
          key={option}
          className={`flex items-center p-4 rounded-lg border cursor-pointer transition-all duration-200 ${getOptionClasses(option)}`}
        >
          <input
            type="radio"
            name={q.id}
            value={option}
            checked={userAnswer === option}
            onChange={(e) => onAnswerChange(e.target.value)}
            disabled={isSubmitted}
            className="hidden"
          />
          <span className="flex-grow">{option}</span>
          {isSubmitted && option === q.correctAnswer && <CheckIcon className="w-6 h-6 text-green-600" />}
          {isSubmitted && userAnswer === option && option !== q.correctAnswer && <XIcon className="w-6 h-6 text-red-600" />}
        </label>
      ))}
    </div>
  );

  const renderFillInTheBlank = (q: FillInTheBlankQuestion) => (
    <div>
      <input
        type="text"
        value={userAnswer}
        onChange={(e) => onAnswerChange(e.target.value)}
        disabled={isSubmitted}
        placeholder="Type your answer here..."
        className={`w-full p-3 border rounded-lg transition-colors duration-200 bg-transparent focus:ring-2 focus:ring-primary-500 focus:border-primary-500 dark:bg-gray-700 ${
          isSubmitted ? (correct ? 'border-green-500' : 'border-red-500') : 'border-gray-300 dark:border-gray-600'
        }`}
      />
      {isSubmitted && !correct && (
        <p className="mt-2 text-sm text-green-600 dark:text-green-400">
          Correct answer: <strong>{Array.isArray(q.correctAnswer) ? q.correctAnswer.join(' / ') : q.correctAnswer}</strong>
        </p>
      )}
    </div>
  );

  return (
    <div className={`bg-white dark:bg-gray-800 rounded-xl shadow-md p-6 mb-6 transition-all duration-300 ${isSubmitted ? 'shadow-lg' : ''}`}>
      <div className="flex items-start gap-4">
        <span className="flex-shrink-0 flex items-center justify-center w-8 h-8 text-sm font-bold rounded-full bg-primary-100 dark:bg-primary-900 text-primary-700 dark:text-primary-300">
          {questionNumber}
        </span>
        <div className="flex-grow">
          {question.prompt && <p className="text-gray-600 dark:text-gray-400 mb-2 whitespace-pre-wrap">{question.prompt}</p>}
          {question.question && <p className="text-lg font-medium text-gray-900 dark:text-gray-100 mb-4">{question.question}</p>}
          {question.type === QType.MULTIPLE_CHOICE ? renderMultipleChoice(question as MultipleChoiceQuestion) : renderFillInTheBlank(question as FillInTheBlankQuestion)}
        </div>
        {isSubmitted && (
            <div className="flex-shrink-0">
                {correct ? <CheckIcon className="w-8 h-8 text-green-500" /> : <XIcon className="w-8 h-8 text-red-500" />}
            </div>
        )}
      </div>
    </div>
  );
};

export default Question;
