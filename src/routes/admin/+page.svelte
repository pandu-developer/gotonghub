<script>
	import { onMount } from 'svelte';
	import { auth, db } from '$lib/firebase.js';
	import { isAdmin } from '$lib/authHelper.js';
	import { onAuthStateChanged } from 'firebase/auth';
	import {
		collection,
		getDocs,
		orderBy,
		query,
		doc,
		updateDoc,
		deleteDoc
	} from 'firebase/firestore';
	import { goto } from '$app/navigation';

	let authorized = $state(false);
	let loadingAuth = $state(true);
	let activeTab = $state('laporan');
	let laporanList = $state([]);
	let relawanList = $state([]);
	let loadingData = $state(false);

	// Modal edit
	let showModal = $state(false);
	let editingLaporan = $state(null);
	let editDeskripsi = $state('');
	let editDanaDigunakan = $state('');
	let editCatatan = $state('');
	let editFotoSesudah = $state('');
	let editFotoSesudahPreview = $state('');
	let savingEdit = $state(false);

	const statusOptions = ['Menunggu', 'Diproses', 'Selesai'];

	const statusColor = {
		Menunggu: 'bg-[#BA7517]/10 text-[#BA7517]',
		Diproses: 'bg-[#185FA5]/10 text-[#185FA5]',
		Selesai: 'bg-[#1D9E75]/10 text-[#1D9E75]'
	};

	onMount(() => {
		onAuthStateChanged(auth, async (u) => {
			if (!u) {
				goto('/login');
				return;
			}
			const admin = await isAdmin(u.email);
			if (!admin) {
				goto('/');
				return;
			}
			authorized = true;
			loadingAuth = false;
			loadData();
		});
	});

	async function loadData() {
		loadingData = true;
		try {
			const qLaporan = query(collection(db, 'laporan'), orderBy('createdAt', 'desc'));
			const qRelawan = query(collection(db, 'relawan'), orderBy('createdAt', 'desc'));
			const [snapLaporan, snapRelawan] = await Promise.all([getDocs(qLaporan), getDocs(qRelawan)]);
			laporanList = snapLaporan.docs.map((d) => ({ id: d.id, ...d.data() }));
			relawanList = snapRelawan.docs.map((d) => ({ id: d.id, ...d.data() }));
		} catch (e) {
			console.error(e);
		}
		loadingData = false;
	}

	async function updateStatus(id, newStatus) {
		await updateDoc(doc(db, 'laporan', id), { status: newStatus });
		laporanList = laporanList.map((l) => (l.id === id ? { ...l, status: newStatus } : l));
	}

	async function deleteLaporan(id) {
		if (!confirm('Yakin hapus laporan ini?')) return;
		await deleteDoc(doc(db, 'laporan', id));
		laporanList = laporanList.filter((l) => l.id !== id);
	}

	async function deleteRelawan(id) {
		if (!confirm('Yakin hapus kegiatan ini?')) return;
		await deleteDoc(doc(db, 'relawan', id));
		relawanList = relawanList.filter((r) => r.id !== id);
	}

	// Buka modal edit
	function openEdit(laporan) {
		editingLaporan = laporan;
		editDeskripsi = laporan.deskripsi || '';
		editDanaDigunakan = laporan.danaDigunakan || '';
		editCatatan = laporan.catatanAdmin || '';
		editFotoSesudah = laporan.fotoSesudah || '';
		editFotoSesudahPreview = laporan.fotoSesudah || '';
		showModal = true;
	}

	function closeModal() {
		showModal = false;
		editingLaporan = null;
		editFotoSesudahPreview = '';
		editFotoSesudah = '';
	}

	function handleFotoSesudah(e) {
		const file = e.target.files[0];
		if (!file) return;
		if (file.size > 1 * 1024 * 1024) {
			alert('Foto maksimal 1MB!');
			return;
		}
		editFotoSesudahPreview = URL.createObjectURL(file);
		const reader = new FileReader();
		reader.onload = (ev) => {
			editFotoSesudah = ev.target.result;
		};
		reader.readAsDataURL(file);
	}

	async function saveEdit() {
		if (!editingLaporan) return;
		savingEdit = true;
		try {
			const updateData = {
				deskripsi: editDeskripsi,
				danaDigunakan: editDanaDigunakan,
				catatanAdmin: editCatatan
			};
			if (editFotoSesudah) updateData.fotoSesudah = editFotoSesudah;

			await updateDoc(doc(db, 'laporan', editingLaporan.id), updateData);
			laporanList = laporanList.map((l) =>
				l.id === editingLaporan.id ? { ...l, ...updateData } : l
			);
			closeModal();
		} catch (e) {
			alert('Gagal menyimpan: ' + e.message);
		}
		savingEdit = false;
	}

	let totalMenunggu = $derived(laporanList.filter((l) => l.status === 'Menunggu').length);
	let totalProses = $derived(laporanList.filter((l) => l.status === 'Diproses').length);
	let totalSelesai = $derived(laporanList.filter((l) => l.status === 'Selesai').length);
</script>

<svelte:head><title>Dashboard Admin - KomunitasKu</title></svelte:head>

{#if loadingAuth}
	<div class="flex min-h-screen items-center justify-center bg-gray-50">
		<div class="text-center">
			<div
				class="mx-auto mb-4 h-12 w-12 animate-spin rounded-full border-4 border-[#1D9E75] border-t-transparent"
			></div>
			<p class="text-gray-400">Memeriksa akses...</p>
		</div>
	</div>
{:else if authorized}
	<!-- Modal Edit -->
	{#if showModal && editingLaporan}
		<div
			class="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4 backdrop-blur-sm"
		>
			<div class="max-h-[90vh] w-full max-w-lg overflow-y-auto rounded-3xl bg-white shadow-2xl">
				<!-- Modal Header -->
				<div class="rounded-t-3xl bg-[#085041] px-6 py-5 text-white">
					<div class="flex items-start justify-between">
						<div>
							<p class="mb-1 text-xs font-semibold tracking-wider text-[#1D9E75] uppercase">
								Edit Laporan
							</p>
							<h2 class="font-display text-xl font-black">{editingLaporan.judul}</h2>
							<p class="mt-1 text-sm text-[#E1F5EE]/60">📍 {editingLaporan.lokasi}</p>
						</div>
						<button
							onclick={closeModal}
							class="flex h-8 w-8 items-center justify-center rounded-full bg-white/20 text-sm transition hover:bg-white/30"
							>✕</button
						>
					</div>
				</div>

				<div class="flex flex-col gap-5 p-6">
					<!-- Foto Sebelum -->
					{#if editingLaporan.fotoUrl}
						<div>
							<p class="mb-2 text-xs font-bold tracking-wider text-gray-500 uppercase">
								Foto Sebelum (dari warga)
							</p>
							<img
								src={editingLaporan.fotoUrl}
								alt="sebelum"
								class="h-40 w-full rounded-2xl border border-gray-200 object-cover"
							/>
						</div>
					{/if}

					<!-- Deskripsi -->
					<div>
						<label class="mb-1.5 block text-xs font-bold tracking-wider text-gray-500 uppercase"
							>Deskripsi Laporan</label
						>
						<textarea
							bind:value={editDeskripsi}
							rows="3"
							class="w-full resize-none rounded-2xl border border-gray-200 bg-gray-50 px-4 py-3 text-sm transition focus:bg-white focus:ring-2 focus:ring-[#1D9E75] focus:outline-none"
						>
						</textarea>
					</div>

					<!-- Dana Digunakan -->
					<div>
						<label class="mb-1.5 block text-xs font-bold tracking-wider text-gray-500 uppercase">
							Dana yang Digunakan (Rp)
						</label>
						<div class="relative">
							<span
								class="absolute top-1/2 left-4 -translate-y-1/2 text-sm font-semibold text-gray-400"
								>Rp</span
							>
							<input
								bind:value={editDanaDigunakan}
								type="number"
								min="0"
								placeholder="0"
								class="w-full rounded-2xl border border-gray-200 bg-gray-50 py-3 pr-4 pl-10 text-sm transition focus:bg-white focus:ring-2 focus:ring-[#1D9E75] focus:outline-none"
							/>
						</div>
						{#if editDanaDigunakan}
							<p class="mt-1 text-xs text-[#1D9E75]">
								= Rp{Number(editDanaDigunakan).toLocaleString('id-ID')}
							</p>
						{/if}
					</div>

					<!-- Catatan Admin -->
					<div>
						<label class="mb-1.5 block text-xs font-bold tracking-wider text-gray-500 uppercase">
							Catatan Admin / Tindakan yang Dilakukan
						</label>
						<textarea
							bind:value={editCatatan}
							rows="3"
							placeholder="Contoh: Sudah dilakukan penambalan jalan pada tanggal 15 Mei 2025..."
							class="w-full resize-none rounded-2xl border border-gray-200 bg-gray-50 px-4 py-3 text-sm transition focus:bg-white focus:ring-2 focus:ring-[#1D9E75] focus:outline-none"
						>
						</textarea>
					</div>

					<!-- Foto Sesudah Perbaikan -->
					<div>
						<label class="mb-1.5 block text-xs font-bold tracking-wider text-gray-500 uppercase">
							Foto Sesudah Perbaikan
						</label>
						{#if editFotoSesudahPreview}
							<div class="relative mb-3">
								<img
									src={editFotoSesudahPreview}
									alt="sesudah"
									class="h-40 w-full rounded-2xl border border-[#1D9E75]/30 object-cover"
								/>
								<span
									class="absolute top-2 left-2 rounded-full bg-[#1D9E75] px-2 py-1 text-xs font-semibold text-white"
									>Sesudah</span
								>
								<button
									onclick={() => {
										editFotoSesudah = '';
										editFotoSesudahPreview = '';
									}}
									class="absolute top-2 right-2 flex h-7 w-7 items-center justify-center rounded-full bg-red-500 text-xs text-white transition hover:bg-red-600"
								>
									✕
								</button>
							</div>
							<label
								class="flex cursor-pointer items-center justify-center gap-2 rounded-2xl border border-gray-200 p-3 text-sm text-gray-500 transition hover:bg-gray-50"
							>
								🔄 Ganti Foto Sesudah
								<input type="file" accept="image/*" onchange={handleFotoSesudah} class="hidden" />
							</label>
						{:else}
							<label
								class="group flex cursor-pointer flex-col items-center justify-center gap-2 rounded-2xl border-2 border-dashed border-gray-200 p-8 transition hover:border-[#1D9E75] hover:bg-[#E1F5EE]/30"
							>
								<div
									class="flex h-12 w-12 items-center justify-center rounded-xl bg-[#E1F5EE] text-2xl transition group-hover:bg-[#1D9E75]/20"
								>
									📸
								</div>
								<p
									class="text-sm font-semibold text-gray-500 transition group-hover:text-[#085041]"
								>
									Upload foto setelah perbaikan
								</p>
								<p class="text-xs text-gray-400">JPG, PNG — Maks 1MB</p>
								<input type="file" accept="image/*" onchange={handleFotoSesudah} class="hidden" />
							</label>
						{/if}
					</div>

					<!-- Tombol -->
					<div class="flex gap-3 pt-2">
						<button
							onclick={closeModal}
							class="flex-1 rounded-2xl border border-gray-200 py-3 text-sm font-semibold text-gray-600 transition hover:bg-gray-50"
						>
							Batal
						</button>
						<button
							onclick={saveEdit}
							disabled={savingEdit}
							class="flex flex-1 items-center justify-center gap-2 rounded-2xl bg-[#1D9E75] py-3 text-sm font-bold text-white transition hover:bg-[#085041] disabled:opacity-50"
						>
							{#if savingEdit}
								<div
									class="h-4 w-4 animate-spin rounded-full border-2 border-white border-t-transparent"
								></div>
								Menyimpan...
							{:else}
								✅ Simpan Perubahan
							{/if}
						</button>
					</div>
				</div>
			</div>
		</div>
	{/if}

	<!-- Dashboard -->
	<div class="bg-[#085041] text-white">
		<div class="mx-auto max-w-6xl px-6 py-10">
			<p class="mb-2 text-sm font-semibold tracking-widest text-[#1D9E75] uppercase">Dashboard</p>
			<h1 class="font-display text-4xl font-black">Panel Admin</h1>
			<p class="mt-1 text-[#E1F5EE]/70">Kelola laporan infrastruktur dan kegiatan relawan</p>
		</div>
	</div>

	<div class="mx-auto max-w-6xl px-6 py-8">
		<!-- Statistik -->
		<div class="mb-8 grid grid-cols-2 gap-4 md:grid-cols-4">
			<div class="rounded-2xl border border-gray-100 bg-white p-5 text-center shadow-sm">
				<p class="font-display text-3xl font-black text-[#085041]">{laporanList.length}</p>
				<p class="mt-1 text-sm text-gray-400">Total Laporan</p>
			</div>
			<div class="rounded-2xl border border-[#BA7517]/10 bg-[#BA7517]/5 p-5 text-center">
				<p class="font-display text-3xl font-black text-[#BA7517]">{totalMenunggu}</p>
				<p class="mt-1 text-sm text-gray-400">Menunggu</p>
			</div>
			<div class="rounded-2xl border border-[#185FA5]/10 bg-[#185FA5]/5 p-5 text-center">
				<p class="font-display text-3xl font-black text-[#185FA5]">{totalProses}</p>
				<p class="mt-1 text-sm text-gray-400">Diproses</p>
			</div>
			<div class="rounded-2xl border border-[#1D9E75]/10 bg-[#1D9E75]/5 p-5 text-center">
				<p class="font-display text-3xl font-black text-[#1D9E75]">{totalSelesai}</p>
				<p class="mt-1 text-sm text-gray-400">Selesai</p>
			</div>
		</div>

		<!-- Tab -->
		<div class="mb-6 flex gap-2">
			<button
				onclick={() => (activeTab = 'laporan')}
				class="rounded-full px-5 py-2 text-sm font-semibold transition
          {activeTab === 'laporan'
					? 'bg-[#085041] text-white'
					: 'border border-gray-200 bg-white text-gray-600 hover:bg-gray-50'}"
			>
				🗺 Laporan ({laporanList.length})
			</button>
			<button
				onclick={() => (activeTab = 'relawan')}
				class="rounded-full px-5 py-2 text-sm font-semibold transition
          {activeTab === 'relawan'
					? 'bg-[#D85A30] text-white'
					: 'border border-gray-200 bg-white text-gray-600 hover:bg-gray-50'}"
			>
				🤝 Relawan ({relawanList.length})
			</button>
		</div>

		{#if loadingData}
			<div class="py-20 text-center">
				<div
					class="mx-auto mb-4 h-12 w-12 animate-spin rounded-full border-4 border-[#1D9E75] border-t-transparent"
				></div>
				<p class="text-gray-400">Memuat data...</p>
			</div>
		{:else if activeTab === 'laporan'}
			{#if laporanList.length === 0}
				<p class="py-10 text-center text-gray-400">Belum ada laporan.</p>
			{:else}
				<div class="flex flex-col gap-4">
					{#each laporanList as laporan}
						<div class="rounded-2xl border border-gray-100 bg-white p-5 shadow-sm">
							<div class="flex flex-col gap-4 md:flex-row">
								<!-- Foto Sebelum & Sesudah -->
								<div class="flex flex-shrink-0 gap-2">
									{#if laporan.fotoUrl}
										<div class="relative">
											<img
												src={laporan.fotoUrl}
												alt="sebelum"
												class="h-24 w-24 rounded-xl object-cover"
											/>
											<span
												class="absolute bottom-1 left-1 rounded-full bg-[#BA7517] px-1.5 py-0.5 text-[10px] text-white"
												>Sebelum</span
											>
										</div>
									{/if}
									{#if laporan.fotoSesudah}
										<div class="relative">
											<img
												src={laporan.fotoSesudah}
												alt="sesudah"
												class="h-24 w-24 rounded-xl object-cover"
											/>
											<span
												class="absolute bottom-1 left-1 rounded-full bg-[#1D9E75] px-1.5 py-0.5 text-[10px] text-white"
												>Sesudah</span
											>
										</div>
									{:else if !laporan.fotoUrl}
										<div
											class="flex h-24 w-24 items-center justify-center rounded-xl bg-[#E1F5EE] text-3xl"
										>
											🗺
										</div>
									{/if}
								</div>

								<div class="min-w-0 flex-1">
									<div class="mb-2 flex flex-wrap items-start justify-between gap-2">
										<div>
											<h2 class="font-bold text-gray-800">{laporan.judul}</h2>
											<p class="text-xs text-gray-400">📍 {laporan.lokasi} · 👤 {laporan.email}</p>
										</div>
										<span
											class="rounded-full px-2.5 py-1 text-xs font-semibold {statusColor[
												laporan.status
											] || 'bg-gray-100 text-gray-600'}"
										>
											{laporan.status}
										</span>
									</div>

									<p class="mb-2 line-clamp-2 text-sm text-gray-600">{laporan.deskripsi}</p>

									<!-- Info tambahan kalau sudah diedit -->
									{#if laporan.danaDigunakan}
										<p class="mb-1 text-xs font-semibold text-[#1D9E75]">
											💰 Dana digunakan: Rp{Number(laporan.danaDigunakan).toLocaleString('id-ID')}
										</p>
									{/if}
									{#if laporan.catatanAdmin}
										<p class="mb-2 rounded-xl bg-gray-50 px-3 py-2 text-xs text-gray-500">
											📝 {laporan.catatanAdmin}
										</p>
									{/if}

									<!-- Kontrol -->
									<div class="mt-3 flex flex-wrap items-center gap-2">
										<span class="text-xs font-medium text-gray-400">Status:</span>
										{#each statusOptions as status}
											<button
												onclick={() => updateStatus(laporan.id, status)}
												class="rounded-full border px-3 py-1 text-xs transition
                          {laporan.status === status
													? 'border-[#085041] bg-[#085041] text-white'
													: 'border-gray-200 bg-white text-gray-600 hover:bg-gray-50'}"
											>
												{status}
											</button>
										{/each}
										<div class="ml-auto flex gap-2">
											<button
												onclick={() => openEdit(laporan)}
												class="rounded-full bg-[#185FA5]/10 px-3 py-1.5 text-xs font-semibold text-[#185FA5] transition hover:bg-[#185FA5]/20"
											>
												✏️ Edit
											</button>
											<button
												onclick={() => deleteLaporan(laporan.id)}
												class="rounded-full bg-red-50 px-3 py-1.5 text-xs font-semibold text-red-500 transition hover:bg-red-100"
											>
												🗑️ Hapus
											</button>
										</div>
									</div>
								</div>
							</div>
						</div>
					{/each}
				</div>
			{/if}
		{:else if activeTab === 'relawan'}
			{#if relawanList.length === 0}
				<p class="py-10 text-center text-gray-400">Belum ada kegiatan relawan.</p>
			{:else}
				<div class="flex flex-col gap-4">
					{#each relawanList as kegiatan}
						<div class="rounded-2xl border border-gray-100 bg-white p-5 shadow-sm">
							<div class="mb-2 flex flex-wrap items-start justify-between gap-2">
								<div>
									<h2 class="font-bold text-gray-800">{kegiatan.nama}</h2>
									<p class="text-xs text-gray-400">
										📅 {kegiatan.tanggal} · 📍 {kegiatan.lokasi} · 👤 {kegiatan.email}
									</p>
								</div>
								<span
									class="rounded-full bg-[#D85A30]/10 px-2.5 py-1 text-xs font-semibold text-[#D85A30]"
									>{kegiatan.kategori}</span
								>
							</div>
							<p class="mb-3 text-sm text-gray-600">{kegiatan.deskripsi}</p>
							<div class="flex items-center justify-between">
								<div class="flex gap-4 text-xs">
									<span class="font-semibold text-[#185FA5]"
										>👥 {kegiatan.relawanDibutuhkan} relawan</span
									>
									{#if kegiatan.targetDana > 0}
										<span class="font-semibold text-[#D85A30]"
											>💰 Rp{Number(kegiatan.targetDana).toLocaleString('id-ID')}</span
										>
									{/if}
								</div>
								<button
									onclick={() => deleteRelawan(kegiatan.id)}
									class="rounded-full bg-red-50 px-3 py-1.5 text-xs font-semibold text-red-500 transition hover:bg-red-100"
								>
									🗑️ Hapus
								</button>
							</div>
						</div>
					{/each}
				</div>
			{/if}
		{/if}
	</div>
{/if}
