<script lang="ts">
  import { enhance } from '$app/forms';
  let error: string | null = null;
  let password = '';
  let confirm = '';
  let token = '';
  let userId = '';

  if (typeof localStorage !== 'undefined') {
    token = localStorage.getItem('pw_reset_token') || '';
    userId = localStorage.getItem('pw_reset_user_id') || '';
  }
</script>

<div class="max-w-md mx-auto py-12 px-4">
  <div class="bg-white shadow rounded-lg p-6 space-y-4">
    <h1 class="text-2xl font-bold">Reset password</h1>
    <p class="text-gray-600">Enter and confirm your new password.</p>

    <form method="POST" use:enhance={() => {
      return async ({ result, update }) => {
        if (result.type === 'success') {
          window.location.href = '/login?message=Password reset successfully. You can sign in now.';
          return;
        } else if (result.type === 'failure') {
          const data: any = (result as any).data;
          error = data?.error || 'Reset failed';
        }
        await update(result);
      };
    }} class="space-y-3">
      <input type="hidden" name="token" value={token} />
      <input type="hidden" name="userId" value={userId} />
      <div>
        <label class="block text-sm font-medium mb-1" for="password">New password</label>
        <input id="password" name="password" type="password" minlength="6" required bind:value={password} class="w-full border rounded px-3 py-2" />
      </div>
      <div>
        <label class="block text-sm font-medium mb-1" for="confirm">Confirm password</label>
        <input id="confirm" name="confirm" type="password" minlength="6" required bind:value={confirm} class="w-full border rounded px-3 py-2" />
      </div>
      {#if error}
        <div class="text-red-700 bg-red-50 border border-red-200 rounded px-3 py-2">{error}</div>
      {/if}
      <button type="submit" class="w-full bg-blue-600 text-white px-4 py-2 rounded">Reset password</button>
    </form>
  </div>
</div>


