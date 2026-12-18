import {head} from "./head";
import {sortBy} from "./sortBy";
import {genericAscOrdering} from "./utils";
import {toItems} from "./utils/items";

export const
    /**
     * Returns the smallest element in a non-empty structure of elements.
     *
     * @note Returns `undefined` for an empty list, where Haskell's raises an error.
     */
    minimum = <T>(list: T[]): T => head(sortBy(genericAscOrdering, toItems(list)));
