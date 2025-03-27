"use client";

import { useState, useEffect } from "react";
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  ScrollView,
  Image,
  Alert,
  ActivityIndicator,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import * as ImagePicker from "expo-image-picker";
import { getProductById, updateProduct } from "../../services/productService";
import { Product } from "@/models/Product";
// import type { Product } from "../types/Product";

const EditProductScreen = ({ route, navigation }) => {
  const { productId } = route.params;
  const [product, setProduct] = useState<Product | null>(null);
  const [tensanpham, setTensanpham] = useState("");
  const [loaisp, setLoaisp] = useState("");
  const [gia, setGia] = useState("");
  const [hinhanh, setHinhanh] = useState<string | null>(null);
  const [newImage, setNewImage] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    const loadProduct = async () => {
      try {
        const data = await getProductById(productId);
        if (data) {
          setProduct(data);
          setTensanpham(data.tensanpham);
          setLoaisp(data.loaisp);
          setGia(data.gia.toString());
          setHinhanh(data.hinhanh || null);
        }
      } catch (error) {
        Alert.alert("Lỗi", "Không thể tải thông tin sản phẩm");
        navigation.goBack();
      } finally {
        setLoading(false);
      }
    };

    loadProduct();
  }, [productId]);

  const pickImage = async () => {
    const { status } = await ImagePicker.requestMediaLibraryPermissionsAsync();

    if (status !== "granted") {
      Alert.alert(
        "Cần quyền truy cập",
        "Ứng dụng cần quyền truy cập thư viện ảnh để chọn hình ảnh sản phẩm"
      );
      return;
    }

    const result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ImagePicker.MediaTypeOptions.Images,
      allowsEditing: true,
      aspect: [4, 3],
      quality: 0.8,
    });

    if (!result.canceled && result.assets && result.assets.length > 0) {
      setNewImage(result.assets[0].uri);
    }
  };

  const validateForm = () => {
    if (!tensanpham.trim()) {
      Alert.alert("Lỗi", "Vui lòng nhập tên sản phẩm");
      return false;
    }
    if (!loaisp.trim()) {
      Alert.alert("Lỗi", "Vui lòng nhập loại sản phẩm");
      return false;
    }
    if (!gia.trim() || isNaN(Number(gia))) {
      Alert.alert("Lỗi", "Vui lòng nhập giá hợp lệ");
      return false;
    }
    return true;
  };

  const handleSubmit = async () => {
    if (!validateForm() || !product) return;

    setIsSubmitting(true);
    try {
      const updatedProduct: Product = {
        ...product,
        tensanpham: tensanpham.trim(),
        loaisp: loaisp.trim(),
        gia: Number(gia),
        hinhanh: hinhanh,
      };

      await updateProduct(productId, updatedProduct, newImage || undefined);
      Alert.alert("Thành công", "Đã cập nhật sản phẩm", [
        { text: "OK", onPress: () => navigation.goBack() },
      ]);
    } catch (error) {
      console.error("Lỗi khi cập nhật sản phẩm:", error);
      Alert.alert("Lỗi", "Không thể cập nhật sản phẩm");
    } finally {
      setIsSubmitting(false);
    }
  };

  if (loading) {
    return (
      <View style={styles.loadingContainer}>
        <ActivityIndicator size="large" color="#007bff" />
      </View>
    );
  }

  return (
    <ScrollView style={styles.container}>
      <View style={styles.form}>
        <View style={styles.formGroup}>
          <Text style={styles.label}>Tên sản phẩm</Text>
          <TextInput
            style={styles.input}
            placeholder="Nhập tên sản phẩm"
            value={tensanpham}
            onChangeText={setTensanpham}
          />
        </View>

        <View style={styles.formGroup}>
          <Text style={styles.label}>Loại sản phẩm</Text>
          <TextInput
            style={styles.input}
            placeholder="Nhập loại sản phẩm"
            value={loaisp}
            onChangeText={setLoaisp}
          />
        </View>

        <View style={styles.formGroup}>
          <Text style={styles.label}>Giá (VNĐ)</Text>
          <TextInput
            style={styles.input}
            placeholder="Nhập giá sản phẩm"
            value={gia}
            onChangeText={setGia}
            keyboardType="numeric"
          />
        </View>

        <View style={styles.formGroup}>
          <Text style={styles.label}>Hình ảnh sản phẩm</Text>
          <TouchableOpacity style={styles.imagePicker} onPress={pickImage}>
            {newImage ? (
              <Image source={{ uri: newImage }} style={styles.previewImage} />
            ) : hinhanh ? (
              <Image source={{ uri: hinhanh }} style={styles.previewImage} />
            ) : (
              <View style={styles.uploadPlaceholder}>
                <Ionicons name="camera-outline" size={40} color="#ccc" />
                <Text style={styles.uploadText}>Chọn hình ảnh</Text>
              </View>
            )}
          </TouchableOpacity>
        </View>

        <TouchableOpacity
          style={styles.submitButton}
          onPress={handleSubmit}
          disabled={isSubmitting}
        >
          {isSubmitting ? (
            <ActivityIndicator color="#fff" />
          ) : (
            <>
              <Ionicons name="save-outline" size={20} color="#fff" />
              <Text style={styles.submitButtonText}>Lưu thay đổi</Text>
            </>
          )}
        </TouchableOpacity>
      </View>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#f5f5f5",
  },
  loadingContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },
  form: {
    padding: 20,
  },
  formGroup: {
    marginBottom: 20,
  },
  label: {
    fontSize: 16,
    marginBottom: 8,
    fontWeight: "500",
  },
  input: {
    backgroundColor: "#fff",
    borderWidth: 1,
    borderColor: "#ddd",
    borderRadius: 5,
    padding: 12,
    fontSize: 16,
  },
  imagePicker: {
    width: "100%",
    height: 200,
    backgroundColor: "#fff",
    borderWidth: 1,
    borderColor: "#ddd",
    borderRadius: 5,
    overflow: "hidden",
  },
  previewImage: {
    width: "100%",
    height: "100%",
    resizeMode: "cover",
  },
  uploadPlaceholder: {
    width: "100%",
    height: "100%",
    justifyContent: "center",
    alignItems: "center",
  },
  uploadText: {
    marginTop: 10,
    color: "#999",
  },
  submitButton: {
    backgroundColor: "#4caf50",
    padding: 15,
    borderRadius: 5,
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
    marginTop: 10,
  },
  submitButtonText: {
    color: "#fff",
    fontSize: 16,
    fontWeight: "bold",
    marginLeft: 5,
  },
});

export default EditProductScreen;
