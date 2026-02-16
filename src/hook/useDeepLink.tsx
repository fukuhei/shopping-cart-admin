import { Linking, Button, View } from 'react-native';
import { useEffect } from 'react';
import { useNavigation } from '@react-navigation/native';

export function DeepLinkHandler() {
  const navigation = useNavigation();

  useEffect(() => {
    const handleUrl = (url: string) => {
      try {
        const u = new URL(url);
        // host または pathname のどちらかに 'reset-password' が入る環境がある
        const pathname = u.pathname.replace(/^\//, '');
        const segment = pathname || u.host;
        const token = u.searchParams.get('token') || undefined;
        if (segment === 'reset-password' && token) {
          navigation.navigate('ResetPassword' as never, { token } as never);
        }
      } catch {
        // URLが不正な場合は無視
      }
    };

    const sub = Linking.addEventListener('url', ({ url }) => handleUrl(url));
    Linking.getInitialURL().then((url) => { if (url) handleUrl(url); });
    return () => sub.remove();
  }, [navigation]);

  return null;
}

// 開発用: 画面に一時配置してフロー確認に使えるボタン
export function DeepLinkTestButton() {
  const navigation = useNavigation();

  const trigger = () => {
    try {
      const url = 'myapp://reset-password?token=TEST_TOKEN';
      const u = new URL(url);
      const pathname = u.pathname.replace(/^\//, '');
      const segment = pathname || u.host;
      const token = u.searchParams.get('token') || undefined;
      if (segment === 'reset-password' && token) {
        navigation.navigate('ResetPassword' as never, { token } as never);
      }
    } catch {
      // no-op
    }
  };

  return (
    <View style={{ padding: 8 }}>
      <Button title="DLテスト" onPress={trigger} />
    </View>
  );
}