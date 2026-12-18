import {genericAscOrdering, OrderingFunc} from "./utils";
import {sliceCopy} from "./utils/sliceCopy";
import {fromItems, ListOf, toItems} from "./utils/items";

export const

  /**
   * The sortBy function is the non-overloaded (in haskell terms) version of sort.  Gives a
   * string for strings, walked by code point.
   */
  sortBy = <TS extends string | any[]>(orderingFn: OrderingFunc<TS[number]>, xs: TS): ListOf<TS> =>
    fromItems(xs, (typeof xs === 'string' ? toItems(xs) : sliceCopy(xs) as any[])
      .sort(orderingFn || genericAscOrdering)),

  $sortBy = <T>(orderingFn: OrderingFunc<T>) =>
    <TS extends string | T[]>(xs: TS): ListOf<TS> => sortBy(orderingFn, xs);
