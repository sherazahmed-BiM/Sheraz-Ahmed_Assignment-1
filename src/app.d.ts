// See https://svelte.dev/docs/kit/types#app.d.ts
// for information about these interfaces
declare global {
	namespace App {
        interface Locals {
            auth: { user: { id: string; email: string; name: string | null; role: string } } | null;
        }
        interface PageData {
            auth: import('@auth/core').Session | null;
        }
		// interface Error {}
		// interface PageState {}
		// interface Platform {}
	}
}

export {};
