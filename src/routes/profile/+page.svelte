<script lang="ts">
	import { enhance } from '$app/forms';
	import type { ActionData, PageData } from './$types';

	let { form, data } = $props<{ form: ActionData; data: PageData }>();

	const { auth } = data;
</script>

<div class="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8">
	<div class="py-6">
		<h1 class="text-3xl font-bold text-gray-900">Profile Settings</h1>
		<p class="mt-2 text-gray-600">Update your account information</p>
	</div>

	<div class="bg-white shadow rounded-lg">
		<form method="POST" use:enhance class="space-y-6 p-6">
			<div>
				<label for="name" class="block text-sm font-medium text-gray-700">
					Full Name
				</label>
				<input
					type="text"
					name="name"
					id="name"
					value={auth?.user?.name || ''}
					required
					class="mt-1 block w-full border-gray-300 rounded-md shadow-sm focus:ring-blue-500 focus:border-blue-500 sm:text-sm"
				/>
			</div>

			<div>
				<label for="email" class="block text-sm font-medium text-gray-700">
					Email Address
				</label>
				<input
					type="email"
					name="email"
					id="email"
					value={auth?.user?.email || ''}
					required
					class="mt-1 block w-full border-gray-300 rounded-md shadow-sm focus:ring-blue-500 focus:border-blue-500 sm:text-sm"
				/>
			</div>

			<div>
				<label for="currentPassword" class="block text-sm font-medium text-gray-700">
					Current Password
				</label>
				<input
					type="password"
					name="currentPassword"
					id="currentPassword"
					class="mt-1 block w-full border-gray-300 rounded-md shadow-sm focus:ring-blue-500 focus:border-blue-500 sm:text-sm"
					placeholder="Enter current password to confirm changes"
				/>
			</div>

			<div>
				<label for="newPassword" class="block text-sm font-medium text-gray-700">
					New Password (optional)
				</label>
				<input
					type="password"
					name="newPassword"
					id="newPassword"
					class="mt-1 block w-full border-gray-300 rounded-md shadow-sm focus:ring-blue-500 focus:border-blue-500 sm:text-sm"
					placeholder="Leave blank to keep current password"
				/>
			</div>

			{#if form?.error}
				<div class="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded">
					{form.error}
				</div>
			{/if}

			{#if form?.success}
				<div class="bg-green-50 border border-green-200 text-green-700 px-4 py-3 rounded">
					{form.success}
				</div>
			{/if}

			<div class="flex justify-end">
				<button
					type="submit"
					class="bg-blue-600 text-white px-4 py-2 rounded-md text-sm font-medium hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500"
				>
					Update Profile
				</button>
			</div>
		</form>
	</div>
</div>
