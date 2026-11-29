# Turborepo

Turborepo is a fast build tool for monorepos.

> Turborepo is a high-performance build system for JavaScript and TypeScript codebases.

-- _Turborepo landing page._

The **WEBAPPBOOST** template is essentially a monorepo containing a Next.js project and all other services as separate packages. This modular structure offers high flexibility and code separation and reusability. This way, it is possible, for example, to have a UI shared package with React components which will be reused by other apps in the repo, e.g landing page, dashboard, docs can all reuse the same theme and components.

The turborepo is a fast build system because it caches tasks for those packages that haven't changed.

[pnpm](https://pnpm.io) is used for managing workspaces.

To learn more about how things work with the tool. Refer to the [official Turborepo documentation](https://turbo.build/repo/docs).

## Structure

### Apps

The apps are standalone deployable packages (the end goal).

- `apps/webpro` - main [Next.js](https://nextjs.org/) client app. It is initialiased using `create-next-app`;
- `apps/cms` - [Sanity CMS](https://www.sanity.io/) studio app for creating content for the blog;
- `apps/infra` - [AWS CDK](https://aws.amazon.com/cdk/) app for managing and deploying infrastructure on AWS.

### Packages

The packages are used for configs and libraries.

- `packages/eslint-config-custom` - ESLint configurations;
- `packages/tsconfig-custom` - TypeScript configurations;
- `packages/lint-staged-custom` - lint-staged configurations;
- `packages/jest-config-custom` - Jest configurations;
- `packages/tailwind-config-custom` - TailwindCSS configurations;
- `packages/ui` - design system with common components;
- `packages/database` - Prisma schema and data access;
- `packages/emails` - sending emails and email subscription;
- `packages/payments` - Stripe integration;
- `packages/analytics` - analytics and tracking;
- `packages/ai` - AI integration;
- `packages/intl` - internationalisation locales.
