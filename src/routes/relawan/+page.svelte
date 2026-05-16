<script>
	import { db, auth } from '$lib/firebase.js';
	import { collection, getDocs } from 'firebase/firestore';
	import { onMount } from 'svelte';

	let kegiatanList = $state([]);
	let loading = $state(true);
	let filter = $state('Semua');
	let currentUser = $state(null);

	const kategoriColor = {
		Sosial: 'bg-[#185FA5]/10 text-[#185FA5] border-[#185FA5]/20',
		Bencana: 'bg-red-50 text-red-600 border-red-100',
		Lingkungan: 'bg-[#1D9E75]/10 text-[#1D9E75] border-[#1D9E75]/20',
		Pendidikan: 'bg-purple-50 text-purple-600 border-purple-100',
		Kesehatan: 'bg-pink-50 text-pink-600 border-pink-100'
	};

	const kategoriIcon = {
		Sosial: '🤝',
		Bencana: '🆘',
		Lingkungan: '🌿',
		Pendidikan: '📚',
		Kesehatan: '❤️'
	};

	onMount(async () => {
		currentUser = auth.currentUser;
		try {
			const snapshot = await getDocs(collection(db, 'relawan'));
			kegiatanList = snapshot.docs.map((doc) => ({ id: doc.id, ...doc.data() }));
		} catch (e) {
			console.error(e);
		}
		loading = false;
	});

	let filtered = $derived(
		filter === 'Semua' ? kegiatanList : kegiatanList.filter((k) => k.kategori === filter)
	);
</script>

<svelte:head><title>Relawan & Sosial - KomunitasKu</title></svelte:head>

<div class="bg-[#085041] text-white">
	<div class="mx-auto max-w-5xl px-6 py-12">
		<div class="flex flex-col items-start justify-between gap-4 md:flex-row md:items-end">
			<div>
				<p class="mb-2 text-sm font-semibold tracking-widest text-[#D85A30] uppercase">Komunitas</p>
				<h1 class="font-display text-4xl font-black">Kegiatan Relawan</h1>
				<p class="mt-2 text-[#E1F5EE]/70">Bergabung dan berkontribusi untuk komunitas</p>
			</div>
			{#if currentUser}
				<a
					href="/relawan/buat"
					class="flex-shrink-0 rounded-full bg-[#D85A30] px-6 py-3 font-bold text-white shadow-lg transition hover:bg-white hover:text-[#085041]"
				>
					+ Buat Kegiatan
				</a>
			{:else}
				<a
					href="/login"
					class="flex-shrink-0 rounded-full border border-white/30 bg-white/20 px-6 py-3 font-bold text-white transition hover:bg-white hover:text-[#085041]"
				>
					🔑 Login untuk Bergabung
				</a>
			{/if}
		</div>
	</div>
</div>

<div class="mx-auto max-w-5xl px-6 py-8">
	<div class="mb-8 flex flex-wrap gap-2">
		{#each ['Semua', 'Sosial', 'Bencana', 'Lingkungan', 'Pendidikan', 'Kesehatan'] as f}
			<button
				onclick={() => (filter = f)}
				class="rounded-full border px-4 py-2 text-sm font-semibold transition
          {filter === f
					? 'border-[#085041] bg-[#085041] text-white'
					: 'border-gray-200 bg-white text-gray-600 hover:border-[#1D9E75] hover:bg-[#E1F5EE] hover:text-[#085041]'}"
			>
				{f !== 'Semua' ? kategoriIcon[f] : '📋'}
				{f}
			</button>
		{/each}
	</div>

	{#if loading}
		<div class="py-20 text-center">
			<div
				class="mx-auto mb-4 h-12 w-12 animate-spin rounded-full border-4 border-[#D85A30] border-t-transparent"
			></div>
			<p class="text-gray-400">Memuat kegiatan...</p>
		</div>
	{:else if filtered.length === 0}
		<div class="py-20 text-center">
			<p class="mb-4 text-5xl">📭</p>
			<p class="font-medium text-gray-400">Belum ada kegiatan.</p>
			{#if currentUser}
				<a
					href="/relawan/buat"
					class="mt-4 inline-block rounded-full bg-[#D85A30] px-6 py-2.5 text-sm font-bold text-white transition hover:bg-[#085041]"
					>Buat Kegiatan Pertama</a
				>
			{:else}
				<a
					href="/login"
					class="mt-4 inline-block rounded-full bg-[#1D9E75] px-6 py-2.5 text-sm font-bold text-white transition hover:bg-[#085041]"
					>Login untuk Membuat Kegiatan</a
				>
			{/if}
		</div>
	{:else}
		<div class="grid gap-4 md:grid-cols-2">
			{#each filtered as kegiatan}
				<div
					class="rounded-2xl border border-gray-100 bg-white p-6 shadow-sm transition hover:border-[#D85A30]/30 hover:shadow-md"
				>
					<div class="mb-3 flex items-start justify-between">
						<div class="flex h-10 w-10 items-center justify-center rounded-xl bg-[#FFF3E8] text-xl">
							{kategoriIcon[kegiatan.kategori] || '🤝'}
						</div>
						<span
							class="rounded-full border px-2.5 py-1 text-xs font-semibold {kategoriColor[
								kegiatan.kategori
							] || 'bg-gray-100 text-gray-600'}"
						>
							{kegiatan.kategori}
						</span>
					</div>
					<h2 class="mb-1 font-bold text-gray-800">{kegiatan.nama}</h2>
					<p class="mb-2 text-xs text-gray-400">📅 {kegiatan.tanggal} · 📍 {kegiatan.lokasi}</p>
					<p class="mb-4 line-clamp-2 text-sm text-gray-600">{kegiatan.deskripsi}</p>
					<div class="flex gap-3 border-t border-gray-100 pt-3 text-xs">
						<span class="font-semibold text-[#185FA5]">👥 {kegiatan.relawanDibutuhkan} relawan</span
						>
						{#if kegiatan.targetDana > 0}
							<span class="font-semibold text-[#D85A30]"
								>💰 Rp{Number(kegiatan.targetDana).toLocaleString('id-ID')}</span
							>
						{/if}
					</div>
				</div>
			{/each}
		</div>
	{/if}
</div>
