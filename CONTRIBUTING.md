# Contributing

Thanks for taking the time to contribute. Bug reports, fixes, documentation improvements and new ideas are all welcome.

By participating, you agree to follow the [code of conduct](./CODE_OF_CONDUCT.md).

## Getting set up

1. Fork and clone the repository.
2. Install dependencies with `pnpm install` (Node.js 20 or newer and [pnpm](https://pnpm.io/) are required).
3. Copy the env file with `cp .env.example .env`. Most checks run with the defaults; see the [docs](./docs/features.md) for the keys each integration needs.
4. Start the dev server with `pnpm dev`.

## Before opening a pull request

Run the same checks as CI:

```bash
pnpm typecheck
pnpm lint
pnpm test
```

- Keep pull requests focused on one change.
- Commit messages follow [Conventional Commits](https://www.conventionalcommits.org/) and are checked by commitlint, for example `fix: handle expired verification token`.
- Never commit secrets. `secretlint` runs on staged files, and `.env` is gitignored.
- If you change behaviour that is described in `docs/`, update the docs in the same pull request.

## Reporting bugs and requesting features

Open an issue using one of the templates. For security problems, follow the [security policy](./SECURITY.md) instead.

## License

By contributing, you agree that your contributions are licensed under the [MIT License](./LICENSE).
