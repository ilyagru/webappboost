# Turborepo

Turborepo is a fast build tool for monorepos.

> Turborepo is a high-performance build system for JavaScript and TypeScript codebases.

-- _Turborepo landing page._

The **WEBAPPBOOST** template is essentially a monorepo containing a Next.js project and all other services as separate packages. This modular structure offers high flexibility and code separation and reusability. This way, it is possible, for example, to have a UI shared package with React components which will be reused by other apps in the repo, e.g landing page, dashboard, docs can all reuse the same theme and components.

The turborepo is a fast build system because it caches tasks for those packages that haven't changed.

[pnpm](https://pnpm.io) is used for managing workspaces.

To learn more about how things work with the tool. Refer to the [official Turborepo documentation](https://turbo.build/repo/docs).
