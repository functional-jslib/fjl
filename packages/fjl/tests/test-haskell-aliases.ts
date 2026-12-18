import * as fjl from '../src';

const {even, odd, unsnoc, deleteBy, deleteFirstsBy} = fjl;

describe('Haskell-named aliases', () => {
  (<[keyof typeof fjl, keyof typeof fjl][]>[
    ['even', 'isEven'],
    ['odd', 'isOdd'],
    ['unsnoc', 'unconsr'],
    ['deleteBy', 'removeBy'],
    ['$deleteBy', '$removeBy'],
    ['deleteFirstsBy', 'removeFirstsBy'],
    ['$deleteFirstsBy', '$removeFirstsBy']
  ])
    .forEach(([alias, original]) => {
      it(`\`${alias}\` is \`${original}\``, () => {
        expect(typeof fjl[alias]).toEqual('function');
        expect(fjl[alias]).toBe(fjl[original]);
      });
    });

  it('should behave as Haskell\'s documentation describes', () => {
    expect([even(4), odd(4), even(-3), odd(-3)]).toEqual([true, false, false, true]);
    expect(unsnoc([1, 2, 3])).toEqual([[1, 2], 3]);
    expect(unsnoc([])).toEqual(undefined);
    // `deleteBy (<=) 4 [1..10] == [1,2,3,5,6,7,8,9,10]`
    expect(deleteBy((a: number, b: number) => a <= b, 4, [1, 2, 3, 4, 5, 6, 7, 8, 9, 10]))
      .toEqual([1, 2, 3, 5, 6, 7, 8, 9, 10]);
    expect(deleteFirstsBy((a, b) => a === b, [1, 2, 2, 3], [2, 3])).toEqual([1, 2]);
  });
});
