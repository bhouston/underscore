// Is a given value equal to null?
/**
 * @param {unknown} obj
 * @returns {boolean}
 * @ensures result === (obj === null)
 */
export default function isNull(obj) {
  return obj === null;
}
