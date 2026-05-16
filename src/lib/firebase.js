import { initializeApp } from 'firebase/app';
import { getFirestore } from 'firebase/firestore';
import { getStorage } from 'firebase/storage';
import { getAuth } from 'firebase/auth';

const firebaseConfig = {
	apiKey: 'AIzaSyC6Yv44-pqpI0TwdMbeAsKFz-dMgmK10ig',
	authDomain: 'lapor-app-b8305.firebaseapp.com',
	projectId: 'lapor-app-b8305',
	storageBucket: 'lapor-app-b8305.firebasestorage.app',
	messagingSenderId: '169591046437',
	appId: '1:169591046437:web:391198c30bfe5400dc9acc',
	measurementId: 'G-Z2TD52410Z'
};

const app = initializeApp(firebaseConfig);

export const db = getFirestore(app);
export const storage = getStorage(app);
export const auth = getAuth(app);
