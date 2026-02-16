import axios from "axios";
import { Platform } from "react-native";
import AsyncStorage from "@react-native-async-storage/async-storage";


const host = Platform.OS === "android" ? "10.0.2.2" : "localhost";
const port = Number(process.env.EXPO_PUBLIC_API_PORT ?? 8000);
const baseURL = process.env.EXPO_PUBLIC_API_URL ?? `http://${host}:${port}`;

export const apiClient = axios.create({
  baseURL,
  headers: {
    "Content-Type": "application/json",
  },
});

//リクエストインターセプター
apiClient.interceptors.request.use(async (config) => {
    const token = await AsyncStorage.getItem('authtoken');
    if(token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
})

// Get file URL helper
export const getFileUrl = (filename: string): string | null => {
  if (!filename) return null;
  return `${baseURL}/uploads/${filename}`;
};
