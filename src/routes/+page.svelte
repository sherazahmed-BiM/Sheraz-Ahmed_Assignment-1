<script lang="ts">
    import type { PageData } from './$types';
    import { goto } from '$app/navigation';

    let { data } = $props<{ data: PageData }>();
    const { auth } = data;

    function goToLogin(e: Event) {
        e.preventDefault();
        goto('/login');
    }
</script>

<div class="text-center">
	<div class="max-w-3xl mx-auto">
		<h1 class="text-4xl font-bold text-gray-900 mb-8">
			Welcome to Auth App
		</h1>
		
		{#if auth?.user}
			<div class="bg-white shadow rounded-lg p-6 mb-8">
				<h2 class="text-2xl font-semibold text-gray-900 mb-4">
					Hello, {auth.user.name}!
				</h2>
				<p class="text-gray-600 mb-4">
					You are logged in as a <span class="font-semibold text-blue-600">{auth.user.role}</span>
				</p>
				<div class="space-x-4">
					<a 
						href="/dashboard" 
						class="inline-block bg-blue-600 text-white px-6 py-3 rounded-md font-medium hover:bg-blue-700"
					>
						Go to Dashboard
					</a>
					<a 
						href="/profile" 
						class="inline-block bg-gray-600 text-white px-6 py-3 rounded-md font-medium hover:bg-gray-700"
					>
						Edit Profile
					</a>
				</div>
			</div>
		{:else}
			<div class="bg-white shadow rounded-lg p-6 mb-8">
				<h2 class="text-2xl font-semibold text-gray-900 mb-4">
					Get Started
				</h2>
				<p class="text-gray-600 mb-6">
					Create an account or sign in to access your dashboard and manage your profile.
				</p>
				<div class="space-x-4">
					<a 
						href="/register" 
						class="inline-block bg-blue-600 text-white px-6 py-3 rounded-md font-medium hover:bg-blue-700"
					>
						Create Account
					</a>
                    <button 
                        class="inline-block bg-gray-600 text-white px-6 py-3 rounded-md font-medium hover:bg-gray-700"
                        onclick={goToLogin}
                    >
                        Sign In
                    </button>
				</div>
			</div>
		{/if}

		<div class="grid md:grid-cols-3 gap-6">
			<div class="bg-white shadow rounded-lg p-6">
				<h3 class="text-lg font-semibold text-gray-900 mb-2">Secure Authentication</h3>
				<p class="text-gray-600">Built with Auth.js and bcrypt for secure password hashing</p>
			</div>
			<div class="bg-white shadow rounded-lg p-6">
				<h3 class="text-lg font-semibold text-gray-900 mb-2">Role-Based Access</h3>
				<p class="text-gray-600">Admin and user roles with protected routes</p>
			</div>
			<div class="bg-white shadow rounded-lg p-6">
				<h3 class="text-lg font-semibold text-gray-900 mb-2">Database Sessions</h3>
				<p class="text-gray-600">Persistent sessions stored in PostgreSQL</p>
			</div>
		</div>
	</div>
</div>
