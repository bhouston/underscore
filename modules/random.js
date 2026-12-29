// Return a random integer between `min` and `max` (inclusive).
/**
 * @param {int} min
 * @param {int} max
 * @returns {float64}
 * @requires min === 0 && max === 1
 * @ensures min <= result && result <= max
 */
export default function random(min, max) {
  if (max == null) {
    max = min;
    min = 0;
  }
  return min + Math.floor(Math.random() * (max - min + 1));
}
