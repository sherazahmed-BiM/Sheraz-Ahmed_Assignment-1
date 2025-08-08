<script lang="ts">
	import '../app.css';
	import favicon from '$lib/assets/favicon.svg';
	import { goto } from '$app/navigation';
	import type { LayoutData } from './$types';

    let { children, data } = $props<{ children: any; data: LayoutData }>();

	async function handleSignOut() {
		await fetch('/logout', { method: 'POST' });
		location.replace('/login');
	}
</script>

<svelte:head>
	<link rel="icon" href={favicon} />
	<title>Auth App</title>
</svelte:head>

<div class="min-h-screen bg-gray-50">
	<!-- Navigation -->
	<nav class="bg-white shadow-sm border-b">
		<div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
			<div class="flex justify-between h-16">
				<div class="flex items-center">
					<a href="/" class="text-xl font-bold text-gray-900">Auth App</a>
				</div>
				
                <div class="flex items-center space-x-4">
                    {#if data.auth?.user}
						<a href="/dashboard" class="text-gray-700 hover:text-gray-900">Dashboard</a>
						<a href="/profile" class="text-gray-700 hover:text-gray-900">Profile</a>
                        {#if data.auth.user.role === 'admin'}
							<a href="/admin" class="text-gray-700 hover:text-gray-900">Admin</a>
						{/if}
                        <button 
                            onclick={handleSignOut}
                            class="bg-red-600 text-white px-4 py-2 rounded-md text-sm font-medium hover:bg-red-700"
                        >
							Sign Out
						</button>
					{:else}
						<a href="/login" class="text-gray-700 hover:text-gray-900">Login</a>
                        <a href="/register" class="bg-blue-600 text-white px-4 py-2 rounded-md text-sm font-medium hover:bg-blue-700">
							Register
						</a>
                        
					{/if}
				</div>
			</div>
		</div>
	</nav>

	<!-- Main Content -->
	<main class="max-w-7xl mx-auto py-6 sm:px-6 lg:px-8">
		{@render children?.()}
	</main>
</div>
