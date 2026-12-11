// @ts-check
import vercel from '@astrojs/vercel';
import { defineConfig, envField } from 'astro/config';

// https://astro.build/config
export default defineConfig({
	// Keep the page clean while developing (no floating Astro toolbar).
	devToolbar: { enabled: false },
	// Vercel: la web sigue siendo estática (se arma en el build); solo la
	// agenda de "Agendar meet" (src/pages/api/meet.ts) corre en el servidor,
	// porque mira el Google Calendar en el momento.
	adapter: vercel(),
	env: {
		schema: {
			// Supabase (formulario de contacto). Son públicas: van en el código de
			// la web. Se cargan desde .env (ver .env.example); en Vercel las carga
			// sola la integración de Supabase (con estos mismos nombres). Si
			// faltan, la web se publica igual y el formulario muestra un error al
			// enviar.
			SUPABASE_URL: envField.string({ context: 'client', access: 'public', url: true, optional: true }),
			SUPABASE_PUBLISHABLE_KEY: envField.string({ context: 'client', access: 'public', optional: true }),
			// Google Calendar ("Agendar meet"). Secretas: solo las lee el servidor
			// (src/lib/google.ts). Van en .env y en Vercel; cómo sacarlas, en
			// .env.example. Si faltan, la agenda no funciona (en `astro dev`,
			// de prueba).
			GOOGLE_CLIENT_ID: envField.string({ context: 'server', access: 'secret', optional: true }),
			GOOGLE_CLIENT_SECRET: envField.string({ context: 'server', access: 'secret', optional: true }),
			GOOGLE_REFRESH_TOKEN: envField.string({ context: 'server', access: 'secret', optional: true }),
			// El admin (la app de admin/): le pide los enlaces de los documentos
			// de Monitor (src/pages/api/acceso/documento/[id].ts), porque solo
			// él tiene la clave secreta de Supabase. No es secreta. En
			// producción, la del admin publicado; en .env, el local.
			ADMIN_URL: envField.string({
				context: 'server',
				access: 'public',
				url: true,
				default: 'https://santiscian-admin.vercel.app',
			}),
		},
	},
});
