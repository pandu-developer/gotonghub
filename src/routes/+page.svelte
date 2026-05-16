<svelte:head>
	<title>KomunitasKu - Beranda</title>
</svelte:head>

<!-- Hero -->
<section class="relative overflow-hidden bg-[#085041] text-white">
	<div class="absolute inset-0 opacity-5">
		<div
			class="absolute top-0 right-0 h-[600px] w-[600px] rounded-full bg-[#1D9E75] blur-3xl"
		></div>
	</div>
	<div class="relative mx-auto max-w-5xl px-6 py-24">
		<div
			class="mb-8 inline-flex items-center gap-2 rounded-full border border-[#1D9E75]/30 bg-[#1D9E75]/20 px-4 py-1.5 text-sm font-medium text-[#E1F5EE]"
		>
			<span class="h-2 w-2 animate-pulse rounded-full bg-[#1D9E75]"></span>
			Platform Komunitas Digital Indonesia
		</div>
		<h1 class="font-display mb-6 max-w-3xl text-5xl leading-tight font-black md:text-7xl">
			Suara Warga,<br />
			<span class="text-[#1D9E75]">Aksi Nyata</span>
		</h1>
		<p class="mb-10 max-w-xl text-lg leading-relaxed text-[#E1F5EE]/80 md:text-xl">
			Laporkan kerusakan infrastruktur dan galang relawan sosial. Transparansi untuk komunitas yang
			lebih baik.
		</p>
		<div class="flex flex-col gap-3 sm:flex-row">
			<a
				href="/laporan/buat"
				class="rounded-full border border-[#1D9E75] bg-[#1D9E75] px-8 py-3.5 text-center font-bold text-white shadow-lg shadow-[#1D9E75]/30 transition hover:bg-[#085041]"
			>
				🗺 Laporkan Sekarang
			</a>
			<a
				href="/relawan"
				class="rounded-full border border-white/20 bg-white/10 px-8 py-3.5 text-center font-bold text-white transition hover:bg-white/20"
			>
				🤝 Jadi Relawan
			</a>
			<a
				href="/laporan"
				class="rounded-full px-8 py-3.5 text-center font-medium text-[#E1F5EE]/70 transition hover:text-white"
			>
				Lihat Semua Laporan →
			</a>
		</div>
	</div>
</section>

<!-- Stats -->
<section class="border-b border-[#1D9E75]/20 bg-[#E1F5EE]">
	<div class="mx-auto grid max-w-5xl grid-cols-3 gap-6 px-6 py-10 text-center">
		<div>
			<p class="font-display text-4xl font-black text-[#085041]">120+</p>
			<p class="mt-1 text-sm text-gray-500">Laporan Masuk</p>
		</div>
		<div>
			<p class="font-display text-4xl font-black text-[#D85A30]">45+</p>
			<p class="mt-1 text-sm text-gray-500">Kegiatan Sosial</p>
		</div>
		<div>
			<p class="font-display text-4xl font-black text-[#185FA5]">300+</p>
			<p class="mt-1 text-sm text-gray-500">Warga Aktif</p>
		</div>
	</div>
</section>

<!-- Fitur -->
<section class="mx-auto max-w-5xl px-6 py-20">
	<div class="mb-14">
		<p class="mb-3 text-sm font-semibold tracking-widest text-[#1D9E75] uppercase">Fitur Utama</p>
		<h2 class="font-display text-4xl font-black text-[#085041]">
			Apa yang Bisa<br />Kamu Lakukan?
		</h2>
	</div>

	<div class="grid gap-6 md:grid-cols-2">
		<!-- Laporan -->
		<div
			class="overflow-hidden rounded-3xl border border-gray-100 bg-white shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-lg"
		>
			<div class="bg-[#E1F5EE] px-8 pt-8 pb-6">
				<div
					class="mb-4 flex h-12 w-12 items-center justify-center rounded-2xl bg-[#1D9E75] text-xl"
				>
					🗺
				</div>
				<h3 class="font-display text-2xl font-bold text-[#085041]">Laporan Infrastruktur</h3>
			</div>
			<div class="px-8 py-6">
				<p class="mb-5 leading-relaxed text-gray-500">
					Laporkan jalan rusak, lampu mati, saluran tersumbat. Pantau status penanganan secara
					real-time.
				</p>
				<div class="mb-6 flex flex-wrap gap-2">
					<span
						class="rounded-full border border-[#BA7517]/20 bg-[#BA7517]/10 px-3 py-1 text-xs font-semibold text-[#BA7517]"
						>● Menunggu</span
					>
					<span
						class="rounded-full border border-[#185FA5]/20 bg-[#185FA5]/10 px-3 py-1 text-xs font-semibold text-[#185FA5]"
						>● Diproses</span
					>
					<span
						class="rounded-full border border-[#1D9E75]/20 bg-[#1D9E75]/10 px-3 py-1 text-xs font-semibold text-[#1D9E75]"
						>● Selesai</span
					>
				</div>
				<a
					href="/laporan"
					class="inline-flex items-center gap-2 rounded-full bg-[#085041] px-6 py-2.5 font-semibold text-white transition hover:bg-[#1D9E75]"
				>
					Lihat Laporan →
				</a>
			</div>
		</div>

		<!-- Relawan -->
		<div
			class="overflow-hidden rounded-3xl border border-gray-100 bg-white shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-lg"
		>
			<div class="bg-[#FFF3E8] px-8 pt-8 pb-6">
				<div
					class="mb-4 flex h-12 w-12 items-center justify-center rounded-2xl bg-[#D85A30] text-xl"
				>
					🤝
				</div>
				<h3 class="font-display text-2xl font-bold text-[#085041]">Relawan & Sosial</h3>
			</div>
			<div class="px-8 py-6">
				<p class="mb-5 leading-relaxed text-gray-500">
					Ikut kegiatan sosial, jadi relawan bencana, atau galang dana dengan transparansi penuh.
				</p>
				<div class="mb-6 flex flex-wrap gap-2">
					<span
						class="rounded-full border border-green-100 bg-green-50 px-3 py-1 text-xs font-semibold text-green-700"
						>🌿 Lingkungan</span
					>
					<span
						class="rounded-full border border-red-100 bg-red-50 px-3 py-1 text-xs font-semibold text-red-700"
						>🆘 Bencana</span
					>
					<span
						class="rounded-full border border-purple-100 bg-purple-50 px-3 py-1 text-xs font-semibold text-purple-700"
						>📚 Pendidikan</span
					>
				</div>
				<a
					href="/relawan"
					class="inline-flex items-center gap-2 rounded-full bg-[#D85A30] px-6 py-2.5 font-semibold text-white transition hover:bg-[#085041]"
				>
					Lihat Kegiatan →
				</a>
			</div>
		</div>
	</div>
</section>

<!-- Nilai -->
<section class="border-t border-gray-100 bg-gray-50">
	<div class="mx-auto max-w-5xl px-6 py-16">
		<div class="grid grid-cols-2 gap-6 md:grid-cols-4">
			{#each [{ icon: '🏛', title: 'Tepercaya', desc: 'Hijau memberi kesan resmi dan terpercaya seperti lembaga pemerintah', color: 'bg-[#E1F5EE]' }, { icon: '♿', title: 'Inklusif', desc: 'Kontras tinggi, font besar, mudah dibaca semua usia termasuk lansia', color: 'bg-[#FFF3E8]' }, { icon: '📱', title: 'Mobile-first', desc: 'Layout responsif, cocok dipakai via HP warga pedesaan', color: 'bg-[#EEF4FF]' }, { icon: '⚡', title: 'Aksi Cepat', desc: 'Tombol CTA mencolok mendorong warga segera melapor', color: 'bg-[#FFF0F0]' }] as item}
				<div class="rounded-2xl border border-gray-100 bg-white p-5 shadow-sm">
					<div
						class="h-10 w-10 {item.color} mb-3 flex items-center justify-center rounded-xl text-lg"
					>
						{item.icon}
					</div>
					<p class="mb-1 text-sm font-bold text-gray-800">{item.title}</p>
					<p class="text-xs leading-relaxed text-gray-400">{item.desc}</p>
				</div>
			{/each}
		</div>
	</div>
</section>

<!-- CTA -->
<section class="bg-[#1D9E75]">
	<div class="mx-auto max-w-4xl px-6 py-16 text-center text-white">
		<h2 class="font-display mb-4 text-4xl font-black">Siap Berkontribusi?</h2>
		<p class="mb-8 text-lg text-white/80">
			Bergabunglah dengan ratusan warga yang sudah aktif membangun komunitas.
		</p>
		<a
			href="/login"
			class="inline-block rounded-full bg-white px-8 py-3.5 font-bold text-[#085041] shadow-lg transition hover:bg-[#E1F5EE]"
		>
			Daftar Sekarang — Gratis!
		</a>
	</div>
</section>
