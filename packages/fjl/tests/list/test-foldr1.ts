// @todo remove library methods as testing utilities here (namely 'reverse').
import {vowelsArray, vowelsString} from "../helpers";
import {Foldr1, foldr1} from "../../src/list/foldr1";

const {stringify} = JSON;

describe('#foldr1', () => {
  const id = x => x,
    times2 = x => x * 2,
    aggTimes2 = (x, agg, i, xs): number[] => {
      const result = i === xs.length - 1 ? agg.map(times2).concat(x.map(times2)) : agg.concat(x.map(times2));
      console.log(xs, result);
      return result
    },
    idAggArray = <T>(xs: T[], agg: T[]) => agg.concat(...xs),
    idAggPlus = (x, agg) => agg + x,
    nums1To5 = '12345'.split('').map(x => parseInt(x, 10));

  (<[Parameters<Foldr1>, ReturnType<Foldr1>][]>[
    [[id, []], undefined],
    [[id, ''], undefined],
    [[aggTimes2, nums1To5.map(n => [n])], nums1To5.map(n => n * 2).reverse()],
    [[id, vowelsString], vowelsString[0]],
    [[idAggArray, vowelsArray.map(x => [x])], vowelsArray.slice(0).reverse()],
    [[idAggPlus, vowelsString], vowelsArray.slice(0).reverse().join('')],
    [[idAggPlus, nums1To5], 15],
  ])
    .forEach(([args, expected]) => {
      it(`foldr1(${args[0].name}, ${stringify(args[1])}) === ` +
        `${stringify(expected)}`, function () {
        const result = foldr1(...args);
        expect(result).toEqual(expected);
      });
    });

  it('should call `op` as `op(x, acc, i, xs)`, as with Haskell\'s `foldr1`', () => {
    expect(foldr1((x: number, acc: number) => x - acc, [1, 2, 3, 4])).toEqual(-2);
  });
});
