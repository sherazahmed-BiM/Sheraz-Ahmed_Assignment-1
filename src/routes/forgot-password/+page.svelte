<script lang="ts">
  import { enhance } from '$app/forms';
  let info: string | null = null;
  let error: string | null = null;
</script>

<div class="max-w-md mx-auto py-12 px-4">
  <div class="bg-white shadow rounded-lg p-6 space-y-4">
    <h1 class="text-2xl font-bold">Forgot password</h1>
    <p class="text-gray-600">Enter your account email. If it exists, we'll send a verification code.</p>

    <form method="POST" use:enhance={() => {
      return async ({ result, update }) => {
        if (result.type === 'success') {
          const data: any = result.data;
          if (data?.userId) {
            localStorage.setItem('pw_reset_user_id', data.userId);
            window.location.href = `/forgot-password/verify?userId=${encodeURIComponent(data.userId)}`;
            return;
          }
          info = 'If the email exists, a code has been sent.';
        } else if (result.type === 'failure') {
          const data: any = (result as any).data;
          error = data?.error || 'Request failed';
        }
        await update(result);
      };
    }} class="space-y-3">
      <div>
        <label class="block text-sm font-medium mb-1" for="email">Email</label>
        <input id="email" name="email" type="email" required class="w-full border rounded px-3 py-2" />
      </div>
      {#if error}
        <div class="text-red-700 bg-red-50 border border-red-200 rounded px-3 py-2">{error}</div>
      {/if}
      {#if info}
        <div class="text-green-700 bg-green-50 border border-green-200 rounded px-3 py-2">{info}</div>
      {/if}
      <button type="submit" class="w-full bg-blue-600 text-white px-4 py-2 rounded">Send code</button>
    </form>
  </div>
</div>


