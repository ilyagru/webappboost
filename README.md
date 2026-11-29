# WEBAPPBOOST

A minimalistic yet powerful Next.js template with the latest tech preconfigured for SaaS projects: auth, payments, emails, blog, AI, analytics and internationalisation in one [Turborepo](https://turbo.build/repo) monorepo.

[Live demo](https://webappboost-pro.vercel.app) · [Documentation](./docs/introduction.md) · [Report a bug](https://github.com/ilyagru/webappboost/issues/new/choose)

![Webappboost screenshots](./docs/images/webappboost-screenshots.png)

**If you have troubles, please open an issue. If you like the template, don't forget to leave a star.**

## Features

- [Next.js](./docs/features/nextjs.md) 14 with App Router, Layouts, Metadata and Server Actions
- [Authentication](./docs/features/auth.md) with Auth.js: credentials, Google sign-in, email verification, password reset, two-factor codes and roles
- [Database](./docs/features/database.md) with Prisma and MongoDB
- [Payments](./docs/features/payments.md) with Stripe subscriptions and the billing portal
- [Emails](./docs/features/emails.md) with SendGrid and React Email templates
- [Blog & CMS](./docs/features/blog-and-cms.md) with Sanity
- [AI](./docs/features/ai.md) playground with OpenAI
- [Analytics](./docs/features/analytics.md) with Google Tag Manager and Vercel Analytics
- [Internationalisation](./docs/features/internationalisation.md) with next-intl
- [UI](./docs/features/ui.md) built on Radix UI, shadcn/ui and TailwindCSS, with dark mode
- [SEO](./docs/features/seo.md) and PWA: sitemap, robots, RSS and manifest
- [Infrastructure](./docs/features/infra.md) as code with AWS CDK (optional)

## Quick start

You need [Node.js](https://nodejs.org/en) 20 or newer and [pnpm](https://pnpm.io/).

```bash
git clone https://github.com/ilyagru/webappboost.git
cd webappboost
pnpm install
cp .env.example .env
pnpm dev
```

Open [http://localhost:3000](http://localhost:3000) to see the result.

Most integrations need their own keys in `.env`. The [Getting Started](./docs/getting-started.md) guide and the [Features](./docs/features.md) pages explain how to obtain each one.

## What's inside?

### Apps

- `apps/webpro`: main [Next.js](https://nextjs.org/) client app.
- `apps/cms`: [Sanity CMS](https://www.sanity.io/) Studio app for creating content for the blog.
- `apps/infra`: [AWS CDK](https://aws.amazon.com/cdk/) app for managing and deploying infrastructure on AWS.

### Packages

- `packages/ui`: design system with common components
- `packages/database`: Prisma schema and data access
- `packages/emails`: sending emails and email subscription
- `packages/payments`: Stripe integration
- `packages/analytics`: analytics and tracking
- `packages/ai`: AI integration
- `packages/intl`: internationalisation locales
- `packages/eslint-config-custom`: ESLint configurations
- `packages/tsconfig-custom`: TypeScript configurations
- `packages/lint-staged-custom`: lint-staged configurations
- `packages/jest-config-custom`: Jest configurations
- `packages/tailwind-config-custom`: TailwindCSS configurations

Each app and package is 100% [TypeScript](https://www.typescriptlang.org/).

### Dev tools

- [TypeScript](https://www.typescriptlang.org/) - static type checking
- [ESLint](https://eslint.org/) - code linting, including Airbnb config rules
- [Prettier](https://prettier.io) - code formatting
- [Husky](https://typicode.github.io/husky/) and Git hooks - code checks before commiting
- [lint-staged](https://github.com/okonet/lint-staged) - code checks on staged files
- [manypkg](https://github.com/Thinkmill/manypkg) - dependencies checks
- [commitlint](https://commitlint.js.org) - consistent commit messages
- [secretlint](https://github.com/secretlint/secretlint) - preventing committing env secrets
- [Jest](https://jestjs.io) - unit testing
- [@next/bundle-analyzer](https://github.com/vercel/next.js/tree/canary/packages/next-bundle-analyzer) - web app build analysis
- [cdk-nag](https://github.com/cdklabs/cdk-nag) - rules and best practices checks for CDK apps

## Scripts

| Command          | What it does                           |
| ---------------- | -------------------------------------- |
| `pnpm dev`       | Start all apps in development mode     |
| `pnpm build`     | Build all apps                         |
| `pnpm typecheck` | Type-check every workspace             |
| `pnpm lint`      | Lint every workspace                   |
| `pnpm test`      | Run unit tests                         |
| `pnpm format`    | Format the codebase with Prettier      |
| `pnpm db:push`   | Push the Prisma schema to the database |

## Deployment

The project is preconfigured for [Vercel](https://vercel.com). Follow the [deployment guide](./docs/deployment.md).

## Contributing

Contributions are welcome. Read the [contributing guide](./CONTRIBUTING.md) first, and report security issues through the [security policy](./SECURITY.md).

## License

[MIT](./LICENSE)
