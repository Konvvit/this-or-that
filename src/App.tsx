// App.tsx
import React, { useState } from 'react';
import StartPage from './components/StartPage';
import ChoicePage from './components/ChoicePage';
import './App.css'; // Ensure this path is correct



const App: React.FC = () => {
  const [isPlaying, setIsPlaying] = useState(false);
  const [fadeOut, setFadeOut] = useState(false);

  const handleStart = async () => {
    setFadeOut(true);  // Start fading out
    await new Promise((resolve) => setTimeout(resolve, 500)); // Simulate loading time
    setIsPlaying(true); // Set to playing after the fade-out
    setFadeOut(false); // Reset fade-out for future transitions
  };

  return (
    <div className="App min-h-screen flex flex-col bg-gradient-to-r from-blue-500 to-indigo-500">
      {fadeOut && <div className="fade-out" />}
      {!fadeOut && (isPlaying ? <ChoicePage /> : <StartPage onStart={handleStart} />)}
    </div>
  );
};

export default App;










