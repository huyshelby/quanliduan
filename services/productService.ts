import {
  collection,
  addDoc,
  updateDoc,
  deleteDoc,
  doc,
  getDocs,
  getDoc,
  query,
  orderBy,
  FieldPath,
} from "firebase/firestore";
import {
  ref,
  uploadBytes,
  getDownloadURL,
  deleteObject,
} from "firebase/storage";
// import { db, storage } from "../config/firebase";
import { Product } from "@/models/Product";
import { db, storage } from "@/firebase/config";
// import type { Product } from "../types/Product";

const COLLECTION_NAME = "sanpham";

// Lấy danh sách sản phẩm
export const getProducts = async (): Promise<Product[]> => {
  const productsQuery = query(collection(db, COLLECTION_NAME));
  const querySnapshot = await getDocs(productsQuery);

  return querySnapshot.docs.map((doc) => {
    const data = doc.data();
    return {
      id: doc.id,
      tensanpham: data.tensanpham,
      loaisp: data.loaisp,
      gia: data.gia,
      hinhanh: data.hinhanh,
    };
  });
};

// Lấy chi tiết sản phẩm
export const getProductById = async (id: string): Promise<Product | null> => {
  const docRef = doc(db, COLLECTION_NAME, id);
  const docSnap = await getDoc(docRef);

  if (docSnap.exists()) {
    const data = docSnap.data();
    return {
      id: docSnap.id,
      tensanpham: data.tensanpham,
      loaisp: data.loaisp,
      gia: data.gia,
      hinhanh: data.hinhanh,
    };
  }

  return null;
};

// Thêm sản phẩm mới
export const addProduct = async (
  product: Product,
  imageUri?: string
): Promise<string> => {
  let hinhanh = product.hinhanh;

  // Upload hình ảnh nếu có
  if (imageUri) {
    hinhanh = await uploadImage(imageUri);
  }

  const docRef = await addDoc(collection(db, COLLECTION_NAME), {
    tensanpham: product.tensanpham,
    loaisp: product.loaisp,
    gia: Number(product.gia),
  });

  return docRef.id;
};

// Cập nhật sản phẩm
export const updateProduct = async (
  id: string,
  product: Product,
  imageUri?: string
): Promise<void> => {
  let hinhanh = product.hinhanh;

  // Upload hình ảnh mới nếu có
  if (imageUri) {
    // Xóa hình ảnh cũ nếu có
    if (product.hinhanh) {
      try {
        const oldImageRef = ref(storage, getImagePath(product.hinhanh));
        await deleteObject(oldImageRef);
      } catch (error) {
        console.log("Không thể xóa hình ảnh cũ:", error);
      }
    }

    hinhanh = await uploadImage(imageUri);
  }

  const docRef = doc(db, COLLECTION_NAME, id);
  await updateDoc(docRef, {
    tensanpham: product.tensanpham,
    loaisp: product.loaisp,
    gia: Number(product.gia),
    hinhanh,
  });
};

// Xóa sản phẩm
export const deleteProduct = async (
  id: string,
  imageUrl?: string
): Promise<void> => {
  // Xóa hình ảnh nếu có
  if (imageUrl) {
    try {
      const imageRef = ref(storage, getImagePath(imageUrl));
      await deleteObject(imageRef);
    } catch (error) {
      console.log("Không thể xóa hình ảnh:", error);
    }
  }

  const docRef = doc(db, COLLECTION_NAME, id);
  await deleteDoc(docRef);
};

// Upload hình ảnh lên Firebase Storage
const uploadImage = async (uri: string): Promise<string> => {
  const response = await fetch(uri);
  const blob = await response.blob();

  const filename = `product_${Date.now()}`;
  const storageRef = ref(storage, `products/${filename}`);

  await uploadBytes(storageRef, blob);
  return await getDownloadURL(storageRef);
};

// Lấy đường dẫn hình ảnh từ URL
const getImagePath = (url: string): string => {
  const baseUrl = "https://firebasestorage.googleapis.com/v0/b/";
  const urlPath = url.substring(baseUrl.length);
  const bucket = urlPath.split("/")[0].split(".")[0];
  const encodedPath = urlPath.split("/o/")[1].split("?")[0];
  const path = decodeURIComponent(encodedPath);
  return path;
};
