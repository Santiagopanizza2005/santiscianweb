## Development

When starting the dev server, use background mode:

```
astro dev --background
```

Manage the background server with `astro dev stop`, `astro dev status`, and `astro dev logs`.

## Documentation

Full documentation: https://docs.astro.build

Consult these guides before working on related tasks:

- [Adding pages, dynamic routes, or middleware](https://docs.astro.build/en/guides/routing/)
- [Working with Astro components](https://docs.astro.build/en/basics/astro-components/)
- [Using React, Vue, Svelte, or other framework components](https://docs.astro.build/en/guides/framework-components/)
- [Adding or managing content](https://docs.astro.build/en/guides/content-collections/)
- [Adding styles or using Tailwind](https://docs.astro.build/en/guides/styling/)
- [Supporting multiple languages](https://docs.astro.build/en/guides/internationalization/)

## Admin

`admin/` is a separate Next.js app (the private panel) with its own private git repository (`santiscian-admin`), ignored by this one (see `.gitignore`), and its own Vercel project. Its Supabase tables are in `admin/supabase/admin.sql` (run after `supabase/setup.sql`). It has its own `package.json` and `AGENTS.md`: run its commands from inside `admin/` (`npm run dev` serves it at http://admin.localhost:4322). The Astro site ignores it (excluded in `tsconfig.json`).
