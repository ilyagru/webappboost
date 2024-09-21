# WEBAPPBOOST (Pro Bundle)

This is a monorepo with an AWS CDK and Next.js projects, using [Turborepo](https://turbo.build/repo).

**If you have troubles, please open an issue. If you like the template, don't forget to leave a star.**

## What's inside?

This monorepo includes the following packages/apps:

### Apps and Packages

#### Apps

- `apps/infra`: [AWS CDK](https://aws.amazon.com/cdk/) app for managing and deploying infrastructure on AWS. It is initialiased using the `cdk init`.
- `apps/webpro`: Main [Next.js](https://nextjs.org/) client app. It is initialiased using the `create-next-app`.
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
- `packages/ai`: service for AI integration
- `packages/intl`: Internationalisation locales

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

## Getting started

### Prerequisites

Make sure the following are installed on your system

- [Node.js](https://nodejs.org/en) (^18 is recommended)
- [pnpm](https://pnpm.io/)
- [VSCode](https://code.visualstudio.com/)
- [An AWS account configured](https://aws.amazon.com/free) (optional)

### Install

To install and start developing, follow the steps in the [webappboost docs](https://webappboost.com/docs/introduction).

### Deployment

To deploy, follow the steps in the [webappboost deployment docs](https://webappboost.com/docs/deployment)
