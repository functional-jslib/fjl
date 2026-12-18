/**
 * Returns bool indicating whether number is odd or not.
 */
export const isOdd = (x: number) => (x & 1) === 1;

/**
 * Alias of `isOdd`, under its Haskell name.
 */
export const odd = isOdd;
