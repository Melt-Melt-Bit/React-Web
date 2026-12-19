# React + Vite

This template provides a minimal setup to get React working in Vite with HMR and some ESLint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Oxc](https://oxc.rs)
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/)

## Supabase movie catalog

The app loads titles from the Supabase `public.movies` table. Each row has a title,
category, rating, optional poster URL, and optional description. The image file is
hosted separately (for example, in a public Supabase Storage bucket); the database
stores its URL, so the app doesn't need a local image import for each title.

1. Create a Supabase project.
2. In its SQL Editor, run [`supabase/schema.sql`](./supabase/schema.sql). This
   creates the table and lets visitors read the catalog while restricting writes.
3. In the project settings, copy the Project URL and anon/publishable key.
4. Copy `.env.example` to `.env` in the project root and fill in those two values.
   The `VITE_` values are exposed in the browser, so only use the anon or
   publishable key here. Never use a service-role/secret key in this app.
5. Add rows to `movies` in Supabase. Store the poster's accessible URL in
   `poster_url`; leave it empty if a title has no poster. Restart the Vite dev
   server after changing `.env`.

For example, after uploading an image to Storage and copying its public URL, add
a row like this in the Supabase SQL Editor:

```sql
insert into public.movies (title, category, rating, poster_url, description)
values (
  'My title',
  'Movies',
  4.5,
  'https://your-project-id.supabase.co/storage/v1/object/public/posters/my-title.jpg',
  'A short description.'
);
```

The app displays a setup or database error instead of silently using hardcoded
titles. It doesn't yet include a form for adding/editing titles or uploading
posters; add those through Supabase for now.

## React Compiler

The React Compiler is not enabled on this template because of its impact on dev & build performances. To add it, see [this documentation](https://react.dev/learn/react-compiler/installation).

## Expanding the ESLint configuration

If you are developing a production application, we recommend using TypeScript with type-aware lint rules enabled. Check out the [TS template](https://github.com/vitejs/vite/tree/main/packages/create-vite/template-react-ts) for information on how to integrate TypeScript and [`typescript-eslint`](https://typescript-eslint.io) in your project.
