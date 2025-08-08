<script lang="ts">
  import { enhance } from '$app/forms';
  import { page } from '$app/stores';
  let message: string | null = null;
  let error: string | null = null;
  let code = '';
  const urlUserId = $page.url.searchParams.get('userId');
  const lsUserId = typeof localStorage !== 'undefined' ? localStorage.getItem('pw_reset_user_id') : null;
  const userId = urlUserId || lsUserId;

  function handleCodeInput(e: Event) {
    const input = e.target as HTMLInputElement;
    code = (input.value || '').replace(/\D/g, '').slice(0, 6);
  }
</script>

<div class="max-w-md mx-auto py-12 px-4">
  <div class="bg-white shadow rounded-lg p-6 space-y-4">
    <h1 class="text-2xl font-bold">Verify reset code</h1>
    <p class="text-gray-600">Enter the 6-digit code we sent to your email.</p>

    <form method="POST" use:enhance={() => {
      return async ({ result, update }) => {
        if (result.type === 'success') {
          const data: any = result.data;
          if (data?.token) {
            if (typeof localStorage !== 'undefined') {
              localStorage.setItem('pw_reset_token', data.token);
              if (data?.userId) localStorage.setItem('pw_reset_user_id', data.userId);
            }
            window.location.href = '/forgot-password/reset';
            return;
          }
          if (data?.error) error = data.error;
        } else if (result.type === 'failure') {
          const data: any = (result as any).data;
          if (data?.error) error = data.error;
        }
        await update(result);
      };
    }} class="space-y-3">
      <input type="hidden" name="userId" value={userId || ''} />
      <div>
        <label class="block text-sm font-medium mb-1" for="otp">Code</label>
        <input id="otp" name="otp" maxlength="6" minlength="6" inputmode="numeric" required bind:value={code} oninput={handleCodeInput} class="w-full border rounded px-3 py-2" />
      </div>
      {#if error}
        <div class="text-red-700 bg-red-50 border border-red-200 rounded px-3 py-2">{error}</div>
      {/if}
      <button type="submit" class="w-full bg-blue-600 text-white px-4 py-2 rounded">Verify</button>
    </form>
  </div>
</div>


