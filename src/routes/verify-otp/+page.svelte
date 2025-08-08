<script lang="ts">
  import { enhance } from '$app/forms';
  import { page } from '$app/stores';
  let message: string | null = null;
  let error: string | null = null;
  let code = '';
  const urlUserId = $page.url.searchParams.get('userId');
  const lsUserId = typeof localStorage !== 'undefined' ? localStorage.getItem('pending_user_id') : null;
  const userId = urlUserId || lsUserId;

  function handleCodeInput(e: Event) {
    const input = e.target as HTMLInputElement;
    const digitsOnly = (input.value || '').replace(/\D/g, '').slice(0, 6);
    code = digitsOnly;
  }

  function onResult(res: any) {
    if (res?.type === 'success') {
      const data = res?.data as any;
      if (data?.success) {
        localStorage.removeItem('pending_user_id');
        window.location.href = '/login?message=Email verified. You can sign in now.';
      } else if (data?.error) {
        error = data.error;
      }
    } else if ((res as any)?.type === 'failure') {
      const data = (res as any).data as any;
      if (data?.error) error = data.error;
    }
  }
</script>

<div class="max-w-md mx-auto py-12 px-4">
  <div class="bg-white shadow rounded-lg p-6 space-y-4">
    <h1 class="text-2xl font-bold">Verify your email</h1>
    <p class="text-gray-600">We've sent a 6-digit verification code to your email. Please enter it below.</p>

    <form method="POST" action="/verify-otp" novalidate use:enhance={() => {
      return async ({ result, update }) => { onResult(result); await update(result); };
    }} class="space-y-3">
      <input type="hidden" name="userId" value={userId || ''} />
      <div>
        <label class="block text-sm font-medium mb-1" for="otp">Verification code</label>
        <input id="otp" name="otp" maxlength="6" minlength="6" inputmode="numeric" autocomplete="one-time-code" required bind:value={code} oninput={handleCodeInput} class="w-full border rounded px-3 py-2" />
      </div>
      {#if error}
        <div class="text-red-700 bg-red-50 border border-red-200 rounded px-3 py-2">{error}</div>
      {/if}
      <button type="submit" class="w-full bg-blue-600 text-white px-4 py-2 rounded">Verify</button>
    </form>

    <form method="POST" action="/resend-otp" use:enhance={() => {
      return async ({ result }) => { if (result.type === 'success') message = 'A new code has been sent to your email.'; };
    }} class="mt-2">
      <input type="hidden" name="userId" value={userId || ''} />
      <button type="submit" class="w-full bg-gray-600 text-white px-4 py-2 rounded">Resend code</button>
    </form>

    {#if message}
      <div class="text-green-700 bg-green-50 border border-green-200 rounded px-3 py-2">{message}</div>
    {/if}
  </div>
</div>
