// Firebase gọn cho trang công khai: chỉ Firestore.
// Auth / Storage / Realtime DB (nặng, kéo theo iframe gapi) chỉ nạp ở trang admin qua "@/firebase".
import { initializeApp, getApps, getApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";

export const firebaseConfig = {
  apiKey: "AIzaSyAOYm-xBpCWXNfoGsQkOdSAq5mT-UdxCMU",
  authDomain: "topheroes-5f97d.firebaseapp.com",
  databaseURL: "https://topheroes-5f97d-default-rtdb.firebaseio.com",
  projectId: "topheroes-5f97d",
  storageBucket: "topheroes-5f97d.firebasestorage.app",
  messagingSenderId: "846690816103",
  appId: "1:846690816103:web:baccf45a2e61235c65c4c2",
  measurementId: "G-B963P535XP",
};

export const app = !getApps().length ? initializeApp(firebaseConfig) : getApp();
export const db = getFirestore(app);

// Google Analytics: nạp sau khi trang đã rảnh để không chặn lần vẽ đầu.
if (typeof window !== "undefined") {
  const start = () =>
    import("firebase/analytics")
      .then(({ getAnalytics, isSupported }) => isSupported().then((ok) => ok && getAnalytics(app)))
      .catch(() => {});
  const idle = () =>
    "requestIdleCallback" in window ? window.requestIdleCallback(start, { timeout: 6000 }) : setTimeout(start, 3000);
  if (document.readyState === "complete") idle();
  else window.addEventListener("load", idle, { once: true });
}
