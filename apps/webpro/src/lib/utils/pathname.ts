/**
 * Test with RegExp if the pathname is included in the routes,
 * taking into account the locales.
 */
export function testIncludePathname(
  pathName: string,
  locales: readonly string[],
  routes: readonly string[]
): boolean {
  return RegExp(
    `^(/(${locales.join('|')}))?(${routes.flatMap((r) => (r === '/' ? ['', '/'] : `${r}(?:/.+)?`)).join('|')})/?$`,
    'i'
  ).test(pathName)
}
