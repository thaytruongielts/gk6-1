import React from 'react';

interface ResultsProps {
  score: number;
  totalQuestions: number;
  onRestart: () => void;
}

const Results: React.FC<ResultsProps> = ({ score, totalQuestions, onRestart }) => {
  const correctCount = Math.round((score / 10) * totalQuestions);
  
  const getScoreColor = () => {
    if (score >= 8) return 'text-green-500';
    if (score >= 5) return 'text-yellow-500';
    return 'text-red-500';
  };

  return (
    <div className="bg-white dark:bg-gray-800 rounded-xl shadow-lg p-6 sm:p-8 text-center">
      <h2 className="text-3xl font-bold text-gray-800 dark:text-gray-100 mb-2">Exam Results</h2>
      <p className="text-gray-600 dark:text-gray-400 mb-6">Here's how you performed.</p>

      <div className="flex flex-col items-center mb-8">
        <div className={`relative w-48 h-48 flex items-center justify-center`}>
            <svg className="absolute w-full h-full" viewBox="0 0 100 100">
                <circle className="text-gray-200 dark:text-gray-700" strokeWidth="8" stroke="currentColor" fill="transparent" r="45" cx="50" cy="50" />
                <circle className={`${getScoreColor()}`} strokeWidth="8" strokeDasharray={2 * Math.PI * 45} strokeDashoffset={(2 * Math.PI * 45) * (1 - score / 10)} strokeLinecap="round" stroke="currentColor" fill="transparent" r="45" cx="50" cy="50" style={{ transform: 'rotate(-90deg)', transformOrigin: '50% 50%' }} />
            </svg>
            <div className="flex flex-col items-center">
                <span className={`text-5xl font-bold ${getScoreColor()}`}>{score.toFixed(1)}</span>
                <span className="text-gray-500">/ 10</span>
            </div>
        </div>
        <p className="text-xl mt-4 font-semibold">You answered {correctCount} out of {totalQuestions} questions correctly.</p>
      </div>

      <button
        onClick={onRestart}
        className="w-full sm:w-auto px-8 py-3 font-semibold rounded-lg text-white bg-primary-600 hover:bg-primary-700 shadow-lg transition-colors duration-300"
      >
        Try Again
      </button>
    </div>
  );
};

export default Results;