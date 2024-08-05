import React, { useEffect, useState } from 'react';
import { Anime, Choices } from '../Types';
import AnimeCard from './AnimeCard';
import Confetti from 'react-confetti';

const ChoicePage: React.FC = () => {
  const [choices, setChoices] = useState<Choices | null>(null);
  const [rounds, setRounds] = useState(0);
  const [winner, setWinner] = useState<Anime | null>(null); // State to track the winner
  const [showConfetti, setShowConfetti] = useState(false); // State for confetti

  const apiUrl = 'https://api.jikan.moe/v4/random/anime';

  // Fetch anime data for two cards
  const fetchValidAnime = async (): Promise<Anime | null> => {
    let attempts = 0;
    while (attempts < 5) { // Limit to 5 attempts to avoid infinite loops
      const response = await fetch(apiUrl);
      const animeData = await response.json();
      const anime = animeData.data;

      // Check for "Hentai" in genres
      const isHentai = anime.genres.some((genre: { name: string }) => genre.name.toLowerCase() === 'hentai');

      if (!isHentai) {
        return anime; // Return valid anime if it's not hentai
      }
      attempts++;
    }
    return null; // Return null if no valid anime found after retries
  };

  const loadChoices = async () => {
    const anime1 = await fetchValidAnime();
    const anime2 = await fetchValidAnime();

    if (anime1 && anime2) {
      setChoices({ anime1, anime2 });
    }
  };

  // Load choices on initial render
  useEffect(() => {
    loadChoices();
  }, []);

  // Handle choice of anime
  const handleChoice = (animeIndex: number) => {
    if (rounds >= 20) {
      console.log('Limit of 20 rounds reached');
      return; // Don't do anything if rounds limit is reached
    }

    // Check if it's the last round
    if (rounds === 19) {
      // Set the winner based on the choice made
      const chosenAnime = animeIndex === 1 ? choices!.anime1 : choices!.anime2;
      setWinner(chosenAnime);
      setShowConfetti(true); // Show confetti for the last choice
    }

    // Fetch new data only for the non-clicked anime
    if (animeIndex === 1) {
      fetchValidAnime().then((newAnime) => {
        if (newAnime) {
          setChoices((prevChoices) => ({ ...prevChoices!, anime2: newAnime }));
        }
      });
    } else {
      fetchValidAnime().then((newAnime) => {
        if (newAnime) {
          setChoices((prevChoices) => ({ ...prevChoices!, anime1: newAnime }));
        }
      });
    }

    // Update the round count
    setRounds(prevRounds => prevRounds + 1);
  };

  // Display loading state if initial fetch is still ongoing
  if (!choices) {
    return (
      <div className="choice-page bg-gradient-to-r from-blue-500 to-indigo-500 min-h-screen flex justify-center items-center text-white">
        <p className="text-2xl">Loading...</p>
      </div>
    );
  }

  return (
    <div className="choice-page bg-gradient-to-r from-blue-500 to-indigo-500 min-h-screen flex flex-col justify-center items-center text-white">
      {showConfetti && winner && (
        <Confetti /> // Display confetti only when there's a winner
      )}
      {winner ? (
        // Display the winner with animation when rounds are finished
        <div className="winner-animation">
          <h2 className="text-4xl font-bold mb-6">The Winner is:</h2>
          <AnimeCard anime={winner} onClick={() => {}} />
        </div>
      ) : (
        <div className="flex justify-center items-center gap-8 mb-4">
          <>
            <AnimeCard anime={choices.anime1} onClick={() => handleChoice(1)} />
            <h2 className="text-4xl font-bold mx-4">OR</h2>
            <AnimeCard anime={choices.anime2} onClick={() => handleChoice(2)} />
          </>
        </div>
      )}
    </div>
  );
};

export default ChoicePage;


















