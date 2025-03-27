import { AuthProvider } from "@/context/AuthContext";
import AddProductScreen from "@/app/screens/AddProductScreen";
import EditProductScreen from "@/app/screens/EditProductScreen";
import LoginScreen from "@/app/screens/LoginScreen";
import ProductDetailScreen from "@/app/screens/ProductDetailScreen";
import ProductListScreen from "@/app/screens/ProductListScreen";
import { NavigationContainer } from "@react-navigation/native";
import { createStackNavigator } from "@react-navigation/stack";
// import { AuthProvider } from "/src/context/AuthContext";
// import LoginScreen from "./src/screens/LoginScreen";
// import ProductListScreen from "./src/screens/ProductListScreen";
// import ProductDetailScreen from "./src/screens/ProductDetailScreen";
// import AddProductScreen from "./src/screens/AddProductScreen";
// import EditProductScreen from "./src/screens/EditProductScreen";

const Stack = createStackNavigator();

export default function App() {
  return (
    <AuthProvider>
      <Stack.Navigator initialRouteName="Login">
        <Stack.Screen
          name="Login"
          component={LoginScreen}
          options={{ title: "Đăng nhập" }}
        />
        <Stack.Screen
          name="ProductList"
          component={ProductListScreen}
          options={{
            title: "Danh sách sản phẩm",
            headerLeft: () => null, // Sửa lỗi: headerLeft cần trả về một component hoặc null
          }}
        />
        <Stack.Screen
          name="ProductDetail"
          component={ProductDetailScreen}
          options={{ title: "Chi tiết sản phẩm" }}
        />
        <Stack.Screen
          name="AddProduct"
          component={AddProductScreen}
          options={{ title: "Thêm sản phẩm mới" }}
        />
        <Stack.Screen
          name="EditProduct"
          component={EditProductScreen}
          options={{ title: "Chỉnh sửa sản phẩm" }}
        />
      </Stack.Navigator>
    </AuthProvider>
  );
}
