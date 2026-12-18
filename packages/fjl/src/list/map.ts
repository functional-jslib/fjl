import {ArrayTypeConstructor, Ternary} from "../types";
import {toItems} from "./utils/items";

/**
 * Strings pass characters, and the string itself, to the callback.
 */
type Map = {
  <RetT = any>(fn: Ternary<string, number, string, RetT>, xs: string): RetT[];
  <T = any, RetT = any>(fn: Ternary<T, number, T[], RetT>, xs: T[]): RetT[];
};

export const

  /**
   * Maps a function over an "array type" container of values, or over a string's characters.
   *
   * @note Always gives an array for strings, on purpose (Haskell's can give a `String`), because
   * `fn` can return something that isn't a character.  Strings are walked by code point, so `i`
   * is the character's position, not its UTF-16 index.
   */
  map = (<T = any, RetT = any>(
    fn: Ternary<T, number, any, RetT>,
    xs: string | T[]
  ): RetT[] => {
    if (typeof xs === 'string') {
      return toItems(xs).map((x, i) => fn(x as T, i, xs));
    }
    const limit = xs.length,
      out = new (xs.constructor as ArrayTypeConstructor)(limit);
    for (let i = 0; i < limit; i += 1) {
      out[i] = fn(xs[i], i, xs);
    }
    return out as RetT[];
  }) as Map,

  /**
   * Curried version of `map` method.
   */
  $map = <T = any, RetT = any>(fn: Ternary<T, number, any, RetT>) =>
    (xs: string | T[]): RetT[] =>
      map(fn, xs as T[])
;
