import { View, Text, StyleSheet } from 'react-native';
import { Button, Card } from '../../components';
import { theme } from '../../theme';

export function SettingsScreen() {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>설정</Text>

      <Card style={styles.card}>
        <Text style={styles.cardTitle}>앱 정보</Text>
        <Text style={styles.cardText}>버전: 1.0.0</Text>
        <Text style={styles.cardText}>한끼추억 - 가족 식사 추억 다이어리</Text>
      </Card>

      <Card style={styles.card}>
        <Text style={styles.cardTitle}>계정</Text>
        <Button variant="ghost" style={styles.settingButton}>
          프로필 편집
        </Button>
        <Button variant="ghost" style={styles.settingButton}>
          비밀번호 변경
        </Button>
      </Card>

      <Card style={styles.card}>
        <Text style={styles.cardTitle}>환경설정</Text>
        <Button variant="ghost" style={styles.settingButton}>
          알림 설정
        </Button>
        <Button variant="ghost" style={styles.settingButton}>
          테마 설정
        </Button>
      </Card>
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
    marginBottom: theme.spacing[3],
  },
  cardText: {
    fontSize: theme.typography.fontSize.base,
    color: theme.colors.textSecondary,
    marginBottom: theme.spacing[1],
  },
  settingButton: {
    marginBottom: theme.spacing[2],
  },
});
