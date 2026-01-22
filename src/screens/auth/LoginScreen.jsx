import { View, Text, StyleSheet } from 'react-native';
import { Button, Input } from '../../components';
import { theme } from '../../theme';
import { useState } from 'react';

export function LoginScreen({ navigation }) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const handleLogin = () => {
    // TODO: 로그인 로직 구현
    console.log('Login:', email, password);
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>로그인</Text>

      <Input
        label="이메일"
        placeholder="이메일을 입력하세요"
        value={email}
        onChangeText={setEmail}
        keyboardType="email-address"
        autoCapitalize="none"
      />

      <Input
        label="비밀번호"
        placeholder="비밀번호를 입력하세요"
        value={password}
        onChangeText={setPassword}
        secureTextEntry
      />

      <Button onPress={handleLogin} style={styles.button}>
        로그인
      </Button>

      <Button
        variant="ghost"
        onPress={() => navigation.navigate('Signup')}
        style={styles.button}
      >
        회원가입
      </Button>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: theme.spacing[6],
    justifyContent: 'center',
    backgroundColor: theme.colors.background,
  },
  title: {
    fontSize: theme.typography.fontSize['3xl'],
    fontWeight: '700',
    color: theme.colors.textPrimary,
    marginBottom: theme.spacing[8],
    textAlign: 'center',
  },
  button: {
    marginTop: theme.spacing[4],
  },
});
