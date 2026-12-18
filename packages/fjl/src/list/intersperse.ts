import {toItems} from "./utils/items";

/**
 * A string `between` in a string gives a string.
 */
type Intersperse = {
  (between: string, xs: string): string;
  <T = any, B = T>(between: B, xs: T[]): (T | B)[];
};

export const

  /**
   * Takes an element and a list and `intersperses' that element between the
   *  elements of the list.  Gives a string for strings, walked by code point.
   */
  intersperse = (<T = any, B = T>(between: B, xs: string | T[]): string | (T | B)[] => {
    if (typeof xs === 'string') return toItems(xs).join(between as string);

    const limit = xs.length,
      out: (T | B)[] = [],
      lastInd = limit - 1;
    for (let i = 0; i < limit; i += 1) {
      if (i === lastInd) out.push(xs[i])
      else out.push(xs[i], between);
    }
    return out;
  }) as Intersperse,

  /**
   * Curried version of `intersperse`.
   */
  $intersperse = <B = any>(between: B) =>
    <TS extends string | any[]>(xs: TS): TS extends string ? string : (TS[number] | B)[] =>
      intersperse(between as any, xs as any) as any

;
