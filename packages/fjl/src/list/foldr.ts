import {NumberIndexable, Quaternary} from "../types";

export const

  /**
   * Right associative fold.  Reduces a "number indexable" (string|array|etc.) down by the given
   * operation.  Works on strings and arbitrary "number indexable" objects as well as arrays.
   *
   * @note `op` is called as `op(x, acc, i, xs)`, as with Haskell's `foldr` (`f x acc`), where the
   * native `[].reduceRight` calls `op(acc, x, i, xs)`.
   */
  foldr = <T = any, A = any>(op: Quaternary<T, A, number, NumberIndexable<T>, A>, agg: A, xs: NumberIndexable<T>): A => {
    const limit = xs.length;
    let result = agg;
    for (let ind = limit - 1; ind >= 0; ind--)
      result = op(xs[ind], result, ind, xs);
    return result;
  },

  /**
   * Curried version of `foldr`.
   */
  $foldr = <T = any, A = any>(op: Quaternary<T, A, number, NumberIndexable<T>, A>) =>
    (agg: A) =>
      (xs: NumberIndexable<T>): A =>
        foldr(op, agg, xs),

  /**
   * Alias of `foldr`.
   *
   * @note Takes `op(x, acc, i, xs)`, like `foldr`, and unlike the native `[].reduceRight`.
   */
  reduceRight = foldr,

  /**
   * Alias of `$foldr`.
   */
  $reduceRight = $foldr

;
