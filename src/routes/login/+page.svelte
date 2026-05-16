<script>
	import { auth } from '$lib/firebase.js';
	import { signInWithEmailAndPassword, createUserWithEmailAndPassword } from 'firebase/auth';
	import { goto } from '$app/navigation';

	let email = $state('');
	let password = $state('');
	let isRegister = $state(false);
	let error = $state('');
	let loading = $state(false);

	async function handleSubmit() {
		error = '';
		loading = true;
		try {
			if (isRegister) {
				await createUserWithEmailAndPassword(auth, email, password);
			} else {
				await signInWithEmailAndPassword(auth, email, password);
			}
			goto('/');
		} catch (e) {
			if (e.code === 'auth/user-not-found') error = 'Akun tidak ditemukan.';
			else if (e.code === 'auth/wrong-password') error = 'Password salah!';
			else if (e.code === 'auth/email-already-in-use') error = 'Email sudah terdaftar.';
			else if (e.code === 'auth/weak-password') error = 'Password minimal 6 karakter!';
			else error = e.message;
		}
		loading = false;
	}
</script>

<svelte:head><title>{isRegister ? 'Daftar' : 'Login'} - KomunitasKu</title></svelte:head>

<div class="flex min-h-screen items-center justify-center bg-[#085041] px-4">
	<div class="w-full max-w-md">
		<div class="mb-8 text-center">
			<div class="mb-4 inline-flex items-center gap-2">
				<span class="flex h-10 w-10 items-center justify-center rounded-full bg-[#1D9E75]">
					<span class="h-4 w-4 rounded-full bg-white"></span>
				</span>
				<span class="font-display text-2xl font-bold text-white">KomunitasKu</span>
			</div>
			<p class="text-sm text-[#E1F5EE]/60">Platform komunitas digital Indonesia</p>
		</div>

		<div class="rounded-3xl bg-white p-8 shadow-2xl">
			<h1 class="font-display mb-1 text-2xl font-black text-[#085041]">
				{isRegister ? 'Buat Akun Baru' : 'Selamat Datang'}
			</h1>
			<p class="mb-6 text-sm text-gray-400">
				{isRegister ? 'Bergabung dengan komunitas kami' : 'Masuk ke akun KomunitasKu kamu'}
			</p>

			{#if error}
				<div
					class="mb-5 rounded-2xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-600"
				>
					⚠️ {error}
				</div>
			{/if}

			<div class="flex flex-col gap-4">
				<div>
					<label class="mb-1.5 block text-xs font-bold tracking-wider text-gray-500 uppercase"
						>Email</label
					>
					<input
						type="email"
						bind:value={email}
						placeholder="nama@email.com"
						class="w-full rounded-2xl border border-gray-200 bg-gray-50 px-4 py-3 text-sm transition focus:bg-white focus:ring-2 focus:ring-[#1D9E75] focus:outline-none"
					/>
				</div>
				<div>
					<label class="mb-1.5 block text-xs font-bold tracking-wider text-gray-500 uppercase"
						>Password</label
					>
					<input
						type="password"
						bind:value={password}
						placeholder="Minimal 6 karakter"
						class="w-full rounded-2xl border border-gray-200 bg-gray-50 px-4 py-3 text-sm transition focus:bg-white focus:ring-2 focus:ring-[#1D9E75] focus:outline-none"
					/>
				</div>
				<button
					onclick={handleSubmit}
					disabled={loading}
					class="mt-1 w-full rounded-2xl bg-[#1D9E75] py-3.5 font-bold text-white transition hover:bg-[#085041] disabled:opacity-50"
				>
					{loading ? '⏳ Memproses...' : isRegister ? '🚀 Daftar Sekarang' : '🔑 Masuk'}
				</button>
			</div>

			<p class="mt-5 text-center text-sm text-gray-400">
				{isRegister ? 'Sudah punya akun?' : 'Belum punya akun?'}
				<button
					onclick={() => {
						isRegister = !isRegister;
						error = '';
					}}
					class="ml-1 font-bold text-[#1D9E75] hover:underline"
				>
					{isRegister ? 'Login' : 'Daftar gratis'}
				</button>
			</p>
		</div>
	</div>
</div>
