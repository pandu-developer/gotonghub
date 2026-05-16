<script>
	import { db, auth } from '$lib/firebase.js';
	import { collection, addDoc, serverTimestamp } from 'firebase/firestore';
	import { onMount } from 'svelte';
	import { goto } from '$app/navigation';
	import { onAuthStateChanged } from 'firebase/auth';

	let judul = $state('');
	let lokasi = $state('');
	let deskripsi = $state('');
	let preview = $state('');
	let fotoBase64 = $state('');
	let loading = $state(false);
	let error = $state('');
	let checkingAuth = $state(true);

	onMount(() => {
		onAuthStateChanged(auth, (u) => {
			if (!u) {
				goto('/login');
			} else {
				checkingAuth = false;
			}
		});
	});

	function handleFoto(e) {
		const file = e.target.files[0];
		if (!file) return;
		if (file.size > 1 * 1024 * 1024) {
			error = 'Ukuran foto maksimal 1MB!';
			return;
		}
		if (!file.type.startsWith('image/')) {
			error = 'File harus berupa gambar!';
			return;
		}
		error = '';
		preview = URL.createObjectURL(file);
		const reader = new FileReader();
		reader.onload = (ev) => {
			fotoBase64 = ev.target.result;
		};
		reader.readAsDataURL(file);
	}

	function hapusFoto() {
		preview = '';
		fotoBase64 = '';
	}

	async function handleSubmit() {
		if (!auth.currentUser) {
			goto('/login');
			return;
		}
		if (!judul || !lokasi || !deskripsi) {
			error = 'Semua field wajib diisi!';
			return;
		}
		loading = true;
		error = '';
		try {
			await addDoc(collection(db, 'laporan'), {
				judul,
				lokasi,
				deskripsi,
				fotoUrl: fotoBase64,
				status: 'Menunggu',
				email: auth.currentUser.email,
				createdAt: serverTimestamp()
			});
			goto('/laporan');
		} catch (e) {
			error = 'Gagal mengirim: ' + e.message;
		}
		loading = false;
	}
</script>

<svelte:head><title>Buat Laporan - KomunitasKu</title></svelte:head>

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
					href="/laporan"
					class="mb-3 inline-flex items-center gap-1 text-sm text-[#1D9E75] hover:text-white"
					>← Kembali</a
				>
				<h1 class="font-display text-3xl font-black">Buat Laporan Baru</h1>
				<p class="mt-1 text-sm text-[#E1F5EE]/70">Laporkan kerusakan infrastruktur di sekitarmu</p>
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
					<label class="mb-1.5 block text-xs font-bold tracking-wider text-gray-500 uppercase"
						>Judul Laporan *</label
					>
					<input
						bind:value={judul}
						type="text"
						placeholder="Contoh: Jalan Berlubang di RT 03"
						class="w-full rounded-2xl border border-gray-200 bg-gray-50 px-4 py-3 text-sm transition focus:bg-white focus:ring-2 focus:ring-[#1D9E75] focus:outline-none"
					/>
				</div>
				<div>
					<label class="mb-1.5 block text-xs font-bold tracking-wider text-gray-500 uppercase"
						>Lokasi *</label
					>
					<input
						bind:value={lokasi}
						type="text"
						placeholder="Contoh: Jl. Merdeka No. 5, RT 03 RW 02"
						class="w-full rounded-2xl border border-gray-200 bg-gray-50 px-4 py-3 text-sm transition focus:bg-white focus:ring-2 focus:ring-[#1D9E75] focus:outline-none"
					/>
				</div>
				<div>
					<label class="mb-1.5 block text-xs font-bold tracking-wider text-gray-500 uppercase"
						>Deskripsi *</label
					>
					<textarea
						bind:value={deskripsi}
						rows="4"
						placeholder="Jelaskan kondisi kerusakan secara detail..."
						class="w-full resize-none rounded-2xl border border-gray-200 bg-gray-50 px-4 py-3 text-sm transition focus:bg-white focus:ring-2 focus:ring-[#1D9E75] focus:outline-none"
					></textarea>
				</div>
				<div>
					<label class="mb-1.5 block text-xs font-bold tracking-wider text-gray-500 uppercase">
						Foto <span class="font-normal tracking-normal text-gray-300 normal-case"
							>(opsional, maks 1MB)</span
						>
					</label>
					{#if preview}
						<div class="relative mb-3">
							<img
								src={preview}
								alt="preview"
								class="h-52 w-full rounded-2xl border border-gray-200 object-cover"
							/>
							<button
								onclick={hapusFoto}
								class="absolute top-2 right-2 flex h-8 w-8 items-center justify-center rounded-full bg-red-500 text-sm text-white shadow transition hover:bg-red-600"
								>✕</button
							>
						</div>
						<label
							class="flex cursor-pointer items-center justify-center gap-2 rounded-2xl border border-gray-200 p-3 text-sm text-gray-500 transition hover:bg-gray-50"
						>
							🔄 Ganti Foto
							<input type="file" accept="image/*" onchange={handleFoto} class="hidden" />
						</label>
					{:else}
						<label
							class="group flex cursor-pointer flex-col items-center justify-center gap-3 rounded-2xl border-2 border-dashed border-gray-200 p-10 transition hover:border-[#1D9E75] hover:bg-[#E1F5EE]/30"
						>
							<div
								class="flex h-14 w-14 items-center justify-center rounded-2xl bg-[#E1F5EE] text-3xl transition group-hover:bg-[#1D9E75]/20"
							>
								📸
							</div>
							<div class="text-center">
								<p
									class="text-sm font-semibold text-gray-600 transition group-hover:text-[#085041]"
								>
									Klik untuk upload foto
								</p>
								<p class="mt-1 text-xs text-gray-400">JPG, PNG — Maks 1MB</p>
							</div>
							<input type="file" accept="image/*" onchange={handleFoto} class="hidden" />
						</label>
					{/if}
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
						🗺 Kirim Laporan
					{/if}
				</button>
			</div>
		</div>
	</div>
{/if}
