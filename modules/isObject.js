// Is a given variable an object?
/**
 * @param {unknown} obj
 * @returns {boolean}
 * @ensures result === (typeof obj === "function" || (obj !== null && typeof obj === "object"))
 */
export default function isObject(obj) {
  var type = typeof obj;
  return type === 'function' || (type === 'object' && !!obj);
}
