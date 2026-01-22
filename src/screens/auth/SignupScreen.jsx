import { View, Text, StyleSheet } from 'react-native';
import { Button, Input } from '../../components';
import { theme } from '../../theme';
import { useState } from 'react';

export function SignupScreen({ navigation }) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');

  const handleSignup = () => {
    // TODO: 회원가입 로직 구현
    console.log('Signup:', name, email, password);
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>회원가입</Text>

      <Input
        label="이름"
        placeholder="이름을 입력하세요"
        value={name}
        onChangeText={setName}
      />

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

      <Input
        label="비밀번호 확인"
        placeholder="비밀번호를 다시 입력하세요"
        value={confirmPassword}
        onChangeText={setConfirmPassword}
        secureTextEntry
      />

      <Button onPress={handleSignup} style={styles.button}>
        가입하기
      </Button>

      <Button
        variant="ghost"
        onPress={() => navigation.goBack()}
        style={styles.button}
      >
        로그인으로 돌아가기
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
