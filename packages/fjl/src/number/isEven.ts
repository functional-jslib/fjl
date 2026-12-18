/**
 * Returns bool indicating whether number is even or not.
 */
export const isEven = (x: number): boolean => !(x & 1);

/**
 * Alias of `isEven`, under its Haskell name.
 */
export const even = isEven;
