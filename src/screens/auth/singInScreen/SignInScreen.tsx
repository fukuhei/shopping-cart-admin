import React, { useState } from "react";
import { View, Text, StyleSheet, TextInput, TouchableOpacity } from "react-native";
import Toast from "react-native-toast-message";
import { useNavigation } from "@react-navigation/native";
import { useAuth } from "../../../context/AuthContext";
import { hashPassword } from "../../../utils/crypto";
import { AuthStackParamList } from "../../../types/navigation/navigation";
import { NativeStackNavigationProp } from "@react-navigation/native-stack";
import { Linking } from "react-native";
import { Button } from "react-native";
import { DeepLinkTestButton } from "../../../hook/useDeepLink";

type SignInScreenProps = NativeStackNavigationProp<AuthStackParamList, "SignIn">;

export default function SignInScreen() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const { signIn } = useAuth();
  const navigation = useNavigation<SignInScreenProps>();

  const showToast = (type: string, text1: string, text2: string) => {
    Toast.show({
      type: type,
      text1: text1,
      text2: text2,
      position: "top",
      visibilityTime: 4000,
      autoHide: true,
      topOffset: 70,
      bottomOffset: 40,
    });
  };

  const handleSignIn = async () => {
    if(!email || !password) {
      showToast("error", "エラー", "メールアドレスとパスワードを入力してください");
      return;
    }
    try {
      const hashedPassword = hashPassword(password);
      const result = await signIn(email, hashedPassword);
      if (result.success) {
        showToast("success", "成功", result.message || "ログインしました");
      } else {
        showToast("error", "エラー", result.message || "ログインに失敗しました");
      }
      
    } catch (error) {
      showToast("error", "エラー", "ログインに失敗しました");
    }
  }

  return (
    <View style={styles.container}>
      <Text style={styles.title}>ログイン</Text>
      <DeepLinkTestButton />
      <Button
  title="DLテスト"
  onPress={() => Linking.openURL('myapp://reset-password?token=TEST_TOKEN')}
/>
      <View style={styles.formContainer}>
        <Text style={styles.label}>メールアドレス</Text>
        <TextInput
          style={styles.input}
          placeholder="メールアドレス"
          value={email}
          onChangeText={setEmail}
          keyboardType="email-address"
          placeholderTextColor="#fff"
          autoCapitalize="none"
        />

        <Text style={styles.label}>パスワード</Text>
        <TextInput
          style={styles.input}
          placeholder="パスワード"
          value={password}
          onChangeText={setPassword}
          secureTextEntry
          placeholderTextColor="#fff"
          autoCapitalize="none"
        />

        <TouchableOpacity style={styles.button} onPress={handleSignIn}>
          <Text style={styles.buttonText}>ログイン</Text>
        </TouchableOpacity>

        <TouchableOpacity onPress={() => navigation.navigate("SignUp")}>
          <Text style={styles.linkText}>Don't have an account? Sign Up</Text>
        </TouchableOpacity>
      </View>
      <Toast />
    </View>
  )
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: '#fff',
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
    color: '#fff',
  },
  button: {
    backgroundColor: '#3b82f6',
    paddingVertical: 12,
    paddingHorizontal: 16,
    borderRadius: 8,
    marginBottom: 16,
    marginTop: 16,
  },
  signInButton: {
    backgroundColor: '#3b82f6',
    paddingVertical: 8,
    paddingHorizontal: 16,
    borderRadius: 8,
    marginBottom: 16,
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
});
