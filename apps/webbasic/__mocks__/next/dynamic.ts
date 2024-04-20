export default jest.mock('next/dynamic', () => ({
  __esModule: true,
  default: (...props: object[]) => {
    const dynamicModule = jest.requireActual('next/dynamic')
    const dynamicActualComp = dynamicModule.default
    const RequiredComponent = dynamicActualComp(props[0])

    if (RequiredComponent.preload) {
      RequiredComponent.preload()
    } else {
      RequiredComponent.render.preload()
    }

    return RequiredComponent
  }
}))
