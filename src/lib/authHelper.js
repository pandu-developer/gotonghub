import { db } from '$lib/firebase.js';
import { doc, getDoc } from 'firebase/firestore';

export async function isAdmin(email) {
	if (!email) return false;
	const ref = doc(db, 'users', email);
	const snap = await getDoc(ref);
	return snap.exists() && snap.data().role === 'admin';
}
