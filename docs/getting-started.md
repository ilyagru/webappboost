# Getting Started

Here is a quick start guide.

To see the demo live - go to [webappboost-pro.vercel.app](https://webappboost-pro.vercel.app).

## Prerequisites

Make sure the following are installed on your system

- [Node.js](https://nodejs.org/en) - version 20 or newer;
- [pnpm](https://pnpm.io/) - necessary for managing workspaces in the monorepo;
- [VSCode](https://code.visualstudio.com/) - or your favourite code editor.

## Installation

1. Clone the repository (or click **Use this template** on GitHub)

```bash
git clone https://github.com/ilyagru/webappboost.git
cd webappboost
```

2. Install all dependencies

```bash
pnpm install
```

3. Copy the env file

```bash
cp .env.example .env
```

The `.env` file in the root will be created, then update ENV variables, following the structure of `.env.example`. You may need to read through the [Features](./features.md) section to learn how to obtain the necessary keys.

> [!NOTE]
> If you use CI, for example, GitHub Actions, make sure that you create the `.env` file with the correct variables on CI as well. By default the `create-env-file` GitHub Action copies `.env.example` with the default values.

4. Run the development server

```bash
pnpm dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

---

**Congratulations, you're ready to go!** 🎉

## Next Steps

See the complete list of available [Features](./features.md) to learn how to set up any specific functionality.
