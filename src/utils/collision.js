export const checkCollision = (fish, food) => {
  if (!fish || !food) return false;

  const dx = fish.x - food.x;
  const dy = fish.y - food.y;
  const distance = Math.sqrt(dx * dx + dy * dy);

  return distance < 70;
};
