# Next.js and AWS CDK turborepo

This is a monorepo with an AWS CDK and Next.js projects, using [Turborepo](https://turbo.build/repo).

## What's inside?

This monorepo includes the following packages/apps:

### Apps and Packages

#### Apps

- `apps/infra`: [AWS CDK](https://aws.amazon.com/cdk/) app for managing and deploying infrastructure on AWS. It is initialiased using the `create-next-app`.
- `apps/web`: Main [Next.js](https://nextjs.org/) client app. It is initialiased using the `cdk init`.

#### Packages

- `packages/eslint-config-custom`: ESLint configurations
- `packages/tsconfig-custom`: TypeScript configurations
- `packages/lint-staged-custom`: lint-staged configurations
- `packages/jest-config-custom`: Jest configurations

Each app is 100% [TypeScript](https://www.typescriptlang.org/).

### Utilities

This Turborepo has some additional tools already set up for you:

- [TypeScript](https://www.typescriptlang.org/) - for static type checking
- [ESLint](https://eslint.org/) - for code linting, including Airbnb config rules
- [Prettier](https://prettier.io) - for code formatting
- [Husky](https://typicode.github.io/husky/) and Git hooks - for code checks before commiting
- [lint-staged](https://github.com/okonet/lint-staged) - for code checks on staged files
- [manypkg](https://github.com/Thinkmill/manypkg) - for dependencies checks
- [commitlint](https://commitlint.js.org) - for consistent commit messages
- [secretlint](https://github.com/secretlint/secretlint) - to prevent commiting env secrets
- [Jest](https://jestjs.io) - for unit testing
- [@next/bundle-analyzer](https://github.com/vercel/next.js/tree/canary/packages/next-bundle-analyzer) - for web app build analysis
- [next-themes](https://github.com/pacocoursey/next-themes) - easy theme management for Next.js
- [TailwindCSS](https://tailwindcss.com) - for CSS utilities
- [cdk-nag](https://github.com/cdklabs/cdk-nag) - to follow rules and best practices for CDK apps

## Getting started

### Prerequisites

Make sure the following are installed on your system

- [Node.js](https://nodejs.org/en) (^18 is recommended)
- [pnpm](https://pnpm.io/)
- [VSCode](https://code.visualstudio.com/)
- [An AWS account configured](https://aws.amazon.com/free)

### Setup

1. Create `.env` file in the root and add variables, following the structure of `.env.example`.

2. Find and replace the scope name of the project: `@nextcdkturborepo/` → `@yourscope/`.

3. Run `pnpm install` to install all dependencies.

4. Run `pnpm bootstrap` to prepare AWS environment.

### Scripts

- `pnpm dev`: Run Next.js development server
- `pnpm build`: Build all apps
- `pnpm start`: Start the web app
- `pnpm test`: Run all test suits
- `pnpm deploy:all`: Deploy all apps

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
