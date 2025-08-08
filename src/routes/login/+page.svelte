<script lang="ts">
	import { enhance } from '$app/forms';
	import type { ActionData, PageData } from './$types';
    import { page } from '$app/stores';
    import { goto } from '$app/navigation';

	let { form, data } = $props<{ form: ActionData; data: PageData }>();

	const message = $page.url.searchParams.get('message');
</script>

<div class="min-h-screen flex items-center justify-center py-16 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-gray-50 to-white">
    <div class="w-full max-w-md">
        <div class="bg-white/80 backdrop-blur rounded-2xl shadow-lg p-8 border border-gray-100">
            <div class="text-center mb-6">
                <h2 class="text-3xl font-bold tracking-tight text-gray-900">Sign in to your account</h2>
                <p class="mt-2 text-sm text-gray-600">Or
                    <a href="/register" class="font-semibold text-blue-600 hover:text-blue-500">create a new account</a>
                </p>
                
            </div>
		
		{#if message}
			<div class="bg-green-50 border border-green-200 text-green-700 px-4 py-3 rounded">
				{message}
			</div>
		{/if}

        <form class="space-y-6" method="POST">
            <div class="space-y-4">
                <div>
                    <label for="email" class="block text-sm font-medium text-gray-700 mb-1">Email address</label>
                    <input id="email" name="email" type="email" autocomplete="email" required
                        class="block w-full rounded-lg border-gray-300 focus:border-blue-500 focus:ring-blue-500 text-gray-900 px-3 py-2 shadow-sm"
                        placeholder="you@example.com" />
                </div>
                <div>
                    <div class="flex items-center justify-between">
                        <label for="password" class="block text-sm font-medium text-gray-700 mb-1">Password</label>
                        <a href="/forgot-password" class="text-sm font-semibold text-blue-600 hover:text-blue-500">Forgot password?</a>
                    </div>
                    <input id="password" name="password" type="password" autocomplete="current-password" required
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
                    <path stroke-linecap="round" stroke-linejoin="round" d="M15.75 9V5.25A2.25 2.25 0 0013.5 3h-6A2.25 2.25 0 005.25 5.25v13.5A2.25 2.25 0 007.5 21h9.75A2.25 2.25 0 0019.5 18.75V12m-3.75-3L21 3.75M15.75 9L21 3.75M15.75 9H9.75" />
                </svg>
                Sign in
            </button>
		</form>
        </div>
	</div>
</div>
