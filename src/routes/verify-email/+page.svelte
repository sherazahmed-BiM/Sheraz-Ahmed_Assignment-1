<script lang="ts">
  import type { PageData } from './$types';
  let { data } = $props<{ data: PageData }>();
</script>

<div class="max-w-md mx-auto py-12 px-4">
  <div class="bg-white shadow rounded-lg p-6">
    {#if data.status === 'success'}
      <h1 class="text-2xl font-bold text-green-700 mb-3">Email verified</h1>
      <p class="text-gray-700 mb-6">Your email has been verified. You can now sign in.</p>
      <a href="/login" class="inline-block bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700">Go to Login</a>
    {:else}
      <h1 class="text-2xl font-bold text-red-700 mb-3">Verification failed</h1>
      <p class="text-gray-700 mb-6">{data.message}</p>
    {/if}
  </div>
</div>
