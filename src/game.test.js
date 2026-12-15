import { createGame, chooseFood, TOTAL_ROUNDS } from './game';

const foods = Array.from({ length: 24 }, (_, id) => ({
  id, name: `Food ${id}`, cuisine: 'Test', image: `${id}.webp`,
}));

test('keeps the selected food and introduces unseen challengers for exactly 20 picks', () => {
  let game = createGame(foods, () => 0.5);
  const favorite = game.choices[0];
  const challengers = new Set([game.choices[1].id]);
  for (let round = 1; round <= TOTAL_ROUNDS; round++) {
    game = chooseFood(game, favorite.id);
    expect(game.rounds).toBe(round);
    expect(game.choices[0]).toBe(favorite);
    if (round < TOTAL_ROUNDS) {
      expect(game.winner).toBeNull();
      expect(challengers.has(game.choices[1].id)).toBe(false);
      challengers.add(game.choices[1].id);
    }
  }
  expect(game.winner).toBe(favorite);
  expect(challengers.size).toBe(20);
  expect(chooseFood(game, game.choices[1].id)).toBe(game);
});

test('allows either side to win and ignores stale or invalid selections', () => {
  const game = createGame(foods, () => 0.5);
  const next = chooseFood(game, game.choices[1].id);
  expect(next.choices[1]).toBe(game.choices[1]);
  expect(next.choices[0]).not.toBe(game.choices[0]);
  expect(chooseFood(next, game.choices[0].id)).toBe(next);
  expect(game.rounds).toBe(0);
});

test('rejects short or duplicate catalogues and starts a fresh game on replay', () => {
  expect(() => createGame(foods.slice(0, 20))).toThrow();
  expect(() => createGame([...foods, foods[0]])).toThrow();
  const first = createGame(foods);
  const replay = createGame(foods);
  expect(replay.rounds).toBe(0);
  expect(replay.winner).toBeNull();
  expect(replay.remaining).not.toBe(first.remaining);
  expect(foods.map(food => food.id)).toEqual(Array.from({ length: 24 }, (_, id) => id));
});
