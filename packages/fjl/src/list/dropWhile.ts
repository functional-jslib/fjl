import {TernaryPred} from "../types";
import {fromItems, ItemOf, ItemsOf} from "./utils/items";

export const

  /**
   * Drops elements, from start of iterable, fulfilling predicate, and returns
   * the remaining items: as a string for strings, walked by code point, and as an array for any
   * other iterable.
   */
  dropWhile = <TS extends Iterable<any>>(p: TernaryPred<ItemOf<TS>, number, TS>, xs: TS): ItemsOf<TS> => {
    let index = -1,
      thresholdReached = false;

    const out: ItemOf<TS>[] = [];

    for (const x of xs) {
      index++;
      const dropCurrent = p(x, index, xs);
      if (!thresholdReached && dropCurrent) continue;
      else if (!thresholdReached && !dropCurrent) thresholdReached = true;
      out.push(x);
    }

    return fromItems(xs as any, out) as ItemsOf<TS>;
  },

  /**
   * Curried version of `dropWhile`.
   */
  $dropWhile = <T>(p: TernaryPred<T, number, any>) =>
    <TS extends Iterable<T>>(xs: TS): ItemsOf<TS> => dropWhile(p, xs)

;
