import {
  foldl, foldl1, foldr, foldr1, reduce, reduceRight, reduceUntil, reduceUntilRight, scanl, scanl1, scanr, scanr1
} from "../../src";

/**
 * Pins the order in which the folds call their operation, to Haskell's:
 * `f acc x` from the left, and `f x acc` from the right.
 */
describe('fold parameter order', () => {
  const xs = ['a', 'b', 'c'],
    never = () => false,
    op = (a: string, b: string) => `(${a}${b})`;

  (<[string, unknown, unknown][]>[
    ['foldl', foldl(op, 'z', xs), '(((za)b)c)'],
    ['reduce', reduce(op, 'z', xs), '(((za)b)c)'],
    ['reduceUntil', reduceUntil(never, op, 'z', xs), '(((za)b)c)'],
    ['foldl1', foldl1(op, xs), '((ab)c)'],
    ['scanl', scanl(op, 'z', xs), ['z', '(za)', '((za)b)', '(((za)b)c)']],
    ['scanl1', scanl1(op, xs), ['a', '(ab)', '((ab)c)']],
    ['foldr', foldr(op, 'z', xs), '(a(b(cz)))'],
    ['reduceRight', reduceRight(op, 'z', xs), '(a(b(cz)))'],
    ['reduceUntilRight', reduceUntilRight(never, op, 'z', xs), '(a(b(cz)))'],
    ['foldr1', foldr1(op, xs), '(a(bc))'],
    ['scanr', scanr(op, 'z', xs), ['(a(b(cz)))', '(b(cz))', '(cz)', 'z']],
    ['scanr1', scanr1(op, xs), ['(a(bc))', '(bc)', 'c']]
  ])
    .forEach(([name, result, expected]) => {
      it(`\`${name}\` nests its operation as Haskell's does`, () => {
        expect(result).toEqual(expected);
      });
    });
});
