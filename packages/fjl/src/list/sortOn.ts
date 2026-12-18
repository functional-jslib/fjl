import {map} from "./map";
import {sortBy} from "./sortBy";
import {genericAscOrdering} from "./utils";
import {Unary} from "../types";
import {fromItems, ListOf} from "./utils/items";

export const

  /**
   * Sort a list by comparing the results of a key function applied to each
   * element. sortOn f is equivalent to sortBy (comparing f), but has the
   * performance advantage of only evaluating f once for each element in the
   * input list. This is called the decorate-sort-undecorate paradigm, or
   * Schwartzian transform.
   *
   * Elements are arranged from lowest to highest, keeping duplicates
   * in the order they appeared in the input.  Gives a string for strings, walked by code point.
   *
   * Ex:
   * ```
   * shallowEquals(
   *  sortOn (head, [[2, "world"], [4, "!"], [1, "Hello"]]),
   *  [[1,"Hello"],[2,"world"],[4,"!"]]
   * ) // true
   * ```
   */
  sortOn = <TS extends string | any[], K = any>(valueFn: Unary<TS[number], K>, xs: TS): ListOf<TS> =>

    // Un-decorate
    fromItems(xs, map(decorated => decorated[1],

      // Decorate and sort
      sortBy(
        // Ordering
        ([a0], [b0]) => genericAscOrdering(a0, b0),

        // Decorate
        map((item: TS[number]) => [valueFn(item), item] as [K, TS[number]], xs as any[])
      )
    ));

export type SortOn = typeof sortOn;
export type SortOnParams = Parameters<SortOn>;

export const $sortOn = <T = any, K = any>(valueFn: Unary<T, K>) =>
  <TS extends string | T[]>(xs: TS): ListOf<TS> =>
    sortOn(valueFn, xs);
