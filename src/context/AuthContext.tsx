import React, { createContext, useContext, useState, useEffect } from "react";
import AsyncStorage from "@react-native-async-storage/async-storage";
import type { User } from "../types/user/user";
import type { AuthResult, ApiError } from "../types/api/api";
import { apiClient } from "../services/api/client";

interface AuthContextType {
  user: User | null;
  loading: boolean;
  signIn: (email: string, password: string) => Promise<AuthResult>;
  signUp: (email: string, password: string, name: string) => Promise<AuthResult>;
  signOut: () => Promise<void>;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider = ({ children }: { children: React.ReactNode }) => {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadStoredUser();
  }, []);

  const loadStoredUser = async () => {
    try {
      const token = await AsyncStorage.getItem('authtoken');
      if(token) {
        //Token検証
        const response = await apiClient.get('/auth/verifyToken', { 
          headers: {
            Authorization: `Bearer ${token}`
          }
        });
        setUser(response.data.user);
      }
    } catch (error) {
      await AsyncStorage.removeItem('authtoken');
    } finally {
      setLoading(false);
    }
  };

  const signIn = async (email: string, password: string) => {
    try {
      const response = await apiClient.post('/auth/signin', { email, password }); 
     
      const { token, user } = response.data;
      await AsyncStorage.setItem('authtoken', token);
      setUser(user);
      return { success: true, message: "ログインしました" };

    } catch (error) {
      console.log("signIn error");
      return handleAuthError(error as ApiError);
    }
  };

  const signUp = async (email: string, password: string, name: string, role: string = "user") => {
    try {
      const response = await apiClient.post('/auth/signup', { email, password, name, role });
      const { token, user } = response.data;
      await AsyncStorage.setItem('authtoken', token);
      setUser(user);
      return { success: true, message: "ユーザー登録しました" };
      
    } catch (error) {
      return handleAuthError(error as ApiError);
    }
  };


  const signOut = async () => {
    await AsyncStorage.removeItem('authtoken');
    setUser(null);
  };

  const handleAuthError = (error: ApiError): AuthResult => {
    const status = error.response?.status;
    const data = error.response?.data;

    switch (status) {
      case 400:
        return { 
          success: false, 
          message: "ユーザー登録に失敗しました",
          code: 400,
          type: "error"
        };
      case 401:
        return { 
          success: false, 
          message: "メールアドレスまたはパスワードが間違っています",
          code: 401,
          type: "auth"
        };
      case 409:
        return { 
          success: false, 
          message: "ユーザーが既に存在します",
          code: 409,
          type: "duplicate"
        };  
      case 500:
        return { 
          success: false, 
          message: "エラーが発生しました",
          code: 500,
          type: "server"
        };
      default:
        return { success: false, message: "エラーが発生しました" };
    }
  }

  return (
    <AuthContext.Provider value={{ user, loading, signIn, signUp, signOut }}>
      {children}
    </AuthContext.Provider>
  )
}

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
}


