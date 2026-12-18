import {fromItems, ItemOf, ItemsOf} from "./utils/items";

export const

  /**
   * Drops `n` items from start of iterable and returns the non-dropped items: as a string for
   * strings, walked by code point, and as an array for any other iterable.
   */
  drop = <TS extends Iterable<any>>(n: number, xs: TS): ItemsOf<TS> => {
    const out = [] as ItemOf<TS>[];
    for (const x of xs) {
      if (n-- > 0) continue;
      out.push(x);
    }
    return fromItems(xs as any, out) as ItemsOf<TS>;
  },

  /**
   * Curried version of `drop`.
   *
   * @curried
   */
  $drop = (n: number) =>
    <TS extends Iterable<any>>(xs: TS): ItemsOf<TS> => drop(n, xs)

;
