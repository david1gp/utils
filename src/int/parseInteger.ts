/**
 *
 * @param a - number as a string
 * @return number | NaN
 */
export function parseInteger(a: string): number {
  return Number.parseInt(a, 10)
}
