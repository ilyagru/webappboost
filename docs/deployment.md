# Deployment

Currently, the project is preconfigured to be swiftly deployed on [Vercel](https://vercel.com) only. However, nothing stops you from making it deployable to other platforms.

- [Deploy to Vercel](./deployment/vercel.md)

## Production Checklist

The project is optimised and set up the way it is ready for production from the start. There are some extra things you might want to check out before deploying.

1. Make sure you followed the steps described in the [Features](./features.md);
2. Make sure to use your own assets.

   - Edit `apps/webpro/src/config.ts` for the web app;
   - Find and replace the scope name of the project: `webappboost` → `yourcompany` and run `pnpm install` to update the lock file;
   - Replace the icons and favicon with your own, refer to the [SEO section](./features/seo.md);

3. Make sure you follow Security best practices, refer to the [Security section](./features/security.md).
