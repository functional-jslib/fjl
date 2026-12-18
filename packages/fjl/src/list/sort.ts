import {sortBy} from "./sortBy";
import {genericAscOrdering} from "./utils";
import {ListOf} from "./utils/items";

export const
  /**
   * The sort function implements a stable sorting algorithm.
   * It is a special case of sortBy, which allows the programmer
   * to supply their own comparison function.  Gives a string for strings.
   * ```shallowCompare(sort ([1,6,4,3,2,5]), [1,2,3,4,5,6]) // true```
   */
  sort = <TS extends string | any[]>(xs: TS): ListOf<TS> => sortBy(genericAscOrdering, xs);
