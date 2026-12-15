import { Food } from '../Types';

// Names and photos from DummyJSON Recipes, bundled locally to avoid runtime APIs.
const catalogue: Array<[number, string, string]> = [
  [1, 'Margherita Pizza', 'Italian'],
  [2, 'Vegetarian Stir-Fry', 'Asian'],
  [3, 'Chocolate Chip Cookies', 'American'],
  [4, 'Chicken Alfredo Pasta', 'Italian'],
  [5, 'Mango Salsa Chicken', 'Mexican'],
  [6, 'Quinoa & Avocado Salad', 'Mediterranean'],
  [7, 'Tomato Basil Bruschetta', 'Italian'],
  [8, 'Beef & Broccoli Stir-Fry', 'Asian'],
  [9, 'Caprese Salad', 'Italian'],
  [10, 'Shrimp Scampi Pasta', 'Italian'],
  [11, 'Chicken Biryani', 'Pakistani'],
  [12, 'Chicken Karahi', 'Pakistani'],
  [13, 'Aloo Keema', 'Pakistani'],
  [14, 'Chapli Kebabs', 'Pakistani'],
  [15, 'Saag & Makki di Roti', 'Pakistani'],
  [16, 'Ramen', 'Japanese'],
  [17, 'Chickpea Tagine', 'Moroccan'],
  [18, 'Bibimbap', 'Korean'],
  [19, 'Moussaka', 'Greek'],
  [20, 'Butter Chicken', 'Pakistani'],
  [21, 'Green Curry', 'Thai'],
  [22, 'Mango Lassi', 'Indian'],
  [23, 'Tiramisu', 'Italian'],
  [24, 'Turkish Kebabs', 'Turkish'],
];

export const foods: Food[] = catalogue.map(([id, name, cuisine]) => ({
  id, name, cuisine, image: `${process.env.PUBLIC_URL}/foods/${id}.webp`,
}));
