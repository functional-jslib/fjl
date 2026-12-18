import {TernaryPred} from "../types";
import {fromItems, ItemOf, ItemsOf} from "./utils/items";

export const

  /**
   * Returns items upto point where predicate doesn't hold: as a string for strings, walked
   * by code point, and as an array for any other iterable.
   */
  takeWhile = <TS extends Iterable<any>>(pred: TernaryPred<ItemOf<TS>, number, TS>, xs: TS): ItemsOf<TS> => {
    let i = 0;
    const out: ItemOf<TS>[] = [];
    for (const x of xs) {
      if (!pred(x, i, xs)) break;
      out.push(x);
      i += 1;
    }
    return fromItems(xs as any, out) as ItemsOf<TS>;
  },

  $takeWhile = <T>(pred: TernaryPred<T, number, any>) =>
    <TS extends Iterable<T>>(xs: TS): ItemsOf<TS> => takeWhile(pred, xs)

;
