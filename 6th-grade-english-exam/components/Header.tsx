
import React from 'react';

const Header: React.FC = () => {
  return (
    <header className="bg-white dark:bg-gray-800 shadow-md">
      <div className="max-w-4xl mx-auto py-4 px-4 sm:px-6 md:px-8">
        <h1 className="text-2xl sm:text-3xl font-bold text-primary-600 dark:text-primary-400">
          6th Grade English Entrance Exam
        </h1>
        <p className="text-gray-600 dark:text-gray-400 mt-1">Test your knowledge and prepare for the test!</p>
      </div>
    </header>
  );
};

export default Header;
