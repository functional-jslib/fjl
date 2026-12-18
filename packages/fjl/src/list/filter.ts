import {TernaryPred} from "../types";
import {ListOf, toItems} from "./utils/items";

export const

  /**
   * Returns the items of a list that satisfy the given predicate, like `[].filter`.
   *
   * @note Gives a string for strings, walked by code point, so `i` is the item's position, not
   * its UTF-16 index.
   */
  filter = <TS extends string | any[]>(pred: TernaryPred<TS[number], number, TS>, xs: TS): ListOf<TS> => {
    if (typeof xs === 'string') {
      return toItems(xs).filter((x, i) => pred(x, i, xs)).join('') as ListOf<TS>;
    }

    const limit = xs.length,
      out = xs.slice(0, 0) as any[];

    for (let i = 0; i < limit; i += 1) {
      const x = xs[i];
      if (pred(x, i, xs)) out.push(x);
    }

    return out as ListOf<TS>;
  },

  /**
   * Curried version of `filter`.
   */
  $filter = <T>(pred: TernaryPred<T, number, any>) =>
    <TS extends string | T[]>(xs: TS): ListOf<TS> => filter(pred, xs)

;
