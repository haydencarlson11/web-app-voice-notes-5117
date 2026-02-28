// Import the functions you need from the SDKs you need
import { initializeApp } from 'firebase/app';
import { getStorage } from 'firebase/storage';
import Service from '@ember/service';
import { getFirestore } from 'firebase/firestore';

//none of the following values are secrets, the api key is public
const firebaseConfig = {
  apiKey: 'AIzaSyDYQ5PLZzPeYCsb9CrUpy7aljZzilhG1Jo',
  authDomain: 'csci-5117-project-2.firebaseapp.com',
  projectId: 'csci-5117-project-2',
  storageBucket: 'csci-5117-project-2.firebasestorage.app',
  messagingSenderId: '1045625198733',
  appId: '1:1045625198733:web:9e984ef3e44e476a46aac4',
  measurementId: 'G-BYY5PREQY2',
};

export default class FirebaseService extends Service {
  app = initializeApp(firebaseConfig);
  db = getFirestore(this.app);
  storage = getStorage(this.app);
}
