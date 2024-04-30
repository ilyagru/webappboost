import { ReactNode } from 'react'

jest.mock('next-intl', () => ({
  ...jest.requireActual('next-intl'),
  useTranslations: (name: string) => {
    function tMock(str: string) {
      return str
    }
    tMock.rich = tMock

    return tMock
  },
  useMessages: () => {},
  useFormatter: () => {
    return {
      number: (num: number) => num
    }
  },
  NextIntlClientProvider: ({ children }: { children: ReactNode }) => children
}))

jest.mock('next-intl/server', () => ({
  ...jest.requireActual('next-intl/server'),
  unstable_setRequestLocale: jest.fn()
}))

jest.mock('next-intl/navigation', () => ({
  ...jest.requireActual('next-intl/navigation'),
  createSharedPathnamesNavigation: () => ({
    Link: ({ children }: { children: ReactNode }) => children,
    usePathname: jest.fn(),
    useRouter: jest.fn()
  })
}))
