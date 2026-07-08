// =====================================
// FIREBASE CONFIG
// =====================================

import { initializeApp } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-app.js";

import { getDatabase } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-database.js";

// =====================================
// KONFIGURASI FIREBASE
// =====================================

const firebaseConfig = {
  apiKey: "AIzaSyAD-kM1kTw4fAc46pkoVHj3Ln-ig9f10rw",

  authDomain: "hafiz-motor.firebaseapp.com",

  databaseURL: "https://hafiz-motor-default-rtdb.asia-southeast1.firebasedatabase.app",

  projectId: "hafiz-motor",

  storageBucket: "hafiz-motor.firebasestorage.app",

  messagingSenderId: "796717285316",

  appId: "1:796717285316:web:e4dd899532bddd414b2e91",
};

// =====================================
// INISIALISASI
// =====================================

const app = initializeApp(firebaseConfig);

const db = getDatabase(app);

// =====================================
// EXPORT
// =====================================

export { db };
