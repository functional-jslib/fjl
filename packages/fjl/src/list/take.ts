import {fromItems, ItemOf, ItemsOf} from "./utils/items";

/**
 * Returns the first `n` items from an iterable (e.g., string, array, generator, etc.).
 *
 * Pulls exactly `n` items, and none when `n` is `0` or less, so `xs` isn't read
 * further than needed - as with Haskell's `take`.
 *
 * @note Gives a string for strings, walked by code point, and an array for any other iterable.
 */
export const take = <TS extends Iterable<any>>(n: number, xs: TS): ItemsOf<TS> => {
    const out = [] as ItemOf<TS>[];
    if (n > 0) {
      for (const x of xs) {
        out.push(x);
        if (--n <= 0) break;
      }
    }
    return fromItems(xs as any, out) as ItemsOf<TS>;
  },

  /**
   * Curried version of `take`.
   */
  $take = (n: number) => <TS extends Iterable<any>>(xs: TS): ItemsOf<TS> => take(n, xs);
