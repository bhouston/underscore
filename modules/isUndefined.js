// Is a given variable undefined?
/**
 * @param {unknown} obj
 * @returns {boolean}
 * @ensures result === (typeof obj === "undefined")
 */
export default function isUndefined(obj) {
  return obj === undefined;
}
