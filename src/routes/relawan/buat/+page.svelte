<script>
	import { db, auth } from '$lib/firebase.js';
	import { collection, addDoc, serverTimestamp } from 'firebase/firestore';
	import { onMount } from 'svelte';
	import { goto } from '$app/navigation';
	import { onAuthStateChanged } from 'firebase/auth';

	let nama = $state('');
	let deskripsi = $state('');
	let tanggal = $state('');
	let lokasi = $state('');
	let kategori = $state('Sosial');
	let relawanDibutuhkan = $state(0);
	let targetDana = $state(0);
	let loading = $state(false);
	let error = $state('');
	let checkingAuth = $state(true);

	const kategoriList = ['Sosial', 'Bencana', 'Lingkungan', 'Pendidikan', 'Kesehatan'];
	const kategoriIcon = {
		Sosial: '🤝',
		Bencana: '🆘',
		Lingkungan: '🌿',
		Pendidikan: '📚',
		Kesehatan: '❤️'
	};

	onMount(() => {
		onAuthStateChanged(auth, (u) => {
			if (!u) {
				goto('/login');
			} else {
				checkingAuth = false;
			}
		});
	});

	async function handleSubmit() {
		if (!auth.currentUser) {
			goto('/login');
			return;
		}
		if (!nama || !deskripsi || !tanggal || !lokasi) {
			error = 'Semua field wajib diisi!';
			return;
		}
		loading = true;
		error = '';
		try {
			await addDoc(collection(db, 'relawan'), {
				nama,
				deskripsi,
				tanggal,
				lokasi,
				kategori,
				relawanDibutuhkan: Number(relawanDibutuhkan),
				targetDana: Number(targetDana),
				email: auth.currentUser.email,
				createdAt: serverTimestamp()
			});
			goto('/relawan');
		} catch (e) {
			error = e.message;
		}
		loading = false;
	}
</script>

<svelte:head><title>Buat Kegiatan - KomunitasKu</title></svelte:head>

{#if checkingAuth}
	<div class="flex min-h-screen items-center justify-center">
		<div
			class="h-10 w-10 animate-spin rounded-full border-4 border-[#1D9E75] border-t-transparent"
		></div>
	</div>
{:else}
	<div class="min-h-screen bg-gray-50">
		<div class="bg-[#085041] px-6 py-10 text-white">
			<div class="mx-auto max-w-2xl">
				<a
					href="/relawan"
					class="mb-3 inline-flex items-center gap-1 text-sm text-[#1D9E75] hover:text-white"
					>← Kembali</a
				>
				<h1 class="font-display text-3xl font-black">Buat Kegiatan Baru</h1>
				<p class="mt-1 text-sm text-[#E1F5EE]/70">
					Galang relawan dan dana untuk kegiatan sosialmu
				</p>
			</div>
		</div>

		<div class="mx-auto max-w-2xl px-6 py-8">
			{#if error}
				<div
					class="mb-6 rounded-2xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-600"
				>
					⚠️ {error}
				</div>
			{/if}

			<div class="flex flex-col gap-6 rounded-3xl border border-gray-100 bg-white p-8 shadow-sm">
				<div>
					<label class="mb-3 block text-xs font-bold tracking-wider text-gray-500 uppercase"
						>Kategori *</label
					>
					<div class="flex flex-wrap gap-2">
						{#each kategoriList as k}
							<button
								type="button"
								onclick={() => (kategori = k)}
								class="rounded-full border px-4 py-2 text-sm font-semibold transition
                  {kategori === k
									? 'border-[#1D9E75] bg-[#1D9E75] text-white'
									: 'border-gray-200 bg-white text-gray-600 hover:bg-gray-50'}"
							>
								{kategoriIcon[k]}
								{k}
							</button>
						{/each}
					</div>
				</div>
				<div>
					<label class="mb-2 block text-xs font-bold tracking-wider text-gray-500 uppercase"
						>Nama Kegiatan *</label
					>
					<input
						bind:value={nama}
						type="text"
						placeholder="Contoh: Kerja Bakti Bersih Sungai"
						class="w-full rounded-2xl border border-gray-200 bg-gray-50 px-4 py-3 text-sm transition focus:bg-white focus:ring-2 focus:ring-[#1D9E75] focus:outline-none"
					/>
				</div>
				<div class="grid grid-cols-2 gap-4">
					<div>
						<label class="mb-2 block text-xs font-bold tracking-wider text-gray-500 uppercase"
							>Tanggal *</label
						>
						<input
							bind:value={tanggal}
							type="date"
							class="w-full rounded-2xl border border-gray-200 bg-gray-50 px-4 py-3 text-sm transition focus:bg-white focus:ring-2 focus:ring-[#1D9E75] focus:outline-none"
						/>
					</div>
					<div>
						<label class="mb-2 block text-xs font-bold tracking-wider text-gray-500 uppercase"
							>Lokasi *</label
						>
						<input
							bind:value={lokasi}
							type="text"
							placeholder="Balai Desa..."
							class="w-full rounded-2xl border border-gray-200 bg-gray-50 px-4 py-3 text-sm transition focus:bg-white focus:ring-2 focus:ring-[#1D9E75] focus:outline-none"
						/>
					</div>
				</div>
				<div>
					<label class="mb-2 block text-xs font-bold tracking-wider text-gray-500 uppercase"
						>Deskripsi *</label
					>
					<textarea
						bind:value={deskripsi}
						rows="3"
						placeholder="Jelaskan kegiatan ini..."
						class="w-full resize-none rounded-2xl border border-gray-200 bg-gray-50 px-4 py-3 text-sm transition focus:bg-white focus:ring-2 focus:ring-[#1D9E75] focus:outline-none"
					></textarea>
				</div>
				<div class="grid grid-cols-2 gap-4">
					<div>
						<label class="mb-2 block text-xs font-bold tracking-wider text-gray-500 uppercase"
							>Jumlah Relawan</label
						>
						<input
							bind:value={relawanDibutuhkan}
							type="number"
							min="0"
							class="w-full rounded-2xl border border-gray-200 bg-gray-50 px-4 py-3 text-sm transition focus:bg-white focus:ring-2 focus:ring-[#1D9E75] focus:outline-none"
						/>
					</div>
					<div>
						<label class="mb-2 block text-xs font-bold tracking-wider text-gray-500 uppercase"
							>Target Dana (Rp)</label
						>
						<input
							bind:value={targetDana}
							type="number"
							min="0"
							placeholder="0 jika tidak ada"
							class="w-full rounded-2xl border border-gray-200 bg-gray-50 px-4 py-3 text-sm transition focus:bg-white focus:ring-2 focus:ring-[#1D9E75] focus:outline-none"
						/>
					</div>
				</div>
				<button
					onclick={handleSubmit}
					disabled={loading}
					class="flex w-full items-center justify-center gap-2 rounded-2xl bg-[#1D9E75] py-3.5 font-bold text-white transition hover:bg-[#085041] disabled:opacity-50"
				>
					{#if loading}
						<div
							class="h-5 w-5 animate-spin rounded-full border-2 border-white border-t-transparent"
						></div>
						Menyimpan...
					{:else}
						🚀 Buat Kegiatan
					{/if}
				</button>
			</div>
		</div>
	</div>
{/if}
