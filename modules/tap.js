// Invokes `interceptor` with the `obj` and then returns `obj`.
// The primary purpose of this method is to "tap into" a method chain, in
// order to perform operations on intermediate results within the chain.
/**
 * @param {int} obj
 * @param {(n: int) => int} interceptor
 * @returns {int}
 * @ensures result === obj
 * @pure interceptor
 */
export default function tap(obj, interceptor) {
  interceptor(obj);
  return obj;
}
