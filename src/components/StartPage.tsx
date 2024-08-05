// StartPage.tsx
import React from 'react';

interface StartPageProps {
  onStart: () => void; // Define the type for the onStart function
}

const StartPage: React.FC<StartPageProps> = ({ onStart }) => {
  return (
    <div className="flex flex-col items-center justify-center h-screen bg-gradient-to-r from-blue-500 to-indigo-500 text-white">
      <h1 className="text-5xl md:text-6xl font-bold mb-4">Welcome to This or That!</h1>
      <h2 className="text-lg md:text-xl mb-8">Don't know what to watch?</h2>
      <p className="text-lg md:text-xl mb-8">Choose between two random anime and see which one you want to start watching!</p>
      <button
        onClick={onStart}
        className="bg-white text-blue-500 font-bold py-2 px-4 rounded-lg shadow-lg hover:shadow-xl transition duration-300"
      >
        Play
      </button>
    </div>
  );
};

export default StartPage;




