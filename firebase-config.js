import { initializeApp } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-app.js";
import {
  getDatabase,
  ref,
  set,
  get,
  update,
  remove,
  onValue,
  onDisconnect,
  serverTimestamp
} from "https://www.gstatic.com/firebasejs/10.12.2/firebase-database.js";

const firebaseConfig = {
  apiKey: "AIzaSyAnFP-SciF09FCfdN9AvQIc6OciU5CVZ54",
  authDomain: "kahutan-game.firebaseapp.com",
  databaseURL: "https://kahutan-game-default-rtdb.asia-southeast1.firebasedatabase.app",
  projectId: "kahutan-game",
  storageBucket: "kahutan-game.firebasestorage.app",
  messagingSenderId: "231711635845",
  appId: "1:231711635845:web:bf0b966838765981a16cec"
};

const app = initializeApp(firebaseConfig);
export const db = getDatabase(app);

// PIN 6 angka untuk akses halaman /kahutan_admin
export const ADMIN_PIN = "030412";

// Export fungsi Firebase agar mudah dipakai di halaman User & Admin
export { ref, set, get, update, remove, onValue, onDisconnect, serverTimestamp };