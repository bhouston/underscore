// Keep the identity function around for default iteratees.
/**
 * @param {string} value
 * @returns {string}
 * @ensures result === value
 */
export default function identity(value) {
  return value;
}
