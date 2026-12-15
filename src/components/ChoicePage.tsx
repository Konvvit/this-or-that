import React, { useEffect, useState } from 'react';
import Confetti from 'react-confetti';
import FoodCard from './FoodCard';
import { foods } from '../data/foods';
import { chooseFood, createGame, TOTAL_ROUNDS } from '../game';

const ChoicePage: React.FC = () => {
  const [game, setGame] = useState(() => createGame(foods));
  const [size, setSize] = useState({ width: window.innerWidth, height: window.innerHeight });

  useEffect(() => {
    const resize = () => setSize({ width: window.innerWidth, height: window.innerHeight });
    window.addEventListener('resize', resize);
    return () => window.removeEventListener('resize', resize);
  }, []);

  const reset = () => setGame(createGame(foods));

  return (
    <main className="game-shell">
      <header className="game-header">
        <a className="wordmark" href="./" aria-label="This or That home">THIS <span>/</span> THAT</a>
        <span className="edition">Food edition</span>
      </header>
      <section className="game-content" aria-labelledby="game-title">
        <div className="game-intro" aria-live="polite">
          <p className="eyebrow">{game.winner ? 'The final bite' : 'Follow your appetite'}</p>
          <h1 id="game-title">{game.winner ? 'Your winning dish.' : 'This or That?'}</h1>
          <p className="round-label">
            {game.winner ? '20 choices. One favorite.' : `Round ${game.rounds + 1} of ${TOTAL_ROUNDS}`}
          </p>
        </div>
        <progress className="round-progress" aria-label="Choices completed" value={game.rounds} max={TOTAL_ROUNDS} />
        {game.winner ? (
          <div className="winner-section">
            <FoodCard food={game.winner} />
            <button type="button" className="replay-button" onClick={reset}>Play again</button>
          </div>
        ) : (
          <div className="choice-grid">
            <FoodCard food={game.choices[0]} onChoose={() => setGame(current => chooseFood(current, game.choices[0].id))} />
            <span className="or-label" aria-hidden="true">or</span>
            <FoodCard food={game.choices[1]} onChoose={() => setGame(current => chooseFood(current, game.choices[1].id))} />
          </div>
        )}
        {!game.winner && <button type="button" className="restart-button" onClick={reset}>Start over</button>}
      </section>
      <footer className="game-footer"><span>Good food. Tough choices.</span><span>24 dishes on the menu</span></footer>
      {game.winner && !window.matchMedia('(prefers-reduced-motion: reduce)').matches && (
        <Confetti width={size.width} height={size.height} recycle={false} numberOfPieces={160}
          colors={['#28724e', '#e87968', '#f3c64f']} style={{ position: 'fixed', pointerEvents: 'none' }} />
      )}
    </main>
  );
};
export default ChoicePage;


















