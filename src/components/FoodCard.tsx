import React from 'react';
import { Food } from '../Types';

interface FoodCardProps {
  food: Food;
  onChoose?: () => void;
}

const FoodCard: React.FC<FoodCardProps> = ({ food, onChoose }) => {
  const content = (
    <>
      <img src={food.image} alt={food.name} width="600" height="450" draggable={false} />
      <span className="food-caption">
        <span className="food-cuisine">{food.cuisine}</span>
        <span className="food-name">{food.name}</span>
      </span>
    </>
  );
  return onChoose ? (
    <button className="food-card" type="button" onClick={onChoose} aria-label={`Choose ${food.name}`}>
      {content}
    </button>
  ) : (
    <div className="food-card winner-card">{content}</div>
  );
};
export default FoodCard;
