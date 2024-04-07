# WEBAPPBOOST

This is a monorepo with an AWS CDK and Next.js projects, using [Turborepo](https://turbo.build/repo).

**If you have troubles, please open an issue. If you like the template, don't forget to leave a star.**

## What's inside?

This monorepo includes the following packages/apps:

### Apps and Packages

#### Apps

- `apps/infra`: [AWS CDK](https://aws.amazon.com/cdk/) app for managing and deploying infrastructure on AWS. It is initialiased using the `cdk init`.
- `apps/product`: Main [Next.js](https://nextjs.org/) client app. It is initialiased using the `create-next-app`.
- `apps/cms`: [Sanity CMS](https://www.sanity.io/) - Studio app for creating content for the blog.

#### Packages

- `packages/eslint-config-custom`: ESLint configurations
- `packages/tsconfig-custom`: TypeScript configurations
- `packages/lint-staged-custom`: lint-staged configurations
- `packages/jest-config-custom`: Jest configurations
- `packages/tailwind-config-custom`: TailwindCSS configurations
- `packages/ui`: design system with common components
- `packages/emails`: service for sending emails and email subscription
- `packages/analytics`: service for analytics and tracking
- `packages/database`: service for database

Each app is 100% [TypeScript](https://www.typescriptlang.org/).

### Utilities

This Turborepo has some additional tools already set up for you.

#### Dev tools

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

#### UI/UX/SEO

- [next-themes](https://github.com/pacocoursey/next-themes) - easy theme management for Next.js with dark mode support
- [next-pwa](https://github.com/DuCanhGH/next-pwa) - SEO and PWA optimised
- [RSS](https://github.com/dylang/node-rss) - RSS feed generator
- [TailwindCSS](https://tailwindcss.com) - CSS utilities
- [Radix UI](https://www.radix-ui.com/) - accessible UI components, with [shadcn/ui](https://ui.shadcn.com/) default styles

#### Security

- [cdk-nag](https://github.com/cdklabs/cdk-nag) - rules and best practices checks for CDK apps

TODO:

Basic Bundle

- [x] turborepo / TypeScript monorepo project
- [x] Dev tools
- [x] Next.js boilerplate
- [x] UI components & Dark Mode (Shadcn UI components / Dark Mode / TailwindCSS)
- [x] Landing Page
- [x] CMS-connected blog (Sanity)
- [x] Production-ready SEO (RSS, meta, robots, sitemap, PWA, etc.)
- [ ] 1-click deployment (Vercel, AWS?)
- [x] Docs
- [x] Basic support

Pro bundle

- [x] Everything from Basic and
- [ ] Multitenancy ?
- [x] User authentication
- [x] Configured database (Supabase?, Vercel Postgres?, MongoDB?, Prisma?)
- [x] Google & 3rd-Party Analytics (Google Tag Manager + Google Analytics, Simple Analytics, Plausible)
- [x] Emails
- [ ] Payments (Stripe)
- [ ] AI (https://www.sanity.io/plugins/ai-assist)
- [ ] Promotion
- [ ] Logging & error monitoring (Sentry)
- [x] Tests
- [ ] Intl & Locales
- [x] Premium support

## Getting started

### Prerequisites

Make sure the following are installed on your system

- [Node.js](https://nodejs.org/en) (^18 is recommended)
- [pnpm](https://pnpm.io/)
- [VSCode](https://code.visualstudio.com/)
- [An AWS account configured](https://aws.amazon.com/free)

### Setup

There are 3 main environments: `dev`, `staging`, `production`.

1. Run `cp .env.example .env`.

A `.env` file in the root will be created, then update ENV variables, following the structure of `.env.example`. If you use CI, don't forget create the file with the correct variables. By default the `create-env-file` GitHub Action copies `.env.example` with the default values.

2. Use your own assets.

   - Edit `apps/product/src/config.ts` for the web app;
   - Find and replace the scope name of the project: `webappboost` → `yourcompany`;
   - Replace the icons and favicon with your own.

3. Run `pnpm install` to install all dependencies.

4. Run `pnpm bootstrap` to prepare AWS environment.

5. Sign up on sanity.io, go to `apps/cms` and run `pnpm create sanity@latest -- --bare` and get the project ID, enable Sanity integration on Vercel.

### Scripts

- `pnpm dev`: Run Next.js development server
- `pnpm build`: Build all apps
- `pnpm start`: Start the web app
- `pnpm test`: Run all test suits
- `pnpm deploy:<environment>`: Deploy to the specified environment. Use `dev` locally.

### Deployment

1-click deployment to Vercel.

- [![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new/clone?repository-url=https%3A%2F%2Fgithub.com%2Filyagru%2Fwebappboost&env=APP_NAME,APP_URL&envDescription=The%20API%20keys%20that%20are%20required%20for%20the%20setup.%20The%20APP_URL%20should%20be%20your%20domain%20or%20Vercel%20assigned%20domain.%20Please%20refer%20to%20the%20docs.&envLink=http%3A%2F%2Fwebappboost.com%2Fdocs%2Fdeployment%2Fvercel&redirect-url=https%3A%2F%2Fwebappboost.com%2Fdocs%2Fdeployment&developer-id=oac_hb2LITYajhRQ0i4QznmKH7gx&integration-ids=icfg_JrFK7Mh3zmGqx3mtURvp26kR) - Basic Bundle
- Pro Bundle

## FAQ

1. Why can I not use TypeScript paths aliases per package?

- TypeScript paths aliases don't work on an isolated basis because tsconfig files are overwritten, not merged.

2. Why do I get proxy errors (e.g. 502)?

- This might be the case if using a load balancer with a larger keep-alive timeout. Either decrease the proxy timeout on the load balancer or increase Node.js one by adding `--keepAliveTimeout 70000` to the `next start` command. More in the [Next.js Keep Alive Timout docs](https://nextjs.org/docs/app/api-reference/next-cli#keep-alive-timeout) or for example [AWS ELB Connection idle timeout docs](https://docs.aws.amazon.com/elasticloadbalancing/latest/application/application-load-balancers.html#connection-idle-timeout).

## Other

### Similar templates and tutorials

- [NextJS Serverless CDK](https://github.com/simonireilly/nextjs-aws-cdk)
- [NextJs Monorepo](https://github.com/belgattitude/nextjs-monorepo-example)
- [Turborepo / Next.js / TypeScript / Material UI boilerplate](https://github.com/mkosir/turborepo-boilerplate)
- [NextJS Starter Template](https://github.com/wayofdev/next-starter-tpl)
- [Monorepo Turborepo boilerplate](https://github.com/MahdiTa97/turborepo-boilerplate)
- [AWS CDK Project Template for DevOps](https://github.com/aws-samples/aws-cdk-project-template-for-devops)
- [Turborepo AWS CDK example](https://github.com/Nantis-GmbH/turborepo/tree/aws-cdk-example)
- [Full-stack type-safe pnpm monorepo with NestJS, NextJS & tRPC](https://github.com/tomwray13/nestjs-nextjs-trpc)
- [JAMStack CI/CD with Lerna, NextJS, CDK, and Github Actions](https://thekevinwang.com/2021/03/06/jamstack-ci-cd-with-lerna-next-js-cdk-and-github-actions)
- [Setting up Next.js Apps in Turborepo with a shared UI library using shadcn/ui (Radix UI, Tailwind CSS)](https://levelup.gitconnected.com/setting-up-next-js-apps-in-turborepo-with-a-shared-ui-library-using-shadcn-ui-radix-ui-tailwind-e09be2a3258b)
