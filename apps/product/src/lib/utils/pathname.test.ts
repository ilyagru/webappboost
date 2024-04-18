import { testIncludePathname } from '@product/lib/utils/pathname'

describe('pathname', () => {
  it('should test pathname within routes', () => {
    const locales = ['en', 'fr']
    const routes = ['/', '/privacy', '/blog']

    // Included
    expect(testIncludePathname('/', locales, routes)).toBeTruthy()
    expect(testIncludePathname('/en', locales, routes)).toBeTruthy()
    expect(testIncludePathname('/en/', locales, routes)).toBeTruthy()
    expect(testIncludePathname('/fr', locales, routes)).toBeTruthy()
    expect(testIncludePathname('/fr/', locales, routes)).toBeTruthy()
    expect(testIncludePathname('/privacy', locales, routes)).toBeTruthy()
    expect(testIncludePathname('/blog', locales, routes)).toBeTruthy()
    expect(testIncludePathname('/blog/', locales, routes)).toBeTruthy()
    expect(testIncludePathname('/blog/post-1', locales, routes)).toBeTruthy()
    expect(testIncludePathname('/blog/post2/', locales, routes)).toBeTruthy()
    expect(testIncludePathname('/fr/blog', locales, routes)).toBeTruthy()
    expect(testIncludePathname('/fr/blog/', locales, routes)).toBeTruthy()
    expect(testIncludePathname('/fr/blog/post-1', locales, routes)).toBeTruthy()
    expect(
      testIncludePathname('/fr/blog/3-post/', locales, routes)
    ).toBeTruthy()

    // Not included.
    expect(testIncludePathname('/fr/dashboard', locales, routes)).toBeFalsy()
    expect(testIncludePathname('/dashboard', locales, routes)).toBeFalsy()
    expect(testIncludePathname('/dashboard/', locales, routes)).toBeFalsy()
  })
})
