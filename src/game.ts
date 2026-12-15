import { Food } from './Types';

export const TOTAL_ROUNDS = 20;

export interface Game {
  choices: [Food, Food];
  remaining: Food[];
  rounds: number;
  winner: Food | null;
}

export function createGame(foods: Food[], random = Math.random): Game {
  if (foods.length < TOTAL_ROUNDS + 1 || new Set(foods.map(food => food.id)).size !== foods.length) {
    throw new Error('The game needs at least 21 distinct foods.');
  }
  const deck = [...foods];
  for (let index = deck.length - 1; index > 0; index--) {
    const next = Math.floor(random() * (index + 1));
    [deck[index], deck[next]] = [deck[next], deck[index]];
  }
  return { choices: [deck[0], deck[1]], remaining: deck.slice(2), rounds: 0, winner: null };
}

export function chooseFood(game: Game, id: number): Game {
  if (game.winner || !game.choices.some(food => food.id === id)) return game;
  const chosen = game.choices.find(food => food.id === id)!;
  const rounds = game.rounds + 1;
  if (rounds === TOTAL_ROUNDS) return { ...game, rounds, winner: chosen };
  const challenger = game.remaining[0];
  return {
    choices: game.choices.map(food => food.id === id ? food : challenger) as [Food, Food],
    remaining: game.remaining.slice(1),
    rounds, winner: null,
  };
}
