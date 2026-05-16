<script>
	import '../app.css';
	import Navbar from '$lib/components/Navbar.svelte';
	import Footer from '$lib/components/Footer.svelte';
	import Chatbot from '$lib/components/Chatbot.svelte';
</script>

<Navbar />
<main class="min-h-screen bg-gray-50">
	<slot />
</main>
<Footer />
<Chatbot />
