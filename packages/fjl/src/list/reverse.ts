import {ArrayTypeConstructor} from "../types";
import {ListOf, toItems} from "./utils/items";

export const

  /**
   * Returns a reversed copy of the passed in list.  Gives a string for strings, walked by code
   * point.
   */
  reverse = <TS extends string | any[]>(xs: TS): ListOf<TS> => {
    if (typeof xs === 'string') {
      return toItems(xs).reverse().join('') as ListOf<TS>;
    }

    const len = xs.length,
      out = new (xs.constructor as ArrayTypeConstructor)(len) as any[],
      lastIndex = len - 1;

    for (let i = len - 1; i >= 0; i -= 1) {
      out[lastIndex - i] = xs[i];
    }
    return out as ListOf<TS>;
  };
