export const

  /**
   * Splits a list at a native index.  For internal callers that already have an index into the
   * list (from `findIndex`, `length`, etc.), which for strings counts UTF-16 units, where the
   * exported `splitAt` counts code points.  Not re-exported from `./index`.
   */
  splitAtIndex = <TS extends string | any[]>(ind: number, xs: TS): [TS, TS] =>
    [xs.slice(0, ind) as TS, xs.slice(ind) as TS]

;
