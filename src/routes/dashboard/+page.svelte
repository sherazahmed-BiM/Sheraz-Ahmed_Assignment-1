<script lang="ts">
	import type { PageData } from './$types';

	let { data } = $props<{ data: PageData }>();

	const { auth } = data;
</script>

<div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
	<div class="py-6">
		<h1 class="text-3xl font-bold text-gray-900">Dashboard</h1>
		<p class="mt-2 text-gray-600">Welcome back, {auth?.user?.name}!</p>
	</div>

	<div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
		<!-- User Info Card -->
		<div class="bg-white overflow-hidden shadow rounded-lg">
			<div class="p-5">
				<div class="flex items-center">
					<div class="flex-shrink-0">
						<div class="w-8 h-8 bg-blue-500 rounded-full flex items-center justify-center">
							<span class="text-white font-semibold text-sm">
								{auth?.user?.name?.charAt(0).toUpperCase()}
							</span>
						</div>
					</div>
					<div class="ml-5 w-0 flex-1">
						<dl>
							<dt class="text-sm font-medium text-gray-500 truncate">Name</dt>
							<dd class="text-lg font-medium text-gray-900">{auth?.user?.name}</dd>
						</dl>
					</div>
				</div>
			</div>
			<div class="bg-gray-50 px-5 py-3">
				<div class="text-sm">
					<a href="/profile" class="font-medium text-blue-700 hover:text-blue-900">
						Edit Profile
					</a>
				</div>
			</div>
		</div>

		<!-- Email Card -->
		<div class="bg-white overflow-hidden shadow rounded-lg">
			<div class="p-5">
				<div class="flex items-center">
					<div class="flex-shrink-0">
						<svg class="w-8 h-8 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
							<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 8l7.89 4.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"></path>
						</svg>
					</div>
					<div class="ml-5 w-0 flex-1">
						<dl>
							<dt class="text-sm font-medium text-gray-500 truncate">Email</dt>
							<dd class="text-lg font-medium text-gray-900">{auth?.user?.email}</dd>
						</dl>
					</div>
				</div>
			</div>
		</div>

		<!-- Role Card -->
		<div class="bg-white overflow-hidden shadow rounded-lg">
			<div class="p-5">
				<div class="flex items-center">
					<div class="flex-shrink-0">
						<svg class="w-8 h-8 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
							<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"></path>
						</svg>
					</div>
					<div class="ml-5 w-0 flex-1">
						<dl>
							<dt class="text-sm font-medium text-gray-500 truncate">Role</dt>
							<dd class="text-lg font-medium text-gray-900 capitalize">{auth?.user?.role}</dd>
						</dl>
					</div>
				</div>
			</div>
			{#if auth?.user?.role === 'admin'}
				<div class="bg-gray-50 px-5 py-3">
					<div class="text-sm">
						<a href="/admin" class="font-medium text-blue-700 hover:text-blue-900">
							Admin Dashboard
						</a>
					</div>
				</div>
			{/if}
		</div>
	</div>

	<!-- Quick Actions -->
	<div class="mt-8">
		<h2 class="text-lg font-medium text-gray-900 mb-4">Quick Actions</h2>
		<div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
			<a href="/profile" class="bg-white p-6 rounded-lg shadow hover:shadow-md transition-shadow">
				<div class="flex items-center">
					<svg class="w-6 h-6 text-blue-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
						<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"></path>
					</svg>
					<span class="ml-3 text-sm font-medium text-gray-900">Edit Profile</span>
				</div>
			</a>

			{#if auth?.user?.role === 'admin'}
				<a href="/admin" class="bg-white p-6 rounded-lg shadow hover:shadow-md transition-shadow">
					<div class="flex items-center">
						<svg class="w-6 h-6 text-red-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
							<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z"></path>
						</svg>
						<span class="ml-3 text-sm font-medium text-gray-900">Admin Panel</span>
					</div>
				</a>
			{/if}
		</div>
	</div>
</div>
