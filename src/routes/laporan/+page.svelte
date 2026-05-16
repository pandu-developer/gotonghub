<script>
	import { db, auth } from '$lib/firebase.js';
	import { collection, getDocs } from 'firebase/firestore';
	import { onAuthStateChanged } from 'firebase/auth';
	import { onMount } from 'svelte';

	let laporanList = $state([]);
	let loading = $state(true);
	let filter = $state('Semua');
	let currentUser = $state(null);

	const statusColor = {
		Menunggu: 'bg-[#BA7517]/10 text-[#BA7517] border-[#BA7517]/20',
		Diproses: 'bg-[#185FA5]/10 text-[#185FA5] border-[#185FA5]/20',
		Selesai: 'bg-[#1D9E75]/10 text-[#1D9E75] border-[#1D9E75]/20'
	};

	const statusDot = {
		Menunggu: 'bg-[#BA7517]',
		Diproses: 'bg-[#185FA5]',
		Selesai: 'bg-[#1D9E75]'
	};

	onMount(async () => {
		onAuthStateChanged(auth, (u) => {
			currentUser = u;
		});
		try {
			const snapshot = await getDocs(collection(db, 'laporan'));
			laporanList = snapshot.docs.map((doc) => ({ id: doc.id, ...doc.data() }));
		} catch (e) {
			console.error('Error:', e);
		}
		loading = false;
	});

	let filtered = $derived(
		filter === 'Semua' ? laporanList : laporanList.filter((l) => l.status === filter)
	);
</script>

<svelte:head><title>Laporan Infrastruktur - KomunitasKu</title></svelte:head>

<div class="bg-[#085041] text-white">
	<div class="mx-auto max-w-5xl px-6 py-12">
		<div class="flex flex-col items-start justify-between gap-4 md:flex-row md:items-end">
			<div>
				<p class="mb-2 text-sm font-semibold tracking-widest text-[#1D9E75] uppercase">
					Infrastruktur
				</p>
				<h1 class="font-display text-4xl font-black">Laporan Warga</h1>
				<p class="mt-2 text-[#E1F5EE]/70">Pantau dan laporkan kerusakan fasilitas umum</p>
			</div>
			{#if currentUser}
				<a
					href="/laporan/buat"
					class="flex-shrink-0 rounded-full bg-[#1D9E75] px-6 py-3 font-bold text-white shadow-lg transition hover:bg-white hover:text-[#085041]"
				>
					+ Buat Laporan
				</a>
			{:else}
				<a
					href="/login"
					class="flex-shrink-0 rounded-full border border-white/30 bg-white/20 px-6 py-3 font-bold text-white transition hover:bg-white hover:text-[#085041]"
				>
					🔑 Login untuk Melapor
				</a>
			{/if}
		</div>
	</div>
</div>

<div class="mx-auto max-w-5xl px-6 py-8">
	<!-- Filter -->
	<div class="mb-8 flex flex-wrap gap-2">
		{#each ['Semua', 'Menunggu', 'Diproses', 'Selesai'] as f}
			<button
				onclick={() => (filter = f)}
				class="rounded-full border px-4 py-2 text-sm font-semibold transition
          {filter === f
					? 'border-[#085041] bg-[#085041] text-white'
					: 'border-gray-200 bg-white text-gray-600 hover:border-[#1D9E75] hover:bg-[#E1F5EE] hover:text-[#085041]'}"
			>
				{f}
				{#if f !== 'Semua'}
					<span class="ml-1 opacity-60">({laporanList.filter((l) => l.status === f).length})</span>
				{/if}
			</button>
		{/each}
	</div>

	{#if loading}
		<div class="py-20 text-center">
			<div
				class="mx-auto mb-4 h-12 w-12 animate-spin rounded-full border-4 border-[#1D9E75] border-t-transparent"
			></div>
			<p class="text-gray-400">Memuat laporan...</p>
		</div>
	{:else if filtered.length === 0}
		<div class="py-20 text-center">
			<p class="mb-4 text-5xl">📭</p>
			<p class="font-medium text-gray-400">Belum ada laporan.</p>
			{#if currentUser}
				<a
					href="/laporan/buat"
					class="mt-4 inline-block rounded-full bg-[#1D9E75] px-6 py-2.5 text-sm font-bold text-white transition hover:bg-[#085041]"
					>Buat Laporan Pertama</a
				>
			{:else}
				<a
					href="/login"
					class="mt-4 inline-block rounded-full bg-[#1D9E75] px-6 py-2.5 text-sm font-bold text-white transition hover:bg-[#085041]"
					>Login untuk Melapor</a
				>
			{/if}
		</div>
	{:else}
		<div class="grid gap-5">
			{#each filtered as laporan}
				<div
					class="overflow-hidden rounded-2xl border border-gray-100 bg-white shadow-sm transition hover:border-[#1D9E75]/30 hover:shadow-md"
				>
					<!-- Foto Sebelum & Sesudah -->
					{#if laporan.fotoUrl || laporan.fotoSesudah}
						<div class="flex gap-0">
							{#if laporan.fotoUrl}
								<div class="relative flex-1">
									<img src={laporan.fotoUrl} alt="sebelum" class="h-44 w-full object-cover" />
									<span
										class="absolute bottom-2 left-2 rounded-full bg-[#BA7517] px-2 py-0.5 text-xs font-semibold text-white"
										>Sebelum</span
									>
								</div>
							{/if}
							{#if laporan.fotoSesudah}
								<div class="relative flex-1">
									<img src={laporan.fotoSesudah} alt="sesudah" class="h-44 w-full object-cover" />
									<span
										class="absolute bottom-2 left-2 rounded-full bg-[#1D9E75] px-2 py-0.5 text-xs font-semibold text-white"
										>Sesudah</span
									>
								</div>
							{/if}
						</div>
					{/if}

					<div class="p-5">
						<!-- Header -->
						<div class="mb-2 flex flex-wrap items-start justify-between gap-2">
							<h2 class="text-base font-bold text-gray-800">{laporan.judul}</h2>
							<span
								class="flex flex-shrink-0 items-center gap-1.5 rounded-full border px-2.5 py-1 text-xs font-semibold {statusColor[
									laporan.status
								] || 'bg-gray-100 text-gray-600'}"
							>
								<span class="h-1.5 w-1.5 rounded-full {statusDot[laporan.status] || 'bg-gray-400'}"
								></span>
								{laporan.status}
							</span>
						</div>

						<p class="mb-2 text-xs text-gray-400">📍 {laporan.lokasi}</p>
						<p class="mb-3 text-sm text-gray-600">{laporan.deskripsi}</p>

						<!-- Info tambahan dari admin -->
						{#if laporan.danaDigunakan || laporan.catatanAdmin}
							<div class="mt-3 flex flex-col gap-2 border-t border-gray-100 pt-3">
								{#if laporan.danaDigunakan}
									<div class="flex items-center gap-2 text-sm">
										<span
											class="flex h-6 w-6 items-center justify-center rounded-lg bg-[#1D9E75]/10 text-xs"
											>💰</span
										>
										<span class="text-gray-500">Dana digunakan:</span>
										<span class="font-bold text-[#1D9E75]"
											>Rp{Number(laporan.danaDigunakan).toLocaleString('id-ID')}</span
										>
									</div>
								{/if}
								{#if laporan.catatanAdmin}
									<div class="flex items-start gap-2 text-sm">
										<span
											class="flex h-6 w-6 flex-shrink-0 items-center justify-center rounded-lg bg-[#185FA5]/10 text-xs"
											>📝</span
										>
										<div>
											<span class="text-xs text-gray-400">Catatan admin:</span>
											<p class="text-sm text-gray-600">{laporan.catatanAdmin}</p>
										</div>
									</div>
								{/if}
							</div>
						{/if}

						<p class="mt-3 text-xs text-gray-300">👤 {laporan.email}</p>
					</div>
				</div>
			{/each}
		</div>
	{/if}
</div>
