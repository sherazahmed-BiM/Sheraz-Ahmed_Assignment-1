<script lang="ts">
  import { enhance } from '$app/forms';
  import type { ActionData } from './$types';
  let { form } = $props<{ form: ActionData }>();
</script>

<div class="max-w-md mx-auto py-12 px-4">
  <div class="bg-white shadow rounded-lg p-6">
    <h1 class="text-2xl font-bold mb-4">Resend verification email</h1>
    <form method="POST" use:enhance class="space-y-4">
      <div>
        <label class="block text-sm font-medium mb-1" for="email">Email</label>
        <input id="email" name="email" type="email" required class="w-full border rounded px-3 py-2" />
      </div>
      {#if form?.error}
        <div class="text-red-700 bg-red-50 border border-red-200 rounded px-3 py-2">{form.error}</div>
      {/if}
      {#if form?.success}
        <div class="text-green-700 bg-green-50 border border-green-200 rounded px-3 py-2">Verification email sent if the account exists.</div>
      {/if}
      <button type="submit" class="bg-blue-600 text-white px-4 py-2 rounded">Send</button>
    </form>
  </div>
</div>
