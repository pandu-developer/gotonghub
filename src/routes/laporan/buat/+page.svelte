<script>
	import { db, auth } from '$lib/firebase.js';
	import { collection, addDoc, serverTimestamp } from 'firebase/firestore';
	import { onMount } from 'svelte';
	import { goto } from '$app/navigation';

	let judul = $state('');
	let lokasi = $state('');
	let deskripsi = $state('');
	let preview = $state('');
	let fotoBase64 = $state('');
	let loading = $state(false);
	let error = $state('');

	onMount(() => {
		if (!auth.currentUser) {
			goto('/login');
		}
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
