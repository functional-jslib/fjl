import {TernaryPred} from "../types";
import {fromItems, ListOf, toItems} from "./utils/items";

export const

  /**
   * Partitions a list on a predicate;  Items that match predicate are in first list in tuple;  Items that
   * do not match the tuple are in second list in the returned tuple.
   *  Essentially `[filter(p, xs), filter(negateF3(p), xs)]`.
   *  Gives strings for strings, walked by code point.
   */
  partition = <TS extends string | any[]>(
    pred: TernaryPred<TS[number], number, TS>,
    list: TS
  ): [ListOf<TS>, ListOf<TS>] => {
    const items = typeof list === 'string' ? toItems(list) : list,
      listLen = items.length,
      front: TS[number][] = [],
      back: TS[number][] = [];
    for (let i = 0; i < listLen; i += 1) {
      const current = items[i];
      if (pred(current, i, list)) {
        front.push(current);
      } else {
        back.push(current);
      }
    }
    return [fromItems(list, front), fromItems(list, back)];
  },

  $partition = <T>(pred: TernaryPred<T, number, any>) =>
    <TS extends string | T[]>(list: TS): [ListOf<TS>, ListOf<TS>] => partition(pred, list);
