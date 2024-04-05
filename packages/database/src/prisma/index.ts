// Prisma client init, recommended by the Prisma team.
// Learn more: https://www.prisma.io/docs/orm/more/help-and-troubleshooting/help-articles/nextjs-prisma-client-dev-practices#solution

import { PrismaClient } from '@prisma/client'

const prismaClientSingleton = () => new PrismaClient()

declare global {
  // eslint-disable-next-line vars-on-top, no-var
  var prismaGlobal: undefined | ReturnType<typeof prismaClientSingleton>
}

const prisma = globalThis.prismaGlobal ?? prismaClientSingleton()

export default prisma
export { UserRole } from '@prisma/client'

if (process.env.NODE_ENV !== 'production') {
  globalThis.prismaGlobal = prisma
}
