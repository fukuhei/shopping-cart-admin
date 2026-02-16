import React, { useState } from 'react';
import { View, TextInput, Button, Alert } from 'react-native';
import axios from 'axios';

export default function ResetPasswordScreen({ route, navigation }: any) {
  const token = route?.params?.token as string | undefined;
  const [newPassword, setNewPassword] = useState('');

  const onSubmit = async () => {
    try {
      await axios.post(`${process.env.EXPO_PUBLIC_API_URL ?? 'http://localhost:8000'}/auth/reset-password`, {
        token, newPassword,
      });
      Alert.alert('成功', 'パスワードを更新しました');
      navigation.navigate('SignIn');
    } catch {
      Alert.alert('エラー', 'トークン期限切れまたは不正です');
    }
  };

  return (
    <View>
      <TextInput secureTextEntry value={newPassword} onChangeText={setNewPassword} placeholder="New Password" />
      <Button title="Reset Password" onPress={onSubmit} />
    </View>
  );
}