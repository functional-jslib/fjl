# Migrating `fjl` to 2.0

These notes cover changes since `2.0.0-alpha.5`, the last published version. The removed names were found by comparing that version's published exports with the 2.0 build.

If you're coming from 1.x, this list is a starting point, not a complete one, because 1.x wasn't compared.

## Check these first

These changes don't throw or fail to compile. Calls keep working but give different results.

| Method | 2.0 behaviour |
| --- | --- |
| `isSuffixOf`, `$isSuffixOf` | Takes the needle first, like `isPrefixOf`: `isSuffixOf('bc', 'abc')`. Calls in the old order usually just return `false`. |
| `concatMap`, `$concatMap` | Flattens by one level: `concatMap(x => [x, x], [1, 2])` gives `[1, 1, 2, 2]`. `fn` must return a list, and throws otherwise. |
| `isSubsequenceOf` | Respects order: `isSubsequenceOf('bad', 'abcdef')` is now `false`. |
| `breakOnList` | Returns `[prefix, remainder]`, and splits on the first item that satisfies the predicate. |
| `at`, `$at` | Take the list first, like Haskell's `xs !! i`: `at(xs, 0)`, and `$at(xs)(0)`. Calls in the old order throw. |
| `scanl`, `scanr` | Include the seed: `scanl(add, 0, [1, 2])` gives `[0, 1, 3]`, and `scanr(add, 0, [1, 2])` gives `[3, 2, 0]`. An empty list gives `[seed]`. |
| `scanl1`, `scanr1` | For `[1, 2, 3]` and `add`, these give `[1, 3, 6]` and `[6, 5, 3]`. |
| `all`, `and`, `not` | Return `true` for an empty list. `any` and `or` still return `false`. |
| `findIndices`, `elemIndices` | Return `[]`, not `undefined`, when nothing matches. |
| `isPrefixOf`, `isInfixOf`, `isSuffixOf` | Return `true` for an empty needle. |
| `inits` | `inits('')` gives `['']`, and `inits([])` gives `[[]]`. |
| `take` | Returns `[]` for a negative count. |
| `subsequences` | Keeps string items in order: `'ab'`, not `'ba'`. |
| `zipWithN` | Applies its operation when given a single list. |
| `elem`, `notElem`, `elemIndex`, `includes`, `indexOf`, `lastIndexOf`, and their `$` forms | Take the value first, like `elemIndices`: `includes(3, xs)`. Calls in the old order usually just return `false`, `-1` or `undefined`, or throw when the value isn't a list. |
| `foldr`, `foldr1`, `reduceRight`, `reduceUntilRight`, and their `$` forms | Call `op(x, acc, i, xs)`, as Haskell's `foldr` does, not `op(acc, x, i, xs)`. `foldl`, `reduce` and `reduceUntil` still call `op(acc, x, i, xs)`. `reduceRight` now differs from the native `[].reduceRight`. Only matters where swapping the arguments changes the result, so `add` isn't affected. |
| `repeat`, `cycle`, `iterate`, `replicateIter`, `unfoldrIter` | Yield items, not growing lists: `take(3, repeat(17))` gives `[17, 17, 17]`. |
| `cycle` | Throws on first pull for an empty list. Walks strings by code point. |
| `take` | Pulls exactly `n` items, not `n + 1`. `take(0, null)` gives `[]`. |
| `mapAccumR` | Returns its list in input order. It used to be reversed. |
| `groupBy` | Compares each item with its group's first item, not the previous item. |
| `nubBy` | Calls `pred(kept, item)`, not `pred(item, kept)`. Only matters for asymmetric predicates. |
| `splitAt` | A negative position gives `[[], xs]`, and no longer counts from the end. |
| `intercalate` | `intercalate(',', [])` gives `''`, not `[]`. |
| `lines` | A line break ends a line: `lines('one\n')` gives `['one']`, and `lines('')` gives `[]`. `\r\n` and `\n\r` count as one break. |
| `words` | Splits on runs of any whitespace, and ignores it at the start and end: `words(' foo  bar ')` gives `['foo', 'bar']`. |
| `unlines` | Ends every line with `\n`: `unlines(['a', 'b'])` gives `'a\nb\n'`. |
| `unionBy`, `$unionBy` | Take an equality predicate `eq(a, b)`, not `pred(accumulatedList, x)`. Duplicates in the second list are dropped. |
| `union` | `NaN` no longer equals itself, as with `===`. |
| `difference` | Removes one occurrence per item: `difference([1, 1, 2], [1])` gives `[1, 2]`. `complement` still removes every occurrence. |
| `nub`, `nubBy`, `union`, `unionBy`, `intersect`, `intersectBy`, `difference` | Give back a string for strings: `nub('hello')` gives `'helo'`. These used to give an array or throw. |
| `take`, `drop`, `takeWhile`, `dropWhile`, `intersperse`, `partition` | Give strings for strings, not arrays: `take(2, 'abc')` gives `'ab'`. Other iterables still give arrays. |
| `splitAt` | Splits strings by code point, not UTF-16 unit, so a surrogate pair stays whole. Use `slice` for UTF-16 positions. |

## Bugs fixed

These calls threw or returned something unusable before, so no migration should be needed:

- `of` on plain objects and class instances returned `undefined`.
- `copy` threw on plain objects, class instances, `Date`, `RegExp` and `BigInt`.
- `mapObj` always threw.
- `searchObj` returned the wrong node for dotted paths, and threw on a null in the path.
- `lookup` threw on a `null` or `undefined` object.
- `isPrimitive` returned `true` for functions.
- `isGeneratorFunction` always threw.
- `insert` misplaced items on one-item lists.
- `randChar` wrapped above `0xFFFF`.
- `$assignDeep` didn't forward its objects.
- `replicate` threw on a negative count, and now gives `[]`.
- `concat([])` returned `undefined`, and now gives `[]`.
- `remove`, `removeBy` and `removeFirstsBy` couldn't match a surrogate pair in a string.
- `filter`, `sort`, `sortBy`, `sortOn` and `reverse` threw on strings, and now give a string. `map` threw too, and now gives an array.
- `fjl-validator`'s `defaultValueObscurer` returned `"*,*,*,**,*,*,**,*,*,*"` for `'abc'`, and now gives `"***"`.

`copy` now returns `WeakMap` and `WeakSet` values as is, because their contents can't be enumerated. It used to return an empty copy.

## Removed methods

| Removed | Use instead |
| --- | --- |
| `findWhere`, `$findWhere` | `find`, `$find` |
| `findIndexWhere`, `$findIndexWhere` | `findIndex`, `$findIndex` |
| `findIndicesWhere`, `$findIndicesWhere` | `findIndices`, `$findIndices` |
| `findIndexWhereRight`, `$findIndexWhereRight` | `findLastIndex`, `$findLastIndex` |
| `genCycler`, `$cycle` | `cycle`, which is now a generator |
| `genRepeater`, `$repeat` | `repeat`, which is now a generator |
| `genIterator`, `$genIterator` | `iterate`, which is now a generator |
| `isInstanceOf` | `instanceOf` |
| `instanceOfOne` | `instanceOfSome` |
| `isEmptyList`, `isEmptyObject`, `isEmptyCollection` | `isEmpty` |
| `isMap`, `isSet`, `isWeakMap`, `isWeakSet` | `instanceOf(x, Map)`, and so on |
| `isLoosely`, `isLooselyOneOf`, `isStrictly`, `isStrictlyOneOf`, `isOneOf`, `$isType` | `isType`, `isOfType`, `instanceOfSome` |
| `platform` | `native` |
| `isFunctor`, `isUsableImmutablePrimitive` | No replacement |

## Removed types

| Removed | Use instead |
| --- | --- |
| `Constructable`, `TypeConstructor` | `ConstructableType` |
| `Slice`, `SliceConstructor` | `string \| T[]` |
| `PredForSlice` | `TernaryPred` |
| `Lengthable`, `ArrayType`, `Nameable`, `FoldOp`, `ReduceOp`, `MapOp`, `ForEachOp` | No replacement; use native types or the arity types such as `Ternary` |
| `Applicative`, `ApplicativeConstructor`, `Apply`, `ApplyConstructor`, `Bifunctor`, `BifunctorConstructor`, `Foldable`, `Functor`, `FunctorConstructor`, `FunctorMapOp`, `Monad`, `MonadConstructor` | No replacement |

## Stricter types

Many signatures that used `any` are now generic, including `foldl`, `foldr`, `map`, `find`, `head`, `append`, `includes` and `errorIfNotType`. Runtime behaviour doesn't change, but some calls can now fail to compile:

- Code that relied on an `any` result, such as `const s: string = find(x => x > 1, [1, 2])`.
- Mismatched arguments, such as `includes('a', [1, 2])`.
- A non-string `messageSuffix` on the `errorIfNotType*` methods.
- Explicit type arguments on `map`, `span`, `insert`, `intersperse`, `uncons`, `unconsr`, `take`, `drop`, `takeWhile`, `dropWhile`, `filter`, `sort`, `sortBy`, `sortOn`, `reverse` and `partition`, whose generic parameters changed.

## Added

Haskell names for existing methods: `even` (`isEven`), `odd` (`isOdd`), `unsnoc` (`unconsr`), `deleteBy` (`removeBy`), `deleteFirstsBy` (`removeFirstsBy`), plus `$deleteBy` and `$deleteFirstsBy`. The original names stay.

`charRange`, `findLastIndex`, `apply`, `numRange`, `replicateIter`, `unfoldrIter`, `zip4`, `instanceOfSome`, `isGeneratorFunction`, `isNullish`, `notNullish`, `normalizeStepOrThrow`, plus their `$` forms where they have one.

## Node

`engines.node` is now `>=22`.
