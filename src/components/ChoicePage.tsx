// ChoicePage.tsx
import React, { useEffect, useState } from 'react';
import { useFetchAnime } from '../hooks/useFetchAnime';
import { Anime, Choices, Genre } from '../Types'; // Ensure the path is correct

const ChoicePage: React.FC = () => {
  const [choices, setChoices] = useState<Choices | null>(null);
  const apiUrl = 'https://api.jikan.moe/v4/random/anime';

  const { data: anime1, loading: loading1, error: error1 } = useFetchAnime(apiUrl);
  const { data: anime2, loading: loading2, error: error2 } = useFetchAnime(apiUrl);

  useEffect(() => {
    if (anime1 && anime2) {
      setChoices({ anime1, anime2 });
    }
  }, [anime1, anime2]);

  const handleChoice = (chosenAnime: Anime) => {
    console.log('You chose:', chosenAnime);
    // You can implement logic to store the choice or navigate to another page here
  };

  if (loading1 || loading2) {
    return (
      <div className="choice-page bg-gradient-to-r from-blue-500 to-indigo-500 min-h-screen flex justify-center items-center text-white">
        <p className="text-2xl">Loading...</p>
      </div>
    );
  }

  if (error1 || error2) {
    return (
      <div className="choice-page bg-gradient-to-r from-blue-500 to-indigo-500 min-h-screen flex justify-center items-center text-white">
        <p className="text-2xl">Error loading data</p>
      </div>
    );
  }

  return (
    <div className="choice-page bg-gradient-to-r from-blue-500 to-indigo-500 min-h-screen flex flex-col justify-center items-center text-white">
      <h2 className="text-2xl font-bold mb-4">Choose One:</h2>
      <div className="flex gap-4 w-full justify-center">
        {choices && (
          <>
            <div
              className="flex flex-col justify-start items-start w-72 md:w-96 h-auto bg-white rounded-2xl gap-5 cursor-pointer transition-transform duration-300 hover:scale-105 hover:shadow-lg"
              onClick={() => handleChoice(choices.anime1)}
            >
              {choices.anime1.images && choices.anime1.images.jpg && (
                <img
                  src={choices.anime1.images.jpg.large_image_url}
                  alt={choices.anime1.title}
                  className="w-full h-48 object-cover rounded-t-2xl"
                />
              )}
              <div className="flex flex-col justify-items-start w-full h-1/2 p-4">
                <h3 className="text-lg font-bold text-gray-800">{choices.anime1.title}</h3>
                <p className="text-sm text-gray-600">
                  {choices.anime1.genres
                    ? choices.anime1.genres.map((genre: Genre) => genre.name).join(', ')
                    : 'Unknown Genre'}
                </p>
              </div>
            </div>

            <div
              className="flex flex-col justify-start items-start w-72 md:w-96 h-auto bg-white rounded-2xl gap-5 cursor-pointer transition-transform duration-300 hover:scale-105 hover:shadow-lg"
              onClick={() => handleChoice(choices.anime2)}
            >
              {choices.anime2.images && choices.anime2.images.jpg && (
                <img
                  src={choices.anime2.images.jpg.large_image_url}
                  alt={choices.anime2.title}
                  className="w-full h-48 object-cover rounded-t-2xl"
                />
              )}
              <div className="flex flex-col justify-items-start w-full h-1/2 p-4">
                <h3 className="text-lg font-bold text-gray-800">{choices.anime2.title}</h3>
                <p className="text-sm text-gray-600">
                  {choices.anime2.genres
                    ? choices.anime2.genres.map((genre: Genre) => genre.name).join(', ')
                    : 'Unknown Genre'}
                </p>
              </div>
            </div>
          </>
        )}
      </div>
    </div>
  );
};

export default ChoicePage;






