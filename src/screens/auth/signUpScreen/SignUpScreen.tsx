import React, { useState } from "react";
import { View, Text, StyleSheet, TextInput, TouchableOpacity, Modal, Button, TouchableWithoutFeedback } from "react-native";
import Toast from "react-native-toast-message";
import { Picker } from "@react-native-picker/picker";
import { useNavigation } from "@react-navigation/native";
import { useAuth } from "../../../context/AuthContext";
import { Platform } from "react-native";
import { AuthStackParamList } from "../../../types/navigation/navigation";
import { NativeStackNavigationProp } from "@react-navigation/native-stack";
import { hashPassword } from "../../../utils/crypto";

type SignUpScreenProps = NativeStackNavigationProp<AuthStackParamList, "SignUp">;

export default function SignUpScreen() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [name, setName] = useState("");
  const [loading, setLoading] = useState(false);
  const { signUp } = useAuth();
  const navigation = useNavigation<SignUpScreenProps>();


  const showToast = (type: string, text1: string, text2: string) => {
    Toast.show({
      type: type,
      text1: text1,
      text2: text2,
      position: "top",
      visibilityTime: 2000,
      autoHide: true,
      topOffset: 70,
      bottomOffset: 40,
    });
  };

  const handleSignUp = async () => {
    if(!email || !password || !name ) {
      showToast("error", "エラー", "メールアドレス、パスワード、名前を入力してください");
      return;
    }

  setLoading(true);
  try {
    console.log('📝 Frontend - Original password:', password);
    const hashedPassword = hashPassword(password);
    console.log('📝 Frontend - SHA256 hashed password:', hashedPassword);
    const result = await signUp(email,  hashedPassword, name);
    if(result.success) {
      showToast("success", "成功", result.message || "ユーザー登録しました");
    } else {
      showToast("error", "エラー", result.message || "ユーザー登録に失敗しました");
    }
  } catch (error) {
    showToast("error", "エラー", "ユーザー登録に失敗しました");
  } finally {
    setLoading(false);
  }
}

  return (
    <View style={styles.container}>
      <Text style={styles.title}>新規登録</Text>
      <View style={styles.formContainer}>
        <Text style={styles.label}>メールアドレス</Text>
        <TextInput
          placeholderTextColor="white"
          value={email}
          onChangeText={setEmail}
          style={styles.input}
          placeholder="メールアドレスを入力"
          keyboardType="email-address"
          autoCapitalize="none"
        />
        <Text style={styles.label}>パスワード</Text>
        <TextInput
          placeholderTextColor="white"
          value={password}
          onChangeText={setPassword}
          style={styles.input}
          placeholder="パスワードを入力"
          secureTextEntry
        />
        <Text style={styles.label}>名前</Text>
        <TextInput
          placeholderTextColor="white"
          value={name}
          onChangeText={setName}
          style={styles.input}
          placeholder="名前を入力"
        />
        <TouchableOpacity 
          style={[styles.button, loading && styles.disabledButton]} 
          onPress={handleSignUp}
          disabled={loading}
        >
          <Text style={styles.buttonText}>{loading ? "登録中..." : "登録"}</Text>
        </TouchableOpacity>

        <TouchableOpacity onPress={() => navigation.navigate("SignIn")}>
          <Text style={styles.linkText}>すでにアカウントを持っている方はこちら</Text>
        </TouchableOpacity>
      </View>
      <Toast />
    </View>
  )
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: '#000',
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    padding: 16,
  },
  title: {
    color: '#fff',
    fontSize: 30,
    fontWeight: 'bold',
    marginBottom: 32,
  },
  formContainer: {
    backgroundColor: '#000',
    width: '100%',
    maxWidth: 384,
    padding: 16,
  },
  label: {
    color: '#fff',
    marginBottom: 8,
  },
  input: {
    borderWidth: 1,
    borderColor: '#d1d5db',
    borderRadius: 8,
    marginBottom: 16,
    padding: 8,
    width: '100%',
    color: '#fff'
  },
  picker: {
    backgroundColor:  "rgba(255,255,255,0.5)",
    borderRadius: 8,
    marginBottom: 16,
    padding: 8,
  },
  button: {
    backgroundColor: '#3b82f6',
    paddingVertical: 12,
    paddingHorizontal: 16,
    borderRadius: 8,
    marginBottom: 16,
    marginTop: 16,
  },
  disabledButton: {
    opacity: 0.5,
  },
  buttonText: {
    color: '#fff',
    fontWeight: '600',
    textAlign: 'center',
  },
  linkText: {
    color: '#fff',
    textAlign: 'center',
  },
})
