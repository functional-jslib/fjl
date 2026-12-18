// @todo remove library methods as testing utilities here (namely 'reverse').

import {expectEqual, expectError, vowelsArray, vowelsLen, vowelsString} from "../helpers";
import {reverse} from "../../src/list/reverse";
import {foldr} from "../../src/list/foldr";

describe('#foldr', () => {
  it('should fold a `Foldable` (list, etc.) into some value', () => {
    const vowelsStringIndCount = vowelsLen - 1,
      getAppendage = ind => parseInt(ind, 10) !== vowelsStringIndCount ? '|' : '',
      expectedTransform = reverse(vowelsArray.map((x, ind) => x + getAppendage(ind))) as string[];
    expectEqual(
      foldr((item, agg, ind) => {
        agg += item + getAppendage(ind);
        return agg;
      }, '', vowelsString),
      expectedTransform.join('')
    );
    expectEqual(
      foldr((item: number, agg) => agg + item, 0, [1, 2, 3, 4, 5]),
      15
    );
    expectEqual(
      foldr((item: number, agg) => agg * item, 1, [1, 2, 3, 4, 5]),
      120
    );
    expectEqual(
      foldr((item, agg, ind) => {
        agg.push(item + getAppendage(ind));
        return agg;
      }, [], vowelsArray),
      expectedTransform
    );
  });
  it('should return the zero value when an empty list is passed in', () => {
    expectEqual(foldr((item, agg) => agg + item, 'a', ''), 'a');
    expectEqual(foldr((item, agg: string) => agg + item, '', ''), '');
  });
  it('should throw an error when `null` or `undefined` are passed in as the list', () => {
    expectError(() => foldr((item, agg) => agg + item, 'a', null));
    expectError(() => foldr((item, agg) => agg + item, 'a', undefined));
  });

  it('should call `op` as `op(x, acc, i, xs)`, as with Haskell\'s `foldr`', () => {
    const calls: unknown[][] = [];
    foldr((x: number, acc: string, i, xs) => {
      calls.push([x, acc, i, xs]);
      return acc + x;
    }, 'z', [1, 2]);
    expectEqual(calls, [[2, 'z', 1, [1, 2]], [1, 'z2', 0, [1, 2]]]);
    // 1 - (2 - (3 - 0))
    expectEqual(foldr((x: number, acc: number) => x - acc, 0, [1, 2, 3]), 2);
    // `foldr (:) []` rebuilds the list
    expectEqual(foldr((x: number, acc: number[]) => [x, ...acc], [], [1, 2, 3]), [1, 2, 3]);
  });
});
