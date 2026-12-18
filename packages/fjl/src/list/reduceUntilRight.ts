import {NumberIndexable, Quaternary, TernaryPred} from "../types";

export const

  /**
   * Reduces a "number indexable" object (array, object, etc.), from the right, until predicate returns `true`.
   *
   * @note `op` is called as `op(x, acc, i, xs)`, like `foldr`.
   */
  reduceUntilRight = <T = any, A = any>(
    pred: TernaryPred<T, number, NumberIndexable<T>>,
    op: Quaternary<T, A, number, NumberIndexable<T>, A>,
    agg: A,
    xs: NumberIndexable<T>
  ): A => {
    const limit = xs.length;
    let result = agg;
    for (let ind = limit - 1; ind >= 0; ind--) {
      if (pred(xs[ind], ind, xs)) break;
      result = op(xs[ind], result, ind, xs);
    }
    return result;
  },

  /**
   * Curried version of `reduceUntilRight`.
   */
  $reduceUntilRight = <T = any>(pred: TernaryPred<T, number, NumberIndexable<T>>) =>
    <A = any>(op: Quaternary<T, A, number, NumberIndexable<T>, A>) =>
      (agg: A) =>
        (xs: NumberIndexable<T>): A =>
      reduceUntilRight(pred, op, agg, xs)
;
