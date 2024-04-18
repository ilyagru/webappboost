jest.mock('next-intl', () => ({
  ...jest.requireActual('next-intl'),
  useTranslations: (name: string) => {
    return (str: string) => `${name}.${str}`
  }
}))
