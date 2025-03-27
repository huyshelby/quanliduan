import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";
import { getStorage } from "firebase/storage";
import AsyncStorage from "@react-native-async-storage/async-storage";
// Cấu hình Firebase của bạn
const firebaseConfig = {
  apiKey: "AIzaSyCRhxm5v8QUftEZ4beEdLEpj0Bhy1BBjGY",
  authDomain: "quanlisanpham-491ae.firebaseapp.com",
  projectId: "quanlisanpham-491ae",
  storageBucket: "quanlisanpham-491ae.firebasestorage.app",
  messagingSenderId: "344542903385",
  appId: "1:344542903385:web:e62110691fcfc9ed638548",
};

// Khởi tạo Firebase
const app = initializeApp(firebaseConfig);

// Khởi tạo các dịch vụ
export const auth = getAuth(app);
export const db = getFirestore(app);
export const storage = getStorage(app);

export default app;
