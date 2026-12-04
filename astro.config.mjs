// @ts-check
import { defineConfig, envField } from 'astro/config';

// https://astro.build/config
export default defineConfig({
	// Keep the page clean while developing (no floating Astro toolbar).
	devToolbar: { enabled: false },
	// Supabase (formularios de newsletter y contacto). Son públicas: van en el
	// código de la web. Se cargan desde .env (ver .env.example); en Vercel las
	// carga sola la integración de Supabase (con estos mismos nombres). Si
	// faltan, la web se publica igual y los formularios muestran un error.
	env: {
		schema: {
			SUPABASE_URL: envField.string({ context: 'client', access: 'public', url: true, optional: true }),
			SUPABASE_PUBLISHABLE_KEY: envField.string({ context: 'client', access: 'public', optional: true }),
		},
	},
});
