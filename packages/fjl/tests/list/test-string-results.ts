/**
 * String inputs give strings (#154), walked by code point, so surrogate pairs stay whole.
 */
import {
  $drop, $dropWhile, $filter, $intersperse, $map, $partition, $sortBy, $sortOn,
  $take, $takeWhile, breakOnList, drop, dropWhile, filter, insert, insertBy, intercalate,
  intersperse, map, maximum, minimum, partition, repeat, reverse, sort, sortBy, sortOn, span,
  splitAt, stripPrefix, take, takeWhile
} from '../../src';

type Case = [string, unknown, unknown];

const run = (cases: Case[]) => cases.forEach(([name, actual, expected]) => {
    it(`${name} === ${JSON.stringify(expected)}`, () => {
      expect(actual).toStrictEqual(expected);
    });
  }),
  desc = (a: string, b: string): number => a < b ? 1 : a > b ? -1 : 0,
  isA = (x: string): boolean => x === 'a',
  isGrin = (x: string): boolean => x === '😀',
  always = (): boolean => true,
  never = (): boolean => false,
  id = (x: string): string => x;

describe('string results - nothing changes', () => run([
  ['take(99, "abc")', take(99, 'abc'), 'abc'],
  ['drop(0, "abc")', drop(0, 'abc'), 'abc'],
  ['takeWhile(always, "abc")', takeWhile(always, 'abc'), 'abc'],
  ['dropWhile(never, "abc")', dropWhile(never, 'abc'), 'abc'],
  ['intersperse(",", "a")', intersperse(',', 'a'), 'a'],
  ['filter(always, "abc")', filter(always, 'abc'), 'abc'],
  ['sort("abc")', sort('abc'), 'abc'],
  ['sortBy(desc, "cba")', sortBy(desc, 'cba'), 'cba'],
  ['sortOn(id, "abc")', sortOn(id, 'abc'), 'abc'],
  ['reverse("aba")', reverse('aba'), 'aba'],
  ['partition(always, "abc")', partition(always, 'abc'), ['abc', '']],
]));

describe('string results - changes', () => run([
  ['take(2, "abc")', take(2, 'abc'), 'ab'],
  ['drop(1, "abc")', drop(1, 'abc'), 'bc'],
  ['takeWhile(isA, "aab")', takeWhile(isA, 'aab'), 'aa'],
  ['dropWhile(isA, "aaba")', dropWhile(isA, 'aaba'), 'ba'],
  ['intersperse(",", "abc")', intersperse(',', 'abc'), 'a,b,c'],
  ['filter(isA, "abca")', filter(isA, 'abca'), 'aa'],
  ['sort("cab")', sort('cab'), 'abc'],
  ['sortBy(desc, "cab")', sortBy(desc, 'cab'), 'cba'],
  ['sortOn(codePoint, "cab")', sortOn(x => x.codePointAt(0), 'cab'), 'abc'],
  ['reverse("abc")', reverse('abc'), 'cba'],
  ['partition(isA, "abca")', partition(isA, 'abca'), ['aa', 'bc']],
]));

describe('string results - empty strings', () => run([
  ['take(1, "")', take(1, ''), ''],
  ['take(0, "abc")', take(0, 'abc'), ''],
  ['drop(1, "")', drop(1, ''), ''],
  ['takeWhile(always, "")', takeWhile(always, ''), ''],
  ['dropWhile(always, "")', dropWhile(always, ''), ''],
  ['intersperse(",", "")', intersperse(',', ''), ''],
  ['filter(always, "")', filter(always, ''), ''],
  ['sort("")', sort(''), ''],
  ['sortBy(desc, "")', sortBy(desc, ''), ''],
  ['sortOn(id, "")', sortOn(id, ''), ''],
  ['reverse("")', reverse(''), ''],
  ['partition(always, "")', partition(always, ''), ['', '']],
  ['map(id, "")', map(id, ''), []],
]));

describe('string results - surrogate pairs', () => run([
  ['take(1, "😀b")', take(1, '😀b'), '😀'],
  ['drop(1, "😀b")', drop(1, '😀b'), 'b'],
  ['takeWhile(isGrin, "😀b")', takeWhile(isGrin, '😀b'), '😀'],
  ['dropWhile(isGrin, "😀b")', dropWhile(isGrin, '😀b'), 'b'],
  ['intersperse(",", "😀b")', intersperse(',', '😀b'), '😀,b'],
  ['filter(isGrin, "a😀b")', filter(isGrin, 'a😀b'), '😀'],
  ['sort("😀b")', sort('😀b'), 'b😀'],
  ['sortBy(desc, "b😀")', sortBy(desc, 'b😀'), '😀b'],
  ['sortOn(id, "😀b")', sortOn(id, '😀b'), 'b😀'],
  ['reverse("a😀b")', reverse('a😀b'), 'b😀a'],
  ['partition(isGrin, "a😀b")', partition(isGrin, 'a😀b'), ['😀', 'ab']],
  ['map(id, "a😀")', map(id, 'a😀'), ['a', '😀']],
]));

describe('string results - curried forms', () => run([
  ['$take', $take(2)('abc'), 'ab'],
  ['$drop', $drop(1)('abc'), 'bc'],
  ['$takeWhile', $takeWhile(isA)('aab'), 'aa'],
  ['$dropWhile', $dropWhile(isA)('aab'), 'b'],
  ['$intersperse', $intersperse(',')('ab'), 'a,b'],
  ['$filter', $filter(isA)('abca'), 'aa'],
  ['$sortBy', $sortBy(desc)('cab'), 'cba'],
  ['$sortOn', $sortOn(id)('cab'), 'abc'],
  ['$partition', $partition(isA)('abca'), ['aa', 'bc']],
  ['$map', $map(id)('ab'), ['a', 'b']],
]));

describe('string results - related behaviour', () => {
  it('`map` always gives an array for strings', () => {
    expect(map(x => x.charCodeAt(0), 'abc')).toStrictEqual([97, 98, 99]);
  });

  it('callbacks receive item positions, and the original string', () => {
    const seen: unknown[][] = [],
      note = (...args: unknown[]): boolean => { seen.push(args); return true; };
    filter(note, '😀b');
    map(note, '😀b');
    partition(note, '😀b');
    expect(seen).toStrictEqual(Array(3).fill([['😀', 0, '😀b'], ['b', 1, '😀b']]).flat());
  });

  it('other iterables still give arrays, and infinite ones still finish', () => {
    expect(take(3, repeat('a'))).toStrictEqual(['a', 'a', 'a']);
    expect(takeWhile((_, i) => i < 2, repeat('a'))).toStrictEqual(['a', 'a']);
    expect(drop(1, new Set(['a', 'b']))).toStrictEqual(['b']);
    expect(dropWhile(isA, new Set(['a', 'b']))).toStrictEqual(['b']);
  });

  it('`splitAt(n, xs)` equals `[take(n, xs), drop(n, xs)]`', () => {
    ['', 'abc', 'a😀b', '😀😀'].forEach(xs => [-1, 0, 1, 2, 3, 9].forEach(n => {
      expect(splitAt(n, xs)).toStrictEqual([take(n, xs), drop(n, xs)]);
    }));
  });

  it('methods that split at a native index still split strings with surrogate pairs correctly', () => {
    expect(span(x => x !== 'b', '😀ab')).toStrictEqual(['😀a', 'b']);
    expect(breakOnList((x: string) => x === 'b', '😀ab')).toStrictEqual(['😀a', 'b']);
    expect(stripPrefix('😀', '😀ab')).toStrictEqual('ab');
    expect(insertBy((a: string, b: string) => b === 'c' ? -1 : 1, 'b', '😀c')).toStrictEqual('😀bc');
    expect(insert('b', ['a', 'c'])).toStrictEqual(['a', 'b', 'c']);
  });

  it('`maximum`, `minimum`, and `intercalate` keep surrogate pairs whole', () => {
    expect(maximum('a😀' as unknown as string[])).toStrictEqual('😀');
    expect(minimum('😀' as unknown as string[])).toStrictEqual('😀');
    expect(intercalate(', ', ['😀', 'b'])).toStrictEqual('😀, b');
  });
});
