<script>
	import { tick } from 'svelte';

	let isOpen = $state(false);
	let input = $state('');
	let loading = $state(false);
	let messages = $state([
		{
			role: 'assistant',
			content:
				'Halo! 👋 Saya asisten KomunitasKu. Saya bisa bantu kamu cara melapor kerusakan infrastruktur, info kegiatan relawan, atau pertanyaan seputar komunitas. Ada yang bisa saya bantu?'
		}
	]);

	const rules = [
		{
			keywords: ['lapor', 'laporkan', 'laporan', 'buat laporan', 'cara lapor'],
			answer:
				'📋 Cara membuat laporan:\n1. Klik menu "Laporan" di navbar\n2. Klik tombol "+ Buat Laporan"\n3. Isi judul, lokasi, deskripsi, dan foto\n4. Klik "Kirim Laporan"\n\nPastikan kamu sudah login ya!'
		},
		{
			keywords: ['status', 'cek status', 'pantau', 'perkembangan'],
			answer:
				'🔍 Status laporan ada 3:\n• Menunggu → laporan baru masuk\n• Diproses → sedang ditangani\n• Selesai → sudah diperbaiki\n\nKamu bisa pantau di halaman Laporan.'
		},
		{
			keywords: ['relawan', 'volunteer', 'kegiatan', 'sosial', 'daftar relawan'],
			answer:
				'🤝 Cara ikut kegiatan relawan:\n1. Klik menu "Relawan" di navbar\n2. Lihat daftar kegiatan yang tersedia\n3. Klik "+ Buat Kegiatan" untuk membuat kegiatan baru\n\nKamu juga bisa galang dana di sini!'
		},
		{
			keywords: ['dana', 'donasi', 'galang', 'penggalangan', 'uang'],
			answer:
				'💰 Penggalangan dana:\n• Saat membuat kegiatan relawan, isi kolom "Target Dana"\n• Dana yang terkumpul akan ditampilkan secara transparan\n• Warga bisa melihat progres penggunaan dana'
		},
		{
			keywords: ['login', 'masuk', 'daftar', 'register', 'akun', 'password'],
			answer:
				'🔐 Cara login/daftar:\n1. Klik tombol "Login" di navbar\n2. Jika belum punya akun, klik "Daftar"\n3. Isi email dan password (min. 6 karakter)\n4. Klik tombol Login/Daftar\n\nAkun diperlukan untuk membuat laporan atau kegiatan.'
		},
		{
			keywords: ['admin', 'petugas', 'pemerintah', 'desa', 'kelurahan'],
			answer:
				'⚙️ Admin/petugas desa bisa:\n• Melihat semua laporan masuk\n• Mengubah status laporan (Menunggu → Diproses → Selesai)\n• Menghapus laporan atau kegiatan\n• Akses via menu Admin (khusus akun admin)'
		},
		{
			keywords: ['foto', 'gambar', 'upload', 'unggah'],
			answer:
				'📸 Cara upload foto:\n• Saat membuat laporan, ada kolom "Foto (opsional)"\n• Klik kolom tersebut dan pilih foto dari HP/komputer\n• Format yang didukung: JPG, PNG\n• Foto akan membantu petugas melihat kondisi kerusakan'
		},
		{
			keywords: ['apa', 'tentang', 'komunitas', 'website', 'aplikasi', 'ini'],
			answer:
				'🏘️ KomunitasKu adalah platform digital untuk warga lokal yang memiliki 2 fitur utama:\n\n1. 🛣️ Laporan Infrastruktur — laporkan jalan rusak, lampu mati, dll\n2. 🤝 Relawan & Sosial — galang relawan dan dana untuk kegiatan sosial\n\nTujuannya agar komunikasi warga dan pemerintah desa lebih mudah!'
		},
		{
			keywords: ['halo', 'hai', 'hi', 'hello', 'selamat', 'pagi', 'siang', 'malam'],
			answer:
				'👋 Halo! Selamat datang di KomunitasKu!\n\nSaya bisa bantu kamu dengan:\n• Cara membuat laporan infrastruktur\n• Info kegiatan relawan\n• Cara login/daftar akun\n• Info tentang website ini\n\nSilakan tanya apa saja!'
		},
		{
			keywords: ['terima kasih', 'makasih', 'thanks', 'thank you'],
			answer:
				'😊 Sama-sama! Senang bisa membantu. Jika ada pertanyaan lain, jangan ragu untuk bertanya ya!'
		}
	];

	function getReply(text) {
		const lower = text.toLowerCase();
		for (const rule of rules) {
			if (rule.keywords.some((k) => lower.includes(k))) {
				return rule.answer;
			}
		}
		return '🤔 Maaf, saya belum bisa menjawab pertanyaan itu.\n\nCoba tanya tentang:\n• Cara membuat laporan\n• Cara daftar/login\n• Info kegiatan relawan\n• Tentang KomunitasKu';
	}

	async function sendMessage() {
		if (!input.trim() || loading) return;

		const userMsg = { role: 'user', content: input.trim() };
		messages = [...messages, userMsg];
		input = '';
		loading = true;

		await new Promise((r) => setTimeout(r, 600));

		const reply = getReply(userMsg.content);
		messages = [...messages, { role: 'assistant', content: reply }];
		loading = false;

		await tick();
		const el = document.getElementById('chat-messages');
		if (el) el.scrollTop = el.scrollHeight;
	}

	function handleKeydown(e) {
		if (e.key === 'Enter' && !e.shiftKey) {
			e.preventDefault();
			sendMessage();
		}
	}
</script>

<!-- Tombol Buka Chatbot -->
<button
	onclick={() => (isOpen = !isOpen)}
	class="fixed right-6 bottom-6 z-50 flex h-14 w-14 items-center justify-center rounded-full bg-blue-600 text-2xl text-white shadow-lg transition hover:bg-blue-700"
>
	{isOpen ? '✕' : '💬'}
</button>

<!-- Jendela Chat -->
{#if isOpen}
	<div
		class="fixed right-6 bottom-24 z-50 flex w-80 flex-col overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-2xl md:w-96"
		style="height: 480px;"
	>
		<!-- Header -->
		<div class="flex items-center gap-3 bg-blue-600 px-4 py-3 text-white">
			<div
				class="flex h-9 w-9 items-center justify-center rounded-full bg-white text-lg font-bold text-blue-600"
			>
				K
			</div>
			<div>
				<p class="text-sm font-semibold">Asisten KomunitasKu</p>
				<p class="text-xs text-blue-200">Siap membantu kamu 🟢</p>
			</div>
		</div>

		<!-- Pesan -->
		<div id="chat-messages" class="flex flex-1 flex-col gap-3 overflow-y-auto px-4 py-3">
			{#each messages as msg}
				<div class="flex {msg.role === 'user' ? 'justify-end' : 'justify-start'}">
					<div
						class="max-w-[80%] rounded-2xl px-3 py-2 text-sm leading-relaxed whitespace-pre-line
            {msg.role === 'user'
							? 'rounded-br-none bg-blue-600 text-white'
							: 'rounded-bl-none bg-gray-100 text-gray-800'}"
					>
						{msg.content}
					</div>
				</div>
			{/each}
			{#if loading}
				<div class="flex justify-start">
					<div class="rounded-2xl rounded-bl-none bg-gray-100 px-3 py-2 text-sm text-gray-500">
						⏳ Mengetik...
					</div>
				</div>
			{/if}
		</div>

		<!-- Input -->
		<div class="flex gap-2 border-t border-gray-100 px-3 py-3">
			<input
				bind:value={input}
				onkeydown={handleKeydown}
				placeholder="Ketik pertanyaan..."
				disabled={loading}
				class="flex-1 rounded-full border border-gray-300 px-4 py-2 text-sm focus:ring-2 focus:ring-blue-400 focus:outline-none disabled:opacity-50"
			/>
			<button
				onclick={sendMessage}
				disabled={loading || !input.trim()}
				class="flex h-9 w-9 flex-shrink-0 items-center justify-center rounded-full bg-blue-600 text-white transition hover:bg-blue-700 disabled:opacity-50"
			>
				➤
			</button>
		</div>
	</div>
{/if}
