import { View, Text, StyleSheet } from 'react-native';
import { Button, Card } from '../../components';
import { theme } from '../../theme';
import { useAuthStore } from '../../stores/useAuthStore';

export function HomeScreen() {
  const { user, logout } = useAuthStore();

  return (
    <View style={styles.container}>
      <Text style={styles.title}>홈</Text>

      <Card style={styles.card}>
        <Text style={styles.cardTitle}>한끼추억에 오신 것을 환영합니다!</Text>
        <Text style={styles.cardText}>
          가족과 함께한 특별한 식사의 순간을 기록하고 공유해보세요.
        </Text>
      </Card>

      {user && (
        <Card style={styles.card}>
          <Text style={styles.cardTitle}>사용자 정보</Text>
          <Text style={styles.cardText}>이메일: {user.email || '로그인 필요'}</Text>
        </Card>
      )}

      <Button onPress={logout} variant="danger" style={styles.button}>
        로그아웃
      </Button>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: theme.spacing[6],
    backgroundColor: theme.colors.background,
  },
  title: {
    fontSize: theme.typography.fontSize['3xl'],
    fontWeight: '700',
    color: theme.colors.textPrimary,
    marginBottom: theme.spacing[6],
  },
  card: {
    marginBottom: theme.spacing[4],
  },
  cardTitle: {
    fontSize: theme.typography.fontSize.lg,
    fontWeight: '700',
    color: theme.colors.textPrimary,
    marginBottom: theme.spacing[2],
  },
  cardText: {
    fontSize: theme.typography.fontSize.base,
    color: theme.colors.textSecondary,
    lineHeight: 24,
  },
  button: {
    marginTop: theme.spacing[4],
  },
});
