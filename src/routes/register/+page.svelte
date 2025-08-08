<script lang="ts">
	import { enhance } from '$app/forms';
	import type { ActionData } from './$types';

	let { form } = $props<{ form: ActionData }>();
</script>

<div class="min-h-screen flex items-center justify-center py-16 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-gray-50 to-white">
    <div class="w-full max-w-md">
        <div class="bg-white/80 backdrop-blur rounded-2xl shadow-lg p-8 border border-gray-100">
            <div class="text-center mb-6">
                <h2 class="text-3xl font-bold tracking-tight text-gray-900">Create your account</h2>
                <p class="mt-2 text-sm text-gray-600">Or
                    <a href="/login" class="font-semibold text-blue-600 hover:text-blue-500">sign in to your existing account</a>
                </p>
            </div>
        
    <form class="space-y-6" method="POST" use:enhance={() => {
        return async ({ result, update }) => {
            if (result.type === 'success' && (result.data as any)?.pendingOtp) {
                const userId = (result.data as any).userId as string;
                localStorage.setItem('pending_user_id', userId);
                window.location.href = '/verify-otp';
                return;
            }
            // Ensure validation errors render on the page
            await update(result);
        };
    }}>
            <div class="space-y-4">
                <div>
                    <label for="name" class="block text-sm font-medium text-gray-700 mb-1">Full name</label>
                    <input id="name" name="name" type="text" required
                        class="block w-full rounded-lg border-gray-300 focus:border-blue-500 focus:ring-blue-500 text-gray-900 px-3 py-2 shadow-sm"
                        placeholder="John Doe" />
                </div>
                <div>
                    <label for="email" class="block text-sm font-medium text-gray-700 mb-1">Email address</label>
                    <input id="email" name="email" type="email" autocomplete="email" required
                        class="block w-full rounded-lg border-gray-300 focus:border-blue-500 focus:ring-blue-500 text-gray-900 px-3 py-2 shadow-sm"
                        placeholder="you@example.com" />
                </div>
                <div>
                    <label for="password" class="block text-sm font-medium text-gray-700 mb-1">Password</label>
                    <input id="password" name="password" type="password" autocomplete="new-password" minlength="6" required
                        class="block w-full rounded-lg border-gray-300 focus:border-blue-500 focus:ring-blue-500 text-gray-900 px-3 py-2 shadow-sm"
                        placeholder="••••••••" />
                </div>
                <div>
                    <label for="confirm" class="block text-sm font-medium text-gray-700 mb-1">Confirm password</label>
                    <input id="confirm" name="confirm" type="password" autocomplete="new-password" minlength="6" required
                        class="block w-full rounded-lg border-gray-300 focus:border-blue-500 focus:ring-blue-500 text-gray-900 px-3 py-2 shadow-sm"
                        placeholder="••••••••" />
                </div>
            </div>

			{#if form?.error}
				<div class="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded">
					{form.error}
				</div>
			{/if}

            <button type="submit"
                class="mt-2 w-full inline-flex items-center justify-center gap-2 rounded-lg bg-blue-600 px-4 py-2.5 text-sm font-semibold text-white shadow-sm hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2">
                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor" class="h-4 w-4">
                    <path stroke-linecap="round" stroke-linejoin="round" d="M12 4.5v15m7.5-7.5h-15" />
                </svg>
                Create account
            </button>
		</form>
        </div>
    </div>
</div>
