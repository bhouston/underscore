// Is a given value a DOM element?
/**
 * @param {{ readonly nodeType: number } | null | undefined} obj
 * @returns {boolean}
 * @ensures result === (obj !== null && obj !== undefined && obj.nodeType === 1)
 */
export default function isElement(obj) {
  return !!(obj && obj.nodeType === 1);
}
