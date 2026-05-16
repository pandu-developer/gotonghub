<script>
	import { user } from '$lib/stores.js';
	import { auth } from '$lib/firebase.js';
	import { isAdmin } from '$lib/authHelper.js';
	import { signOut, onAuthStateChanged } from 'firebase/auth';
	import { onMount } from 'svelte';

	let adminUser = $state(false);
	let menuOpen = $state(false);

	onMount(() => {
		onAuthStateChanged(auth, async (u) => {
			user.set(u);
			adminUser = u ? await isAdmin(u.email) : false;
		});
	});

	async function logout() {
		await signOut(auth);
		user.set(null);
		adminUser = false;
	}
</script>

<nav class="sticky top-0 z-40 border-b border-gray-100 bg-white shadow-sm">
	<div class="mx-auto flex max-w-6xl items-center justify-between px-6 py-3">
		<a href="/" class="flex items-center gap-2">
			<span class="flex h-8 w-8 items-center justify-center rounded-full bg-[#1D9E75]">
				<span class="h-3 w-3 rounded-full bg-white"></span>
			</span>
			<span class="font-display text-xl font-bold text-[#085041]">GotongHub</span>
		</a>

		<div class="hidden items-center gap-1 md:flex">
			<a
				href="/laporan"
				class="rounded-full px-4 py-2 text-sm font-medium text-gray-600 transition hover:bg-[#E1F5EE] hover:text-[#085041]"
				>Laporan</a
			>
			<a
				href="/relawan"
				class="rounded-full px-4 py-2 text-sm font-medium text-gray-600 transition hover:bg-[#E1F5EE] hover:text-[#085041]"
				>Relawan</a
			>
			{#if adminUser}
				<a
					href="/admin"
					class="rounded-full bg-[#BA7517]/10 px-4 py-2 text-sm font-semibold text-[#BA7517] transition hover:bg-[#BA7517]/20"
					>⚙️ Admin</a
				>
			{/if}
			{#if $user}
				<div class="ml-2 flex items-center gap-2">
					<span
						class="max-w-[150px] truncate rounded-full bg-gray-100 px-3 py-1.5 text-xs text-gray-600"
						>{$user.email}</span
					>
					<button
						onclick={logout}
						class="rounded-full bg-red-500 px-4 py-1.5 text-sm font-medium text-white transition hover:bg-red-600"
						>Logout</button
					>
				</div>
			{:else}
				<a
					href="/login"
					class="ml-2 rounded-full bg-[#1D9E75] px-5 py-2 text-sm font-semibold text-white transition hover:bg-[#085041]"
					>+ Buat Laporan</a
				>
			{/if}
		</div>

		<button
			onclick={() => (menuOpen = !menuOpen)}
			class="rounded-lg p-2 text-gray-600 hover:bg-gray-100 md:hidden"
		>
			{menuOpen ? '✕' : '☰'}
		</button>
	</div>

	{#if menuOpen}
		<div class="flex flex-col gap-2 border-t border-gray-100 bg-white px-6 py-4 md:hidden">
			<a
				href="/laporan"
				onclick={() => (menuOpen = false)}
				class="rounded-xl px-4 py-2 font-medium text-gray-600 hover:bg-[#E1F5EE]">Laporan</a
			>
			<a
				href="/relawan"
				onclick={() => (menuOpen = false)}
				class="rounded-xl px-4 py-2 font-medium text-gray-600 hover:bg-[#E1F5EE]">Relawan</a
			>
			{#if adminUser}
				<a
					href="/admin"
					onclick={() => (menuOpen = false)}
					class="rounded-xl bg-[#BA7517]/10 px-4 py-2 font-semibold text-[#BA7517]">⚙️ Admin</a
				>
			{/if}
			{#if $user}
				<span class="px-4 text-xs text-gray-400">{$user.email}</span>
				<button
					onclick={logout}
					class="rounded-xl bg-red-500 px-4 py-2 text-left font-medium text-white">Logout</button
				>
			{:else}
				<a
					href="/login"
					class="rounded-xl bg-[#1D9E75] px-4 py-2 text-center font-semibold text-white"
					>+ Buat Laporan</a
				>
			{/if}
		</div>
	{/if}
</nav>
